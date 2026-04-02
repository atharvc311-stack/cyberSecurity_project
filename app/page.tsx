"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Shield,
  Lock,
  Cloud,
  Scale,
  Search,
  Atom,
  ArrowRight,
  Activity,
  FileWarning,
  Scan,
  Zap,
  Globe,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar";
import { ParticleBackground } from "@/components/cyber-background";

const features = [
  {
    icon: Lock,
    title: "Cryptography Tools",
    description: "AES encryption, secure file sharing, and password strength analysis",
    href: "/cryptography",
    color: "from-primary to-cyan-400",
  },
  {
    icon: Search,
    title: "Threat Intelligence",
    description: "URL phishing detection, file hash verification, and threat analysis",
    href: "/threat-intelligence",
    color: "from-secondary to-purple-400",
  },
  {
    icon: Cloud,
    title: "Cloud Security",
    description: "File scanning, misconfiguration detection, and ransomware alerts",
    href: "/cloud-security",
    color: "from-accent to-pink-400",
  },
  {
    icon: Scale,
    title: "Cyber Law & Ethics",
    description: "AI chatbot assistant, cybercrime reporting, and fake news detection",
    href: "/cyber-law",
    color: "from-cyber-green to-emerald-400",
  },
  {
    icon: Activity,
    title: "Digital Forensics",
    description: "Email header analysis, log investigation, and metadata extraction",
    href: "/forensics",
    color: "from-cyber-yellow to-amber-400",
  },
  {
    icon: Atom,
    title: "Quantum Security",
    description: "Post-quantum encryption simulation and quantum attack comparisons",
    href: "/quantum",
    color: "from-primary to-secondary",
  },
];

const stats = [
  { value: "2.5M+", label: "Threats Detected", icon: AlertTriangle },
  { value: "15K+", label: "Files Scanned", icon: Scan },
  { value: "99.9%", label: "Accuracy Rate", icon: CheckCircle },
  { value: "24/7", label: "Active Monitoring", icon: TrendingUp },
];

export default function HomePage() {
  const [typedText, setTypedText] = useState("");
  const fullText = "Protect Your Digital World with AI";

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setTypedText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 50);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="min-h-screen bg-background relative">
      <ParticleBackground />
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-16 px-4">
        <div className="max-w-6xl mx-auto text-center z-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-primary/30 mb-8">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">
              AI-Powered Security Operations Center
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 font-[var(--font-orbitron)]">
            <span className="text-primary glow-text-cyan">{typedText}</span>
            <span className="animate-pulse">|</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed">
            Advanced Cybersecurity Tools in One Platform. Detect threats, encrypt data,
            analyze forensics, and secure your infrastructure with cutting-edge AI intelligence.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link href="/threat-intelligence">
              <Button size="lg" className="cyber-button-primary text-lg px-8 py-6 group">
                <Scan className="w-5 h-5 mr-2" />
                Start Scan
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button
                size="lg"
                variant="outline"
                className="cyber-button text-lg px-8 py-6 border-primary/30"
              >
                <Globe className="w-5 h-5 mr-2" />
                Explore Tools
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="glass-card rounded-xl p-6 cyber-card-hover"
              >
                <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <div className="text-2xl sm:text-3xl font-bold text-primary glow-text-cyan">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-primary/30 flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-primary rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-24 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 font-[var(--font-orbitron)]">
              <span className="text-primary">Security</span> Modules
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Six powerful modules working together to provide comprehensive cybersecurity
              protection for individuals and organizations.
            </p>
          </div>

          {/* Feature Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Link key={feature.href} href={feature.href}>
                <div className="glass-card rounded-2xl p-8 cyber-card-hover h-full group relative overflow-hidden">
                  {/* Gradient background on hover */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity`}
                  />

                  {/* Icon */}
                  <div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                  >
                    <feature.icon className="w-7 h-7 text-background" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Arrow */}
                  <div className="mt-6 flex items-center text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-sm font-medium">Explore</span>
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Security Score Preview */}
      <section className="relative py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="glass-card rounded-3xl p-8 md:p-12 overflow-hidden relative">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary/20 to-transparent rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-secondary/20 to-transparent rounded-full blur-3xl" />

            <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
              {/* Left Content */}
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold mb-6 font-[var(--font-orbitron)]">
                  Real-Time <span className="text-primary">Security Score</span>
                </h2>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  Get instant visibility into your security posture with our AI-powered
                  scoring system. Monitor threats, track vulnerabilities, and receive
                  actionable recommendations.
                </p>
                <ul className="space-y-4 mb-8">
                  {[
                    "Continuous threat monitoring",
                    "Automated vulnerability scanning",
                    "Real-time alert notifications",
                    "Detailed security reports",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-cyber-green" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/dashboard">
                  <Button className="cyber-button-primary">
                    View Dashboard
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>

              {/* Right - Score Visualization */}
              <div className="flex justify-center">
                <div className="relative w-64 h-64">
                  {/* Outer ring */}
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="45"
                      fill="none"
                      stroke="rgba(0, 245, 255, 0.1)"
                      strokeWidth="8"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="45"
                      fill="none"
                      stroke="url(#scoreGradient)"
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray="226"
                      strokeDashoffset="45"
                      className="transition-all duration-1000"
                    />
                    <defs>
                      <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#00F5FF" />
                        <stop offset="100%" stopColor="#7A00FF" />
                      </linearGradient>
                    </defs>
                  </svg>
                  {/* Score text */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-5xl font-bold text-primary glow-text-cyan font-[var(--font-orbitron)]">
                      85
                    </span>
                    <span className="text-sm text-muted-foreground">Security Score</span>
                    <span className="mt-2 px-3 py-1 rounded-full bg-cyber-green/20 text-cyber-green text-xs font-medium">
                      Good
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass-card rounded-3xl p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10" />
            <div className="relative z-10">
              <Shield className="w-16 h-16 text-primary mx-auto mb-6 glow-text-cyan" />
              <h2 className="text-3xl sm:text-4xl font-bold mb-4 font-[var(--font-orbitron)]">
                Ready to Secure Your Digital Assets?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join thousands of security professionals using CyberShield AI to protect
                their infrastructure from evolving cyber threats.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/dashboard">
                  <Button size="lg" className="cyber-button-primary px-8">
                    Get Started Free
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link href="/threat-intelligence">
                  <Button size="lg" variant="outline" className="cyber-button px-8 border-primary/30">
                    Try Threat Scan
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-4 border-t border-primary/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <Shield className="w-6 h-6 text-primary" />
              <span className="font-[var(--font-orbitron)] font-bold">CyberShield AI</span>
            </div>
            <div className="flex items-center gap-8">
              {navLinks.slice(0, 4).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              2026 CyberShield AI. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}

const navLinks = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/cryptography", label: "Cryptography" },
  { href: "/threat-intelligence", label: "Threat Intel" },
  { href: "/cloud-security", label: "Cloud Security" },
];
