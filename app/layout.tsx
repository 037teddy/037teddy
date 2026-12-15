import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ChatWidget from "@/components/chat/ChatWidget";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.teddyxxl.site"),
  title: "TeddyTech Organization | Software for Kenyan Businesses",
  description:
    "TeddyTech Organization is a Nairobi software company founded by Teddy Mbayaki — makers of Duka Mtaani, the POS and business manager for Kenyan shops, and builders of web, mobile, IoT and AI solutions.",
  keywords: [
    "TeddyTech Organization",
    "Duka Mtaani",
    "POS system Kenya",
    "shop management software Kenya",
    "software company Nairobi",
    "web and mobile app development Kenya",
  ],
  openGraph: {
    title: "TeddyTech Organization | Software for Kenyan Businesses",
    description:
      "Makers of Duka Mtaani, the POS and business manager for Kenyan shops. Web, mobile, IoT and AI solutions from Nairobi.",
    type: "website",
    siteName: "TeddyTech Organization",
    images: [{ url: "/images/teddytech-logo.jpg", width: 400, height: 400, alt: "TeddyTech logo" }],
  },
  twitter: {
    card: "summary",
    images: ["/images/teddytech-logo.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body style={{ background: "linear-gradient(180deg, #110b06 0%, #1f1309 100%)" }}>
        <Navbar />
        <main style={{ paddingTop: 64, background: "linear-gradient(180deg, #110b06 0%, #1f1309 100%)", minHeight: "100vh" }}>{children}</main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
