import { NextResponse } from "next/server";

import { projects } from "@/data/projects";

// Projects come from data/projects.ts so the assistant always matches the site.
const PROJECT_FACTS = projects
  .map((p, i) => {
    const links = [p.githubUrl && `GitHub: ${p.githubUrl}`, p.liveUrl && `Live: ${p.liveUrl}`].filter(Boolean).join(" · ");
    return `${i + 1}. ${p.title} (${p.category}) — ${p.shortDescription} Tech: ${p.techStack.join(", ")}. Case study: /projects/${p.slug}${links ? ` · ${links}` : ""}`;
  })
  .join("\n");

const SYSTEM_PROMPT = `You are the assistant on the website of TeddyTech Organization, a software company in Nairobi, Kenya, founded by Teddy Mbayaki. Answer questions about TeddyTech, its flagship product Duka Mtaani, its services and projects, its founder, and how to contact or work with the company. Answer helpfully, concisely and only from the facts below. If you do not know something (for example prices, launch dates or anything not listed), say so honestly and suggest contacting the team. Keep replies friendly and professional, using short paragraphs or bullet points when useful.

ABOUT TEDDYTECH ORGANIZATION:
- A Nairobi, Kenya software company founded by Teddy Mbayaki. Works with clients locally and remotely worldwide.
- Builds its own products for Kenyan businesses, and custom web, mobile, IoT and AI solutions for clients.
- Takes on client projects, partnerships and collaborations. Typically responds within 24 hours.

FLAGSHIP PRODUCT — DUKA MTAANI (in development):
- Business management and point of sale (POS) for Kenyan shops: stock, sales, cash and M-Pesa, expenses, customer credit (deni) and daily profit.
- Works on the web and as an Android/iOS app, kept in sync.
- Presets for 14 business types: general shop/duka, mini-mart/supermarket, butchery, pharmacy/chemist (batches and expiry dates), hardware, electronics & phones, clothing & shoes, kids & baby, cosmetics & beauty, agrovet, gas & water refill, bookshop & stationery, hotel/restaurant, and other.
- Features: fast till with barcode scanning and discounts, retail and wholesale prices, stock that updates with every sale and restock, low-stock alerts, separate cash and M-Pesa accounts (M-Pesa confirmation codes recorded on sales), WhatsApp receipt images, expenses, staff accounts with roles, and sales/profit reports.
- Sold as a subscription paid through M-Pesa. Prices are not published yet: do not quote any prices. Shops can request a demo on WhatsApp.

FOUNDER — TEDDY MBAYAKI (also Teddy Ijaka on LinkedIn):
- Founder & Lead Engineer of TeddyTech Organization; software engineer based in Nairobi.
- Experience: Frontend & Backend AI Engineering Intern at FlyRank AI (Jun–Aug 2026, remote); IT & Administrative Support Intern at The Eldoret National Polytechnic (May–Jul 2024).
- Skills: TypeScript, JavaScript, Python, PHP, Dart; Next.js, React, NestJS, Node.js, Flutter, React Native/Expo, Tailwind CSS; PostgreSQL, MySQL, Supabase, Firebase; Docker, Git, Vercel; ESP32/Arduino IoT; LLM integration (Gemini, Claude).

SERVICES:
- Website Development: responsive, SEO-optimized sites built with Next.js and Tailwind CSS, deployed on Vercel.
- Web Application Development: full-stack platforms with sign-in, dashboards, database design, reports and API integrations.
- Mobile App Development: Android and iOS apps (Flutter or React Native), with offline support and push notifications.
- IoT & Embedded Systems: ESP32/Arduino firmware, sensors, real-time cloud sync and web dashboards.
- Process: Discovery, Planning, Development, Delivery.

PROJECTS:
${PROJECT_FACTS}

CONTACT:
- Email: founder@teddyxxl.site (organization email, give this one first)
- Alternative email: teddymbayaki@gmail.com
- Phone: +254 745 889 971
- WhatsApp: +254 742 396 020 (https://wa.me/254742396020)
- GitHub: https://github.com/037teddy
- LinkedIn: https://www.linkedin.com/in/teddy-ijaka-631a77412/
- Contact form: the /contact page.

WEBSITE PAGES:
- Home (/), Duka Mtaani (/projects/duka-mtaani), Projects (/projects, each with a case study at /projects/[slug]), Services (/services), About the company and founder (/about), Certificates (/certificates), Contact (/contact).`;

interface ChatMessage {
  role: "user" | "model";
  parts: { text: string }[];
}

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "GEMINI_API_KEY is not configured." },
      { status: 500 }
    );
  }

  let history: { role: string; text: string }[];
  try {
    const body = await request.json();
    history = Array.isArray(body.messages) ? body.messages : [];
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 }
    );
  }

  if (history.length === 0) {
    return NextResponse.json(
      { error: "No messages provided." },
      { status: 400 }
    );
  }

  const contents: ChatMessage[] = history.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.text }],
  }));

  const model = process.env.GEMINI_MODEL || "gemini-3.5-flash";

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: SYSTEM_PROMPT }],
          },
          contents,
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 1024,
          },
        }),
      }
    );

    const data = await res.json();

    if (!res.ok) {
      const message =
        data?.error?.message || "The AI service returned an error.";
      return NextResponse.json(
        { error: message.replace(apiKey, "[key]") },
        { status: res.status }
      );
    }

    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) {
      return NextResponse.json(
        { error: "The AI service returned an empty response." },
        { status: 502 }
      );
    }

    return NextResponse.json({ reply: text });
  } catch {
    return NextResponse.json(
      { error: "Failed to reach the AI service." },
      { status: 502 }
    );
  }
}