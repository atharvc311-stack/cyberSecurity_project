import type { Metadata, Viewport } from "next";
import { Inter, Orbitron, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "CyberShield AI - Unified Cybersecurity Intelligence Platform",
  description:
    "Advanced AI-powered cybersecurity platform combining threat intelligence, cryptography, digital forensics, and quantum security in one unified SOC solution.",
  keywords: [
    "cybersecurity",
    "threat intelligence",
    "digital forensics",
    "cryptography",
    "AI security",
    "SOC",
    "phishing detection",
    "malware analysis",
  ],
  authors: [{ name: "CyberShield AI" }],
  openGraph: {
    title: "CyberShield AI - Protect Your Digital World",
    description:
      "Advanced Cybersecurity Tools in One Platform. Detect threats, encrypt data, and secure your infrastructure with AI-powered intelligence.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0F1A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${orbitron.variable} ${jetbrainsMono.variable} font-sans antialiased min-h-screen`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
