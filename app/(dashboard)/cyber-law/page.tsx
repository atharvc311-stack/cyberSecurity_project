"use client";

import { useState, useRef, useEffect } from "react";
import { DashboardHeader } from "@/components/dashboard-header";
import {
  Scale,
  MessageSquare,
  Send,
  Bot,
  User,
  FileText,
  ExternalLink,
  AlertTriangle,
  Shield,
  Gavel,
  Phone,
  Mail,
  Globe,
  CheckCircle,
  XCircle,
  Info,
  BookOpen,
  Search,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Cyber law knowledge base
const lawCategories = [
  {
    id: "it-act",
    title: "IT Act 2000",
    icon: FileText,
    description: "Information Technology Act provisions",
    sections: [
      {
        section: "Section 43",
        title: "Penalty for damage to computer systems",
        punishment: "Compensation up to Rs. 1 crore",
        description: "Unauthorized access, data theft, or damage to computer systems",
      },
      {
        section: "Section 66",
        title: "Computer related offences",
        punishment: "Up to 3 years imprisonment and/or fine up to Rs. 5 lakh",
        description: "Hacking with intent to cause wrongful loss or damage",
      },
      {
        section: "Section 66C",
        title: "Identity theft",
        punishment: "Up to 3 years imprisonment and fine up to Rs. 1 lakh",
        description: "Fraudulent use of electronic signature or identity",
      },
      {
        section: "Section 66D",
        title: "Cheating by personation",
        punishment: "Up to 3 years imprisonment and fine up to Rs. 1 lakh",
        description: "Cheating using computer resources or communication devices",
      },
      {
        section: "Section 67",
        title: "Publishing obscene material",
        punishment: "Up to 5 years imprisonment and fine up to Rs. 10 lakh",
        description: "Publishing or transmitting obscene material electronically",
      },
    ],
  },
  {
    id: "ipc",
    title: "IPC Sections",
    icon: Gavel,
    description: "Indian Penal Code cyber provisions",
    sections: [
      {
        section: "Section 419",
        title: "Cheating by personation",
        punishment: "Up to 3 years imprisonment and/or fine",
        description: "Pretending to be someone else to defraud",
      },
      {
        section: "Section 420",
        title: "Cheating and dishonestly inducing delivery",
        punishment: "Up to 7 years imprisonment and fine",
        description: "Online fraud and cyber scams",
      },
      {
        section: "Section 463",
        title: "Forgery",
        punishment: "Up to 2 years imprisonment and/or fine",
        description: "Creating fake digital documents",
      },
      {
        section: "Section 500",
        title: "Defamation",
        punishment: "Up to 2 years imprisonment and/or fine",
        description: "Online defamation and character assassination",
      },
    ],
  },
];

// Reporting authorities
const reportingAuthorities = [
  {
    name: "Cyber Crime Portal",
    type: "National Portal",
    contact: "cybercrime.gov.in",
    description: "Official Government of India cybercrime reporting portal",
    link: "https://cybercrime.gov.in",
  },
  {
    name: "Local Cyber Police",
    type: "Police Station",
    contact: "Visit nearest cyber cell",
    description: "File FIR at local cyber crime police station",
    link: "#",
  },
  {
    name: "CERT-In",
    type: "Emergency Response",
    contact: "incident@cert-in.org.in",
    description: "Indian Computer Emergency Response Team",
    link: "https://www.cert-in.org.in",
  },
  {
    name: "RBI Ombudsman",
    type: "Financial Fraud",
    contact: "cms.rbi.org.in",
    description: "For banking and financial cyber fraud",
    link: "https://cms.rbi.org.in",
  },
];

// Chatbot responses
const chatResponses: Record<string, string> = {
  default:
    "I can help you with cyber law queries, reporting procedures, and legal guidance. Try asking about specific sections like IT Act 66, phishing complaints, or how to report cyber fraud.",
  greeting:
    "Hello! I am your Cyber Law Assistant. I can help you understand cyber laws, reporting procedures, and your legal rights. What would you like to know?",
  "it act":
    "The Information Technology Act 2000 (IT Act) is the primary law governing cyberspace in India. Key sections include: Section 43 (penalties), Section 66 (hacking), Section 66C (identity theft), Section 67 (obscene content). Which section would you like to know more about?",
  phishing:
    "To report phishing attacks: 1) Do not click any suspicious links 2) Save all evidence (emails, screenshots) 3) Report to cybercrime.gov.in 4) Inform your bank if financial data is compromised 5) File an FIR at local cyber police station. Would you like more details on any step?",
  "identity theft":
    "Under IT Act Section 66C, identity theft is punishable with up to 3 years imprisonment and Rs. 1 lakh fine. To report: 1) Document all fraudulent activities 2) Report to cybercrime.gov.in 3) File FIR 4) Notify credit bureaus 5) Change all passwords. Need help with reporting?",
  "online fraud":
    "For online fraud cases: Report immediately to cybercrime.gov.in. Under IPC 420, punishment can be up to 7 years. For financial fraud, also contact RBI Ombudsman. Keep all transaction records, chat logs, and screenshots as evidence.",
  cyberbullying:
    "Cyberbullying falls under IT Act Section 67 and IPC 500. You can: 1) Block the harasser 2) Save all evidence 3) Report to the platform 4) File complaint at cybercrime.gov.in 5) Seek legal counsel. Minors can also approach the Child Helpline (1098).",
  "data breach":
    "Organizations must report data breaches to CERT-In within 6 hours. Affected individuals can: 1) Demand information about the breach 2) File complaint with IT Ministry 3) Seek compensation under IT Act Section 43. Companies face penalties for non-compliance.",
  hacking:
    "Hacking is covered under IT Act Section 66. Punishment: Up to 3 years imprisonment and/or Rs. 5 lakh fine. To report: 1) Preserve system logs 2) Document unauthorized access 3) Report to CERT-In 4) File FIR. Consider engaging forensic experts for evidence.",
};

// Fake news detection patterns
const fakeNewsPatterns = [
  { pattern: "BREAKING:", score: 20, reason: "Sensationalist headline" },
  { pattern: "SHOCKING", score: 25, reason: "Emotional manipulation" },
  { pattern: "100% GUARANTEED", score: 30, reason: "Unrealistic claims" },
  { pattern: "SHARE BEFORE DELETED", score: 35, reason: "Urgency manipulation" },
  { pattern: "forwarded many times", score: 20, reason: "Viral unverified content" },
  { pattern: "anonymous sources", score: 15, reason: "Unverifiable sources" },
  { pattern: "mainstream media won't", score: 25, reason: "Conspiracy indicators" },
  { pattern: "doctors hate this", score: 30, reason: "Clickbait pattern" },
];

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export default function CyberLawPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: chatResponses.greeting,
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const [fakeNewsInput, setFakeNewsInput] = useState("");
  const [fakeNewsResult, setFakeNewsResult] = useState<{
    score: number;
    indicators: string[];
    verdict: string;
  } | null>(null);

  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const getResponse = (input: string): string => {
    const lowerInput = input.toLowerCase();

    if (
      lowerInput.includes("hello") ||
      lowerInput.includes("hi") ||
      lowerInput.includes("hey")
    ) {
      return chatResponses.greeting;
    }
    if (lowerInput.includes("it act") || lowerInput.includes("information technology")) {
      return chatResponses["it act"];
    }
    if (lowerInput.includes("phishing") || lowerInput.includes("fake email")) {
      return chatResponses.phishing;
    }
    if (lowerInput.includes("identity") || lowerInput.includes("impersonation")) {
      return chatResponses["identity theft"];
    }
    if (lowerInput.includes("fraud") || lowerInput.includes("scam") || lowerInput.includes("cheated")) {
      return chatResponses["online fraud"];
    }
    if (lowerInput.includes("bully") || lowerInput.includes("harass")) {
      return chatResponses.cyberbullying;
    }
    if (lowerInput.includes("breach") || lowerInput.includes("data leak")) {
      return chatResponses["data breach"];
    }
    if (lowerInput.includes("hack") || lowerInput.includes("unauthorized")) {
      return chatResponses.hacking;
    }
    if (lowerInput.includes("section 66") || lowerInput.includes("66c") || lowerInput.includes("66d")) {
      return "Section 66 covers hacking (3 years, Rs. 5 lakh). Section 66C covers identity theft (3 years, Rs. 1 lakh). Section 66D covers cheating by personation (3 years, Rs. 1 lakh). Which would you like to explore further?";
    }
    if (lowerInput.includes("report") || lowerInput.includes("complaint")) {
      return "To file a cyber complaint: 1) Visit cybercrime.gov.in (national portal) 2) Register and log in 3) Select complaint type 4) Fill details and upload evidence 5) Submit and note complaint number. You can also visit your local cyber police station with relevant documents.";
    }

    return chatResponses.default;
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: ChatMessage = {
      role: "user",
      content: inputMessage,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsTyping(true);

    // Simulate AI response delay
    await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 1000));

    const response = getResponse(inputMessage);
    const assistantMessage: ChatMessage = {
      role: "assistant",
      content: response,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, assistantMessage]);
    setIsTyping(false);
  };

  const analyzeFakeNews = () => {
    if (!fakeNewsInput.trim()) return;

    let totalScore = 0;
    const foundIndicators: string[] = [];

    const lowerInput = fakeNewsInput.toLowerCase();

    fakeNewsPatterns.forEach((pattern) => {
      if (lowerInput.includes(pattern.pattern.toLowerCase())) {
        totalScore += pattern.score;
        foundIndicators.push(pattern.reason);
      }
    });

    // Additional heuristics
    if (fakeNewsInput.length < 50) {
      totalScore += 10;
      foundIndicators.push("Very short content");
    }
    if ((fakeNewsInput.match(/!/g) || []).length > 3) {
      totalScore += 15;
      foundIndicators.push("Excessive exclamation marks");
    }
    if (fakeNewsInput === fakeNewsInput.toUpperCase() && fakeNewsInput.length > 20) {
      totalScore += 20;
      foundIndicators.push("All caps text");
    }
    if (!fakeNewsInput.includes("http") && !fakeNewsInput.includes("source")) {
      totalScore += 10;
      foundIndicators.push("No source cited");
    }

    totalScore = Math.min(100, totalScore);

    let verdict: string;
    if (totalScore < 20) {
      verdict = "Likely Authentic";
    } else if (totalScore < 45) {
      verdict = "Needs Verification";
    } else if (totalScore < 70) {
      verdict = "Suspicious Content";
    } else {
      verdict = "Likely Fake/Misleading";
    }

    if (foundIndicators.length === 0) {
      foundIndicators.push("No obvious red flags detected");
    }

    setFakeNewsResult({ score: totalScore, indicators: foundIndicators, verdict });
  };

  return (
    <div className="min-h-screen">
      <DashboardHeader
        title="Cyber Law & Ethics"
        subtitle="Legal guidance and reporting assistance"
      />

      <div className="p-6 space-y-6">
        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* AI Chatbot */}
          <div className="lg:col-span-2 glass-card rounded-2xl overflow-hidden flex flex-col h-[600px]">
            <div className="p-4 border-b border-primary/10 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Bot className="w-5 h-5 text-background" />
              </div>
              <div>
                <h3 className="font-semibold">Cyber Law Assistant</h3>
                <p className="text-xs text-muted-foreground">
                  AI-powered legal guidance
                </p>
              </div>
              <div className="ml-auto flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyber-green animate-pulse" />
                <span className="text-xs text-cyber-green">Online</span>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={cn(
                    "flex gap-3",
                    message.role === "user" ? "justify-end" : "justify-start"
                  )}
                >
                  {message.role === "assistant" && (
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-background" />
                    </div>
                  )}
                  <div
                    className={cn(
                      "max-w-[80%] p-4 rounded-2xl",
                      message.role === "user"
                        ? "bg-primary text-background rounded-tr-sm"
                        : "bg-muted/50 rounded-tl-sm"
                    )}
                  >
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                    <p
                      className={cn(
                        "text-xs mt-2",
                        message.role === "user"
                          ? "text-background/70"
                          : "text-muted-foreground"
                      )}
                    >
                      {message.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                  {message.role === "user" && (
                    <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
              ))}
              {isTyping && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                    <Bot className="w-4 h-4 text-background" />
                  </div>
                  <div className="bg-muted/50 p-4 rounded-2xl rounded-tl-sm">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 rounded-full bg-primary animate-bounce" />
                      <span
                        className="w-2 h-2 rounded-full bg-primary animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      />
                      <span
                        className="w-2 h-2 rounded-full bg-primary animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      />
                    </div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Chat Input */}
            <div className="p-4 border-t border-primary/10">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Ask about cyber laws, reporting procedures..."
                  className="flex-1 cyber-input rounded-xl px-4 py-3"
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim() || isTyping}
                  className="cyber-button-primary px-6"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {["How to report fraud?", "IT Act 66", "Identity theft", "Cyberbullying"].map(
                  (suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => setInputMessage(suggestion)}
                      className="px-3 py-1.5 rounded-lg bg-muted/30 text-xs text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                    >
                      {suggestion}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Reporting Guide */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-destructive to-orange-500 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold">Report Cybercrime</h3>
                <p className="text-sm text-muted-foreground">Official channels</p>
              </div>
            </div>

            <div className="space-y-4">
              {reportingAuthorities.map((authority) => (
                <div
                  key={authority.name}
                  className="p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">{authority.name}</h4>
                    <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">
                      {authority.type}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {authority.description}
                  </p>
                  <a
                    href={authority.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline flex items-center gap-1"
                  >
                    {authority.contact}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Law Reference */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyber-green to-emerald-400 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-background" />
              </div>
              <div>
                <h3 className="font-semibold">Cyber Law Reference</h3>
                <p className="text-sm text-muted-foreground">
                  Key legal provisions
                </p>
              </div>
            </div>

            {/* Category Tabs */}
            <div className="flex gap-2 mb-4">
              {lawCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() =>
                    setActiveCategory(activeCategory === cat.id ? null : cat.id)
                  }
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                    activeCategory === cat.id
                      ? "bg-primary text-background"
                      : "bg-muted/30 text-muted-foreground hover:text-foreground"
                  )}
                >
                  {cat.title}
                </button>
              ))}
            </div>

            {/* Sections */}
            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
              {lawCategories
                .filter((cat) => !activeCategory || cat.id === activeCategory)
                .map((cat) =>
                  cat.sections.map((section) => (
                    <div
                      key={section.section}
                      className="p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-mono px-2 py-1 rounded bg-primary/20 text-primary">
                          {section.section}
                        </span>
                        <h4 className="font-medium text-sm">{section.title}</h4>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {section.description}
                      </p>
                      <p className="text-xs text-cyber-yellow flex items-center gap-1">
                        <Gavel className="w-3 h-3" />
                        {section.punishment}
                      </p>
                    </div>
                  ))
                )}
            </div>
          </div>

          {/* Fake News Detector */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-secondary to-purple-400 flex items-center justify-center">
                <Search className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold">Fake News Detector</h3>
                <p className="text-sm text-muted-foreground">
                  Misinformation analysis
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <textarea
                value={fakeNewsInput}
                onChange={(e) => setFakeNewsInput(e.target.value)}
                placeholder="Paste suspicious news content or message to analyze..."
                className="w-full h-32 cyber-input rounded-xl px-4 py-3 resize-none"
              />

              <Button
                onClick={analyzeFakeNews}
                disabled={!fakeNewsInput.trim()}
                className="w-full cyber-button-primary"
              >
                <Search className="w-4 h-4 mr-2" />
                Analyze Content
              </Button>

              {fakeNewsResult && (
                <div
                  className={cn(
                    "p-4 rounded-xl border",
                    fakeNewsResult.score < 20
                      ? "bg-cyber-green/10 border-cyber-green/20"
                      : fakeNewsResult.score < 45
                      ? "bg-cyber-yellow/10 border-cyber-yellow/20"
                      : fakeNewsResult.score < 70
                      ? "bg-orange-500/10 border-orange-500/20"
                      : "bg-destructive/10 border-destructive/20"
                  )}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      {fakeNewsResult.score < 45 ? (
                        <CheckCircle className="w-5 h-5 text-cyber-green" />
                      ) : (
                        <XCircle className="w-5 h-5 text-destructive" />
                      )}
                      <span className="font-medium">{fakeNewsResult.verdict}</span>
                    </div>
                    <span
                      className={cn(
                        "text-2xl font-bold",
                        fakeNewsResult.score < 20
                          ? "text-cyber-green"
                          : fakeNewsResult.score < 45
                          ? "text-cyber-yellow"
                          : fakeNewsResult.score < 70
                          ? "text-orange-500"
                          : "text-destructive"
                      )}
                    >
                      {fakeNewsResult.score}%
                    </span>
                  </div>

                  <div className="w-full bg-muted rounded-full h-2 mb-4">
                    <div
                      className={cn(
                        "h-2 rounded-full transition-all",
                        fakeNewsResult.score < 20
                          ? "bg-cyber-green"
                          : fakeNewsResult.score < 45
                          ? "bg-cyber-yellow"
                          : fakeNewsResult.score < 70
                          ? "bg-orange-500"
                          : "bg-destructive"
                      )}
                      style={{ width: `${fakeNewsResult.score}%` }}
                    />
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm font-medium flex items-center gap-2">
                      <Info className="w-4 h-4" />
                      Indicators Found:
                    </p>
                    <ul className="space-y-1">
                      {fakeNewsResult.indicators.map((indicator, i) => (
                        <li
                          key={i}
                          className="text-sm text-muted-foreground flex items-center gap-2"
                        >
                          <span className="w-1 h-1 rounded-full bg-muted-foreground" />
                          {indicator}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 pt-4 border-t border-primary/10">
                    <p className="text-xs text-muted-foreground">
                      Always verify information from official sources. Report fake
                      news to{" "}
                      <a
                        href="https://factcheck.pib.gov.in"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        PIB Fact Check
                      </a>
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
