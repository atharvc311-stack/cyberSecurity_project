"use client";

import { useState } from "react";
import { DashboardHeader } from "@/components/dashboard-header";
import {
  Search,
  Globe,
  FileWarning,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  Shield,
  ExternalLink,
  Hash,
  Scan,
  Activity,
  TrendingUp,
  AlertOctagon,
  Info,
  Link as LinkIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

// Phishing URL detection (ML simulation with rule-based fallback)
interface URLAnalysis {
  url: string;
  riskLevel: "low" | "medium" | "high" | "critical";
  score: number;
  indicators: string[];
  details: {
    domain: string;
    hasSSL: boolean;
    suspicious_keywords: string[];
    ip_based: boolean;
    shortened: boolean;
    typosquatting: boolean;
  };
}

function analyzeURL(url: string): URLAnalysis {
  let score = 0;
  const indicators: string[] = [];
  
  // Parse URL
  let domain = "";
  let hasSSL = false;
  
  try {
    const urlObj = new URL(url.startsWith("http") ? url : `https://${url}`);
    domain = urlObj.hostname;
    hasSSL = urlObj.protocol === "https:";
  } catch {
    domain = url;
  }
  
  // Check for SSL
  if (!hasSSL) {
    score += 20;
    indicators.push("No SSL/TLS encryption detected");
  }
  
  // IP-based URL
  const ipRegex = /^(?:\d{1,3}\.){3}\d{1,3}$/;
  const ip_based = ipRegex.test(domain);
  if (ip_based) {
    score += 30;
    indicators.push("IP-based URL (no domain name)");
  }
  
  // Suspicious keywords
  const suspiciousKeywords = [
    "login", "signin", "secure", "account", "verify", "update", "confirm",
    "banking", "paypal", "amazon", "microsoft", "apple", "google", "facebook",
    "password", "credential", "suspended", "limited", "unusual"
  ];
  const foundKeywords = suspiciousKeywords.filter(kw => 
    url.toLowerCase().includes(kw)
  );
  if (foundKeywords.length > 0) {
    score += foundKeywords.length * 10;
    indicators.push(`Suspicious keywords: ${foundKeywords.join(", ")}`);
  }
  
  // URL shorteners
  const shorteners = ["bit.ly", "tinyurl", "t.co", "goo.gl", "ow.ly", "buff.ly"];
  const shortened = shorteners.some(s => domain.includes(s));
  if (shortened) {
    score += 15;
    indicators.push("URL shortener detected");
  }
  
  // Typosquatting detection
  const popularDomains = ["google", "facebook", "amazon", "microsoft", "apple", "paypal"];
  const typosquatting = popularDomains.some(pd => {
    const regex = new RegExp(`${pd.slice(0, -1)}[^a-z]|[^a-z]${pd.slice(1)}`, "i");
    return regex.test(domain) && !domain.includes(pd);
  });
  if (typosquatting) {
    score += 25;
    indicators.push("Possible typosquatting detected");
  }
  
  // Excessive subdomains
  const subdomainCount = domain.split(".").length - 2;
  if (subdomainCount > 2) {
    score += 15;
    indicators.push("Excessive subdomains");
  }
  
  // Special characters in domain
  if (domain.includes("-") && domain.split("-").length > 3) {
    score += 10;
    indicators.push("Multiple hyphens in domain");
  }
  
  // Long domain
  if (domain.length > 30) {
    score += 10;
    indicators.push("Unusually long domain name");
  }
  
  // Normalize score
  score = Math.min(100, score);
  
  // Determine risk level
  let riskLevel: "low" | "medium" | "high" | "critical";
  if (score < 20) riskLevel = "low";
  else if (score < 45) riskLevel = "medium";
  else if (score < 70) riskLevel = "high";
  else riskLevel = "critical";
  
  if (indicators.length === 0) {
    indicators.push("No immediate threats detected");
  }
  
  return {
    url,
    riskLevel,
    score,
    indicators,
    details: {
      domain,
      hasSSL,
      suspicious_keywords: foundKeywords,
      ip_based,
      shortened,
      typosquatting,
    },
  };
}

// File analysis (rule-based + heuristics)
interface FileAnalysis {
  name: string;
  size: number;
  type: string;
  riskLevel: "safe" | "suspicious" | "malicious";
  score: number;
  indicators: string[];
}

function analyzeFile(file: File): FileAnalysis {
  let score = 0;
  const indicators: string[] = [];
  const ext = file.name.split(".").pop()?.toLowerCase() || "";
  
  // Dangerous extensions
  const dangerousExts = ["exe", "bat", "cmd", "scr", "pif", "vbs", "js", "jar", "msi", "ps1"];
  const suspiciousExts = ["zip", "rar", "7z", "iso", "dmg", "apk"];
  
  if (dangerousExts.includes(ext)) {
    score += 50;
    indicators.push(`High-risk file extension (.${ext})`);
  } else if (suspiciousExts.includes(ext)) {
    score += 25;
    indicators.push(`Potentially suspicious file type (.${ext})`);
  }
  
  // Double extensions
  const nameParts = file.name.split(".");
  if (nameParts.length > 2) {
    const secondLast = nameParts[nameParts.length - 2].toLowerCase();
    if (["pdf", "doc", "jpg", "png"].includes(secondLast)) {
      score += 40;
      indicators.push("Double extension detected (possible masquerading)");
    }
  }
  
  // Suspicious naming patterns
  if (file.name.toLowerCase().includes("invoice") && dangerousExts.includes(ext)) {
    score += 20;
    indicators.push("Suspicious naming pattern (invoice + executable)");
  }
  
  if (file.name.toLowerCase().includes("crack") || file.name.toLowerCase().includes("keygen")) {
    score += 30;
    indicators.push("Potentially malicious naming (crack/keygen)");
  }
  
  // File size anomalies
  if (file.size === 0) {
    score += 15;
    indicators.push("Empty file");
  } else if (file.size < 1024 && dangerousExts.includes(ext)) {
    score += 20;
    indicators.push("Unusually small executable");
  }
  
  // Normalize
  score = Math.min(100, score);
  
  let riskLevel: "safe" | "suspicious" | "malicious";
  if (score < 25) riskLevel = "safe";
  else if (score < 60) riskLevel = "suspicious";
  else riskLevel = "malicious";
  
  if (indicators.length === 0) {
    indicators.push("No immediate threats detected");
  }
  
  return {
    name: file.name,
    size: file.size,
    type: file.type || "Unknown",
    riskLevel,
    score,
    indicators,
  };
}

// Threat statistics data
const threatStats = [
  { name: "Phishing", value: 42, color: "#FF4757" },
  { name: "Malware", value: 28, color: "#FF8C00" },
  { name: "Suspicious", value: 18, color: "#FFD700" },
  { name: "Clean", value: 12, color: "#00FF88" },
];

const recentThreats = [
  { id: 1, type: "Phishing URL", target: "secure-bank-login.com", severity: "critical", time: "5m ago" },
  { id: 2, type: "Malware File", target: "invoice.pdf.exe", severity: "high", time: "12m ago" },
  { id: 3, type: "Suspicious Domain", target: "free-prize-winner.net", severity: "medium", time: "28m ago" },
  { id: 4, type: "Phishing Email", target: "account-verify@amaz0n.com", severity: "high", time: "45m ago" },
];

export default function ThreatIntelligencePage() {
  const [urlInput, setUrlInput] = useState("");
  const [urlAnalysis, setUrlAnalysis] = useState<URLAnalysis | null>(null);
  const [isAnalyzingUrl, setIsAnalyzingUrl] = useState(false);
  
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileAnalysis, setFileAnalysis] = useState<FileAnalysis | null>(null);
  const [isAnalyzingFile, setIsAnalyzingFile] = useState(false);
  
  const [hashInput, setHashInput] = useState("");
  const [hashResult, setHashResult] = useState<{ found: boolean; type?: string; details?: string } | null>(null);
  
  const handleAnalyzeUrl = async () => {
    if (!urlInput) return;
    
    setIsAnalyzingUrl(true);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    const analysis = analyzeURL(urlInput);
    setUrlAnalysis(analysis);
    setIsAnalyzingUrl(false);
  };
  
  const handleAnalyzeFile = async () => {
    if (!selectedFile) return;
    
    setIsAnalyzingFile(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    const analysis = analyzeFile(selectedFile);
    setFileAnalysis(analysis);
    setIsAnalyzingFile(false);
  };
  
  const handleCheckHash = () => {
    // Simulated hash database lookup
    const knownMaliciousHashes = [
      "e99a18c428cb38d5f260853678922e03",
      "5d41402abc4b2a76b9719d911017c592",
      "098f6bcd4621d373cade4e832627b4f6",
    ];
    
    if (!hashInput) return;
    
    if (knownMaliciousHashes.includes(hashInput.toLowerCase())) {
      setHashResult({
        found: true,
        type: "Malware - Trojan.GenericKD",
        details: "This hash is associated with known malware. First seen: 2024-01-15. Threat level: High.",
      });
    } else if (hashInput.length === 32 || hashInput.length === 64) {
      setHashResult({
        found: false,
        details: "Hash not found in threat database. File may be clean or not yet catalogued.",
      });
    } else {
      setHashResult({
        found: false,
        details: "Invalid hash format. Please enter a valid MD5 (32 chars) or SHA-256 (64 chars) hash.",
      });
    }
  };
  
  const getRiskColor = (level: string) => {
    switch (level) {
      case "low":
      case "safe":
        return "text-cyber-green";
      case "medium":
      case "suspicious":
        return "text-cyber-yellow";
      case "high":
        return "text-orange-500";
      case "critical":
      case "malicious":
        return "text-destructive";
      default:
        return "text-muted-foreground";
    }
  };
  
  const getRiskBg = (level: string) => {
    switch (level) {
      case "low":
      case "safe":
        return "bg-cyber-green/20";
      case "medium":
      case "suspicious":
        return "bg-cyber-yellow/20";
      case "high":
        return "bg-orange-500/20";
      case "critical":
      case "malicious":
        return "bg-destructive/20";
      default:
        return "bg-muted/20";
    }
  };
  
  return (
    <div className="min-h-screen">
      <DashboardHeader 
        title="Threat Intelligence" 
        subtitle="URL scanning, file analysis, and threat detection"
      />
      
      <div className="p-6 space-y-6">
        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="glass-card rounded-2xl p-6 cyber-card-hover">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Threats Detected</p>
                <p className="text-3xl font-bold text-destructive">247</p>
              </div>
              <AlertOctagon className="w-10 h-10 text-destructive/50" />
            </div>
            <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
              <TrendingUp className="w-3 h-3 text-destructive" />
              +12% from last week
            </p>
          </div>
          
          <div className="glass-card rounded-2xl p-6 cyber-card-hover">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">URLs Scanned</p>
                <p className="text-3xl font-bold">1,892</p>
              </div>
              <Globe className="w-10 h-10 text-primary/50" />
            </div>
            <p className="text-xs text-muted-foreground mt-2">Today</p>
          </div>
          
          <div className="glass-card rounded-2xl p-6 cyber-card-hover">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Files Analyzed</p>
                <p className="text-3xl font-bold">456</p>
              </div>
              <FileWarning className="w-10 h-10 text-secondary/50" />
            </div>
            <p className="text-xs text-muted-foreground mt-2">Today</p>
          </div>
          
          <div className="glass-card rounded-2xl p-6 cyber-card-hover">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Blocked</p>
                <p className="text-3xl font-bold text-cyber-green">98.5%</p>
              </div>
              <Shield className="w-10 h-10 text-cyber-green/50" />
            </div>
            <p className="text-xs text-muted-foreground mt-2">Success rate</p>
          </div>
        </div>
        
        {/* Main Tools */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* URL Scanner */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-cyan-400 flex items-center justify-center">
                <Globe className="w-5 h-5 text-background" />
              </div>
              <div>
                <h3 className="font-semibold">URL Phishing Detector</h3>
                <p className="text-sm text-muted-foreground">AI-powered URL analysis</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="flex-1 relative">
                  <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    placeholder="Enter URL to analyze..."
                    className="w-full cyber-input rounded-xl pl-11 pr-4 py-3"
                    onKeyDown={(e) => e.key === "Enter" && handleAnalyzeUrl()}
                  />
                </div>
                <Button 
                  onClick={handleAnalyzeUrl}
                  disabled={isAnalyzingUrl || !urlInput}
                  className="cyber-button-primary px-6"
                >
                  {isAnalyzingUrl ? (
                    <Activity className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      <Scan className="w-4 h-4 mr-2" />
                      Scan
                    </>
                  )}
                </Button>
              </div>
              
              {/* URL Analysis Results */}
              {urlAnalysis && (
                <div className="space-y-4 p-4 rounded-xl bg-muted/30 animate-in slide-in-from-top-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {urlAnalysis.riskLevel === "low" ? (
                        <CheckCircle className="w-6 h-6 text-cyber-green" />
                      ) : urlAnalysis.riskLevel === "critical" ? (
                        <XCircle className="w-6 h-6 text-destructive" />
                      ) : (
                        <AlertTriangle className="w-6 h-6 text-cyber-yellow" />
                      )}
                      <div>
                        <p className="font-medium">Risk Assessment</p>
                        <p className={cn("text-sm capitalize", getRiskColor(urlAnalysis.riskLevel))}>
                          {urlAnalysis.riskLevel} Risk
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold">{urlAnalysis.score}%</p>
                      <p className="text-xs text-muted-foreground">Threat Score</p>
                    </div>
                  </div>
                  
                  {/* Progress bar */}
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className={cn(
                        "h-2 rounded-full transition-all",
                        urlAnalysis.score < 20 ? "bg-cyber-green" :
                        urlAnalysis.score < 45 ? "bg-cyber-yellow" :
                        urlAnalysis.score < 70 ? "bg-orange-500" : "bg-destructive"
                      )}
                      style={{ width: `${urlAnalysis.score}%` }}
                    />
                  </div>
                  
                  {/* Details */}
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2">
                      <span className={urlAnalysis.details.hasSSL ? "text-cyber-green" : "text-destructive"}>
                        {urlAnalysis.details.hasSSL ? <CheckCircle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                      </span>
                      <span>SSL/TLS</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={urlAnalysis.details.ip_based ? "text-destructive" : "text-cyber-green"}>
                        {urlAnalysis.details.ip_based ? <XCircle className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
                      </span>
                      <span>Domain Name</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={urlAnalysis.details.shortened ? "text-cyber-yellow" : "text-cyber-green"}>
                        {urlAnalysis.details.shortened ? <AlertTriangle className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
                      </span>
                      <span>Not Shortened</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={urlAnalysis.details.typosquatting ? "text-destructive" : "text-cyber-green"}>
                        {urlAnalysis.details.typosquatting ? <XCircle className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
                      </span>
                      <span>Typosquatting</span>
                    </div>
                  </div>
                  
                  {/* Indicators */}
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Indicators:</p>
                    <ul className="space-y-1">
                      {urlAnalysis.indicators.map((indicator, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
                          {indicator}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          {/* File Scanner */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-secondary to-purple-400 flex items-center justify-center">
                <FileWarning className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold">File Analyzer</h3>
                <p className="text-sm text-muted-foreground">Malware & risk detection</p>
              </div>
            </div>
            
            <div className="space-y-4">
              {/* File upload */}
              <div className="border-2 border-dashed border-primary/20 rounded-xl p-6 text-center hover:border-primary/40 transition-colors">
                {selectedFile ? (
                  <div className="space-y-2">
                    <FileWarning className="w-10 h-10 mx-auto text-primary" />
                    <p className="font-medium">{selectedFile.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {(selectedFile.size / 1024).toFixed(2)} KB
                    </p>
                    <button
                      onClick={() => {
                        setSelectedFile(null);
                        setFileAnalysis(null);
                      }}
                      className="text-sm text-destructive hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <label className="cursor-pointer space-y-2 block">
                    <Scan className="w-10 h-10 mx-auto text-muted-foreground" />
                    <p className="text-muted-foreground">
                      Drop a file or <span className="text-primary">browse</span>
                    </p>
                    <input
                      type="file"
                      className="hidden"
                      onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                    />
                  </label>
                )}
              </div>
              
              {selectedFile && !fileAnalysis && (
                <Button 
                  onClick={handleAnalyzeFile}
                  disabled={isAnalyzingFile}
                  className="w-full cyber-button-primary"
                >
                  {isAnalyzingFile ? (
                    <>
                      <Activity className="w-4 h-4 mr-2 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Scan className="w-4 h-4 mr-2" />
                      Analyze File
                    </>
                  )}
                </Button>
              )}
              
              {/* File Analysis Results */}
              {fileAnalysis && (
                <div className="space-y-4 p-4 rounded-xl bg-muted/30 animate-in slide-in-from-top-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {fileAnalysis.riskLevel === "safe" ? (
                        <CheckCircle className="w-6 h-6 text-cyber-green" />
                      ) : fileAnalysis.riskLevel === "malicious" ? (
                        <XCircle className="w-6 h-6 text-destructive" />
                      ) : (
                        <AlertTriangle className="w-6 h-6 text-cyber-yellow" />
                      )}
                      <div>
                        <p className="font-medium">{fileAnalysis.name}</p>
                        <p className={cn("text-sm capitalize", getRiskColor(fileAnalysis.riskLevel))}>
                          {fileAnalysis.riskLevel}
                        </p>
                      </div>
                    </div>
                    <span className={cn(
                      "px-3 py-1 rounded-full text-xs font-medium",
                      getRiskBg(fileAnalysis.riskLevel),
                      getRiskColor(fileAnalysis.riskLevel)
                    )}>
                      {fileAnalysis.score}% Risk
                    </span>
                  </div>
                  
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Analysis:</p>
                    <ul className="space-y-1">
                      {fileAnalysis.indicators.map((indicator, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
                          {indicator}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        
        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Hash Checker */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyber-green to-emerald-400 flex items-center justify-center">
                <Hash className="w-5 h-5 text-background" />
              </div>
              <div>
                <h3 className="font-semibold">Hash Lookup</h3>
                <p className="text-sm text-muted-foreground">Check file hashes</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <input
                type="text"
                value={hashInput}
                onChange={(e) => setHashInput(e.target.value)}
                placeholder="Enter MD5 or SHA-256 hash..."
                className="w-full cyber-input rounded-xl px-4 py-3 font-mono text-sm"
              />
              <Button onClick={handleCheckHash} className="w-full cyber-button-primary">
                <Search className="w-4 h-4 mr-2" />
                Check Hash
              </Button>
              
              {hashResult && (
                <div className={cn(
                  "p-4 rounded-xl",
                  hashResult.found ? "bg-destructive/20" : "bg-muted/30"
                )}>
                  <div className="flex items-center gap-2 mb-2">
                    {hashResult.found ? (
                      <XCircle className="w-5 h-5 text-destructive" />
                    ) : (
                      <CheckCircle className="w-5 h-5 text-cyber-green" />
                    )}
                    <span className={cn(
                      "font-medium",
                      hashResult.found ? "text-destructive" : "text-cyber-green"
                    )}>
                      {hashResult.found ? "Threat Found!" : "Not Found"}
                    </span>
                  </div>
                  {hashResult.type && (
                    <p className="text-sm font-medium text-destructive mb-1">{hashResult.type}</p>
                  )}
                  <p className="text-sm text-muted-foreground">{hashResult.details}</p>
                </div>
              )}
            </div>
          </div>
          
          {/* Threat Distribution */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div>
                <h3 className="font-semibold">Threat Distribution</h3>
                <p className="text-sm text-muted-foreground">Last 24 hours</p>
              </div>
            </div>
            
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={threatStats}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {threatStats.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(15, 23, 42, 0.9)",
                      border: "1px solid rgba(0, 245, 255, 0.2)",
                      borderRadius: "8px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4 mt-4">
              {threatStats.map((item) => (
                <div key={item.name} className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-muted-foreground">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Recent Threats */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-semibold">Recent Threats</h3>
                <p className="text-sm text-muted-foreground">Latest detections</p>
              </div>
            </div>
            
            <div className="space-y-3">
              {recentThreats.map((threat) => (
                <div key={threat.id} className="flex items-center justify-between p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-2 h-2 rounded-full",
                      threat.severity === "critical" ? "bg-destructive" :
                      threat.severity === "high" ? "bg-orange-500" : "bg-cyber-yellow"
                    )} />
                    <div>
                      <p className="text-sm font-medium">{threat.type}</p>
                      <p className="text-xs text-muted-foreground truncate max-w-[150px]">
                        {threat.target}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    {threat.time}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
