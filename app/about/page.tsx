import Link from "next/link";
import { Code2, Cpu, Smartphone, Database } from "lucide-react";

export const metadata = {
  title: "About | TeddyTech Organization",
  description: "About TeddyTech Organization, the Nairobi software company behind Duka Mtaani, and its founder Teddy Mbayaki.",
};

const companyFacts = [
  { label: "Founded by", value: "Teddy Mbayaki" },
  { label: "Based in", value: "Nairobi, Kenya" },
  { label: "Flagship product", value: "Duka Mtaani" },
  { label: "We build", value: "Web, mobile, IoT & AI" },
];

const skills = {
  "Frontend & AI": ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vercel AI SDK", "Gemini", "Claude"],
  "Backend": ["Node.js", "Express", "Python", "REST APIs", "GraphQL", "Swagger/OpenAPI"],
  "Databases": ["PostgreSQL", "SQLite", "MySQL", "MongoDB", "Supabase", "Firebase"],
  "DevOps & Tools": ["Docker", "Docker Compose", "Git", "GitHub", "Vercel", "Linux"],
  "Testing & Quality": ["Vitest", "React Testing Library", "Lighthouse", "axe DevTools"],
  "IoT & Hardware": ["ESP32", "Arduino", "HC-SR04 Sensors", "MQTT"],
};

const experience = [
  {
    role: "Founder & Lead Engineer",
    company: "TeddyTech Organization",
    period: "2026 – Present · Nairobi",
    desc: "Founded TeddyTech to build software for Kenyan businesses. Leading the design and engineering of Duka Mtaani — a multi-tenant POS and business-management platform (NestJS, PostgreSQL, Next.js, Expo) with M-Pesa subscriptions — alongside client web, mobile and IoT projects.",
  },
  {
    role: "Frontend & Backend AI Engineering Intern",
    company: "FlyRank AI",
    period: "Jun 2026 – Aug 2026 · Remote",
    desc: "Built AI chat features (Vercel AI SDK + Gemini), migrated apps to Next.js, containerized REST APIs with Docker/PostgreSQL, implemented Stripe billing engine, and improved Lighthouse mobile score from 49 to 85.",
  },
  {
    role: "Customer Service Assistant",
    company: "Cyber Café / Internet Café",
    period: "Jan 2026 – Apr 2026 · Kenya",
    desc: "Provided customer support for printing, scanning, and internet services. Handled document processing, data entry, record keeping, and safeguarded customer data.",
  },
  {
    role: "IT & Administrative Support Intern",
    company: "The Eldoret National Polytechnic",
    period: "May 2024 – Jul 2024 · Kenya",
    desc: "Assisted with network setup, configuration, and troubleshooting. Supported network security, resolved system errors, and improved network uptime by 15%.",
  },
];

export default function AboutPage() {
  return (
    <div
      style={{
        background: "linear-gradient(180deg, #110b06 0%, #1f1309 100%)",
        minHeight: "100vh",
      }}
    >
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "clamp(56px, 9vw, 96px) clamp(16px, 5vw, 24px) clamp(64px, 10vw, 96px)" }}>
        {/* The company */}
        <section className="slide-up" style={{ marginBottom: "clamp(48px, 9vw, 80px)" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, borderRadius: 999, padding: "8px 16px", fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#f3c45e", border: "1px solid rgba(231, 165, 31, 0.45)", background: "rgba(231, 165, 31, 0.08)", marginBottom: 20 }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#e7a51f", display: "inline-block" }} />
            About TeddyTech
          </div>
          <h1 style={{ fontSize: "clamp(36px, 6vw, 64px)", fontWeight: 900, letterSpacing: "-0.05em", lineHeight: 0.98, margin: "0 0 20px", color: "#f5f5f5" }}>
            Software built for
            <span style={{ display: "block", color: "#e7a51f" }}>Kenyan businesses.</span>
          </h1>
          <p style={{ fontSize: "clamp(15px, 2vw, 18px)", color: "rgba(255,255,255,0.76)", lineHeight: 1.75, margin: "0 0 28px", maxWidth: 760 }}>
            TeddyTech Organization is a Nairobi software company. We build our own products for the businesses around us — starting with{" "}
            <Link href="/projects/duka-mtaani" style={{ color: "#f3c45e", fontWeight: 700 }}>Duka Mtaani</Link>, the point of sale and business manager for
            Kenyan shops — and we design and deliver custom web, mobile, IoT and AI solutions for clients.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 14 }}>
            {companyFacts.map((f) => (
              <div key={f.label} style={{ padding: "16px 18px", borderRadius: 14, border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.02)" }}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,247,232,0.5)", marginBottom: 6 }}>{f.label}</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: "#f5f5f5" }}>{f.value}</div>
              </div>
            ))}
          </div>
        </section>

        {/* The founder */}
        <div className="slide-up about-hero" style={{ marginBottom: "clamp(40px, 8vw, 64px)", display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 32, alignItems: "center" }}>
          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                borderRadius: 999,
                padding: "8px 16px",
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#f3c45e",
                border: "1px solid rgba(231, 165, 31, 0.45)",
                background: "rgba(231, 165, 31, 0.08)",
                marginBottom: 20,
              }}
            >
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#e7a51f", display: "inline-block" }} />
              The Founder
            </div>
            <h2
              style={{
                fontSize: "clamp(34px, 5vw, 56px)",
                fontWeight: 900,
                letterSpacing: "-0.05em",
                lineHeight: 0.98,
                margin: "0 0 20px",
                color: "#f5f5f5",
              }}
            >
              Teddy Mbayaki
              <span style={{ display: "block", color: "#e7a51f", fontSize: "0.5em", letterSpacing: "-0.02em", marginTop: 10 }}>Founder &amp; Lead Engineer, TeddyTech Organization</span>
            </h2>
            <p style={{ fontSize: "clamp(15px, 2vw, 18px)", color: "rgba(255,255,255,0.76)", lineHeight: 1.7, margin: 0 }}>
              I&apos;m Teddy Mbayaki, founder of TeddyTech Organization and a Software Engineer based in Nairobi, Kenya. I design and build scalable backend systems, APIs, and production frontend applications — with real LLM integrations, cloud-native architecture, and a focus on performance, accessibility, and clean code.
            </p>
          </div>

          <div style={{ display: "flex", justifyContent: "center" }}>
            <div style={{ position: "relative", width: "min(360px, 90%)" }}>
              <div style={{ position: "absolute", inset: -18, borderRadius: 28, background: "linear-gradient(135deg, rgba(255,77,184,0.2), rgba(124,58,237,0.2))", filter: "blur(20px)" }} />
              <img
                className="about-portrait"
                src="/images/teddy.png"
                alt="Teddy Mbayaki"
                style={{
                  width: "100%",
                  height: "min(50vh, 440px)",
                  objectFit: "cover",
                  borderRadius: 24,
                  border: "1px solid rgba(255,255,255,0.12)",
                  boxShadow: "0 25px 60px rgba(0,0,0,0.35)",
                  position: "relative",
                  zIndex: 1,
                }}
              />
            </div>
          </div>
        </div>

        <section className="slide-up" style={{ marginBottom: "clamp(40px, 8vw, 64px)" }}>
          <h2 style={{ fontSize: "clamp(22px, 4vw, 32px)", fontWeight: 800, letterSpacing: "-0.05em", color: "#f5f5f5", marginBottom: 24 }}>
            Areas of Focus
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
            {[
              { icon: <Code2 size={22} />, title: "Web Applications", desc: "Full-stack web platforms built with Next.js, React, and modern tooling." },
              { icon: <Smartphone size={22} />, title: "Mobile Apps", desc: "Cross-platform mobile applications using Flutter and React Native." },
              { icon: <Cpu size={22} />, title: "IoT Systems", desc: "Hardware-software projects with ESP32, Arduino, and cloud dashboards." },
              { icon: <Database size={22} />, title: "Business Systems", desc: "Custom dashboards, management tools, and workflow automation." },
            ].map((item, i) => (
              <div
                className="interactive-card"
                key={i}
                style={{
                  padding: "22px 20px",
                  borderRadius: 18,
                  border: "1px solid rgba(255,255,255,0.08)",
                  background: "rgba(255,255,255,0.02)",
                  boxShadow: "0 10px 20px rgba(0,0,0,0.12)",
                  transition: "all 0.25s ease",
                }}
              >
                <div style={{ width: 42, height: 42, borderRadius: 12, background: "rgba(255,77,184,0.12)", color: "#ff7ccd", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
                  {item.icon}
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8, color: "#f5f5f5" }}>{item.title}</h3>
                <p style={{ fontSize: 14, color: "rgba(255,255,255,0.72)", lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="slide-up" style={{ marginBottom: 60 }}>
          <h2 style={{ fontSize: "clamp(22px, 4vw, 32px)", fontWeight: 800, letterSpacing: "-0.05em", color: "#f5f5f5", marginBottom: 22 }}>
            Technical Skills
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {Object.entries(skills).map(([category, items]) => (
              <div key={category}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.5)", marginBottom: 10 }}>
                  {category}
                </div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {items.map((s) => (
                    <span key={s} style={{ padding: "8px 14px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.03)", color: "rgba(255,255,255,0.8)", fontSize: 13, fontWeight: 600 }}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="slide-up">
          <h2 style={{ fontSize: "clamp(22px, 4vw, 32px)", fontWeight: 800, letterSpacing: "-0.05em", color: "#f5f5f5", marginBottom: 22 }}>
            Experience
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {experience.map((exp, i) => (
              <div
                key={i}
                style={{
                  padding: "22px 24px",
                  borderRadius: 18,
                  border: "1px solid rgba(255,255,255,0.08)",
                  background: "rgba(255,255,255,0.02)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap", marginBottom: 6 }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: "#ff7ccd" }}>{exp.role}</div>
                    <div style={{ fontSize: 15, color: "#f5f5f5", fontWeight: 600 }}>{exp.company}</div>
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(255,255,255,0.55)", paddingTop: 2 }}>{exp.period}</span>
                </div>
                <p style={{ margin: 0, fontSize: 14, color: "rgba(255,255,255,0.72)", lineHeight: 1.7 }}>{exp.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="slide-up" style={{ textAlign: "center", marginTop: 40 }}>
          <a
            href="/resume/Teddy_Mbayaki_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "14px 28px",
              borderRadius: 12,
              background: "linear-gradient(135deg, #e7a51f, #b86f08)",
              color: "#1a1007",
              fontWeight: 800,
              fontSize: 16,
              textDecoration: "none",
              boxShadow: "0 16px 26px rgba(231,165,31,0.22)",
            }}
          >
            Download Resume
          </a>
        </div>
      </div>
    </div>
  );
}
