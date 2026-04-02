"use client";

import { useState } from "react";
import { DashboardHeader } from "@/components/dashboard-header";
import {
  Cloud,
  Shield,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Upload,
  FileText,
  Server,
  Database,
  Lock,
  Unlock,
  Eye,
  RefreshCw,
  AlertOctagon,
  TrendingUp,
  HardDrive,
  Wifi,
  Key,
  Users,
  Settings,
  Info,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
} from "recharts";

// Cloud security checklist items
const securityChecklist = [
  {
    id: "mfa",
    category: "Authentication",
    title: "Multi-Factor Authentication",
    description: "Enable MFA for all admin accounts",
    status: "pass",
    severity: "critical",
    recommendation: "All accounts have MFA enabled",
  },
  {
    id: "encryption",
    category: "Data Protection",
    title: "Data Encryption at Rest",
    description: "Ensure all stored data is encrypted",
    status: "pass",
    severity: "critical",
    recommendation: "AES-256 encryption is active",
  },
  {
    id: "transit",
    category: "Data Protection",
    title: "Data Encryption in Transit",
    description: "Use TLS 1.3 for all data transfers",
    status: "pass",
    severity: "critical",
    recommendation: "TLS 1.3 is enforced",
  },
  {
    id: "public-buckets",
    category: "Storage",
    title: "Public Storage Buckets",
    description: "Check for publicly accessible storage",
    status: "fail",
    severity: "high",
    recommendation: "2 buckets have public access. Review and restrict.",
  },
  {
    id: "logging",
    category: "Monitoring",
    title: "Access Logging",
    description: "Enable comprehensive access logs",
    status: "pass",
    severity: "medium",
    recommendation: "CloudTrail logging is enabled",
  },
  {
    id: "backups",
    category: "Data Protection",
    title: "Automated Backups",
    description: "Regular automated backup configuration",
    status: "warning",
    severity: "medium",
    recommendation: "Backup frequency could be increased",
  },
  {
    id: "iam",
    category: "Access Control",
    title: "IAM Policy Review",
    description: "Least privilege access policies",
    status: "warning",
    severity: "high",
    recommendation: "3 overly permissive policies detected",
  },
  {
    id: "firewall",
    category: "Network",
    title: "Firewall Rules",
    description: "Security group configurations",
    status: "pass",
    severity: "high",
    recommendation: "All rules follow best practices",
  },
  {
    id: "keys",
    category: "Authentication",
    title: "API Key Rotation",
    description: "Regular rotation of API credentials",
    status: "fail",
    severity: "medium",
    recommendation: "5 API keys older than 90 days",
  },
  {
    id: "ports",
    category: "Network",
    title: "Open Ports",
    description: "Minimize exposed network ports",
    status: "warning",
    severity: "medium",
    recommendation: "Port 22 is open to 0.0.0.0/0",
  },
];

// Ransomware patterns
const ransomwarePatterns = [
  { extension: ".encrypted", risk: "high", family: "Generic Ransomware" },
  { extension: ".locked", risk: "high", family: "Locker Variant" },
  { extension: ".crypto", risk: "high", family: "CryptoLocker" },
  { extension: ".wannacry", risk: "critical", family: "WannaCry" },
  { extension: ".ryuk", risk: "critical", family: "Ryuk" },
  { extension: ".maze", risk: "critical", family: "Maze" },
];

// Cloud resource data
const cloudResources = [
  { name: "Storage", used: 75, total: 100, unit: "TB", icon: HardDrive },
  { name: "Compute", used: 45, total: 80, unit: "vCPUs", icon: Server },
  { name: "Database", used: 120, total: 200, unit: "GB", icon: Database },
  { name: "Network", used: 850, total: 1000, unit: "Mbps", icon: Wifi },
];

// Security posture data for radar chart
const securityPostureData = [
  { subject: "Identity", A: 85 },
  { subject: "Data", A: 78 },
  { subject: "Network", A: 92 },
  { subject: "Compute", A: 88 },
  { subject: "Storage", A: 65 },
  { subject: "Logging", A: 95 },
];

// Compliance data
const complianceData = [
  { name: "SOC 2", score: 92 },
  { name: "ISO 27001", score: 88 },
  { name: "GDPR", score: 95 },
  { name: "HIPAA", score: 78 },
  { name: "PCI DSS", score: 85 },
];

export default function CloudSecurityPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [scanResult, setScanResult] = useState<{
    status: "clean" | "suspicious" | "infected";
    threats: string[];
    score: number;
  } | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const handleFileScan = async () => {
    if (!selectedFile) return;

    setIsScanning(true);
    await new Promise((resolve) => setTimeout(resolve, 2500));

    // Simulate scan with realistic detection
    const ext = selectedFile.name.split(".").pop()?.toLowerCase();
    const suspiciousExts = ["exe", "bat", "cmd", "scr", "js", "vbs", "ps1"];
    const ransomwareExts = ransomwarePatterns.map((p) => p.extension.slice(1));

    let status: "clean" | "suspicious" | "infected" = "clean";
    const threats: string[] = [];
    let score = 0;

    if (ransomwareExts.includes(`.${ext}`)) {
      status = "infected";
      score = 95;
      const pattern = ransomwarePatterns.find((p) => p.extension === `.${ext}`);
      threats.push(`Ransomware signature detected: ${pattern?.family}`);
    } else if (suspiciousExts.includes(ext || "")) {
      status = "suspicious";
      score = 45;
      threats.push("Executable file type detected");
      threats.push("Requires manual review before upload");
    } else {
      score = 5;
      threats.push("No immediate threats detected");
    }

    setScanResult({ status, threats, score });
    setIsScanning(false);
  };

  const passCount = securityChecklist.filter((item) => item.status === "pass").length;
  const failCount = securityChecklist.filter((item) => item.status === "fail").length;
  const warnCount = securityChecklist.filter((item) => item.status === "warning").length;
  const overallScore = Math.round((passCount / securityChecklist.length) * 100);

  const categories = [...new Set(securityChecklist.map((item) => item.category))];
  const filteredChecklist = activeCategory
    ? securityChecklist.filter((item) => item.category === activeCategory)
    : securityChecklist;

  return (
    <div className="min-h-screen">
      <DashboardHeader
        title="Cloud Security"
        subtitle="Infrastructure protection and compliance"
      />

      <div className="p-6 space-y-6">
        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="glass-card rounded-2xl p-6 cyber-card-hover">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Security Score</p>
                <p className="text-3xl font-bold text-primary">{overallScore}%</p>
              </div>
              <Shield className="w-10 h-10 text-primary/50" />
            </div>
            <div className="mt-3 w-full bg-muted rounded-full h-2">
              <div
                className="h-2 rounded-full bg-gradient-to-r from-primary to-secondary"
                style={{ width: `${overallScore}%` }}
              />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 cyber-card-hover">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Checks Passed</p>
                <p className="text-3xl font-bold text-cyber-green">{passCount}</p>
              </div>
              <CheckCircle className="w-10 h-10 text-cyber-green/50" />
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {Math.round((passCount / securityChecklist.length) * 100)}% compliance
            </p>
          </div>

          <div className="glass-card rounded-2xl p-6 cyber-card-hover">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Issues Found</p>
                <p className="text-3xl font-bold text-destructive">{failCount}</p>
              </div>
              <XCircle className="w-10 h-10 text-destructive/50" />
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {failCount} critical issues
            </p>
          </div>

          <div className="glass-card rounded-2xl p-6 cyber-card-hover">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Warnings</p>
                <p className="text-3xl font-bold text-cyber-yellow">{warnCount}</p>
              </div>
              <AlertTriangle className="w-10 h-10 text-cyber-yellow/50" />
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Requires attention
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Security Checklist */}
          <div className="lg:col-span-2 glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-semibold">Security Checklist</h3>
                <p className="text-sm text-muted-foreground">
                  Cloud misconfiguration detection
                </p>
              </div>
              <Button variant="outline" className="cyber-button border-primary/30">
                <RefreshCw className="w-4 h-4 mr-2" />
                Re-scan
              </Button>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2 mb-6">
              <button
                onClick={() => setActiveCategory(null)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-sm transition-colors",
                  !activeCategory
                    ? "bg-primary text-background"
                    : "bg-muted/30 text-muted-foreground hover:text-foreground"
                )}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-sm transition-colors",
                    activeCategory === cat
                      ? "bg-primary text-background"
                      : "bg-muted/30 text-muted-foreground hover:text-foreground"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Checklist Items */}
            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
              {filteredChecklist.map((item) => (
                <div
                  key={item.id}
                  className={cn(
                    "p-4 rounded-xl border transition-colors",
                    item.status === "pass"
                      ? "bg-cyber-green/5 border-cyber-green/20"
                      : item.status === "fail"
                      ? "bg-destructive/5 border-destructive/20"
                      : "bg-cyber-yellow/5 border-cyber-yellow/20"
                  )}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={cn(
                        "w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0",
                        item.status === "pass"
                          ? "bg-cyber-green/20"
                          : item.status === "fail"
                          ? "bg-destructive/20"
                          : "bg-cyber-yellow/20"
                      )}
                    >
                      {item.status === "pass" ? (
                        <CheckCircle className="w-4 h-4 text-cyber-green" />
                      ) : item.status === "fail" ? (
                        <XCircle className="w-4 h-4 text-destructive" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-cyber-yellow" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium">{item.title}</h4>
                        <span
                          className={cn(
                            "px-2 py-0.5 rounded text-xs",
                            item.severity === "critical"
                              ? "bg-destructive/20 text-destructive"
                              : item.severity === "high"
                              ? "bg-orange-500/20 text-orange-500"
                              : "bg-cyber-yellow/20 text-cyber-yellow"
                          )}
                        >
                          {item.severity}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {item.description}
                      </p>
                      <p className="text-sm flex items-start gap-2">
                        <Info className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                        {item.recommendation}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* File Scanner */}
            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-cyan-400 flex items-center justify-center">
                  <Cloud className="w-5 h-5 text-background" />
                </div>
                <div>
                  <h3 className="font-semibold">Cloud Upload Scanner</h3>
                  <p className="text-sm text-muted-foreground">Pre-upload security</p>
                </div>
              </div>

              {/* Upload Zone */}
              <div className="border-2 border-dashed border-primary/20 rounded-xl p-6 text-center hover:border-primary/40 transition-colors">
                {selectedFile ? (
                  <div className="space-y-2">
                    <FileText className="w-10 h-10 mx-auto text-primary" />
                    <p className="font-medium">{selectedFile.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {(selectedFile.size / 1024).toFixed(2)} KB
                    </p>
                    <button
                      onClick={() => {
                        setSelectedFile(null);
                        setScanResult(null);
                      }}
                      className="text-sm text-destructive hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <label className="cursor-pointer space-y-2 block">
                    <Upload className="w-10 h-10 mx-auto text-muted-foreground" />
                    <p className="text-muted-foreground">
                      Drop file or <span className="text-primary">browse</span>
                    </p>
                    <input
                      type="file"
                      className="hidden"
                      onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                    />
                  </label>
                )}
              </div>

              {selectedFile && !scanResult && (
                <Button
                  onClick={handleFileScan}
                  disabled={isScanning}
                  className="w-full mt-4 cyber-button-primary"
                >
                  {isScanning ? (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                      Scanning...
                    </>
                  ) : (
                    <>
                      <Shield className="w-4 h-4 mr-2" />
                      Scan Before Upload
                    </>
                  )}
                </Button>
              )}

              {scanResult && (
                <div
                  className={cn(
                    "mt-4 p-4 rounded-xl",
                    scanResult.status === "clean"
                      ? "bg-cyber-green/10 border border-cyber-green/20"
                      : scanResult.status === "infected"
                      ? "bg-destructive/10 border border-destructive/20"
                      : "bg-cyber-yellow/10 border border-cyber-yellow/20"
                  )}
                >
                  <div className="flex items-center gap-2 mb-2">
                    {scanResult.status === "clean" ? (
                      <CheckCircle className="w-5 h-5 text-cyber-green" />
                    ) : scanResult.status === "infected" ? (
                      <AlertOctagon className="w-5 h-5 text-destructive" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 text-cyber-yellow" />
                    )}
                    <span
                      className={cn(
                        "font-medium capitalize",
                        scanResult.status === "clean"
                          ? "text-cyber-green"
                          : scanResult.status === "infected"
                          ? "text-destructive"
                          : "text-cyber-yellow"
                      )}
                    >
                      {scanResult.status === "clean"
                        ? "File is Safe"
                        : scanResult.status === "infected"
                        ? "Threat Detected!"
                        : "Suspicious File"}
                    </span>
                  </div>
                  <ul className="space-y-1">
                    {scanResult.threats.map((threat, i) => (
                      <li key={i} className="text-sm text-muted-foreground">
                        {threat}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Compliance Scores */}
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-semibold mb-4">Compliance Status</h3>
              <div className="space-y-4">
                {complianceData.map((item) => (
                  <div key={item.name} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>{item.name}</span>
                      <span
                        className={cn(
                          "font-medium",
                          item.score >= 90
                            ? "text-cyber-green"
                            : item.score >= 80
                            ? "text-cyber-yellow"
                            : "text-orange-500"
                        )}
                      >
                        {item.score}%
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className={cn(
                          "h-2 rounded-full transition-all",
                          item.score >= 90
                            ? "bg-cyber-green"
                            : item.score >= 80
                            ? "bg-cyber-yellow"
                            : "bg-orange-500"
                        )}
                        style={{ width: `${item.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Security Posture Radar */}
          <div className="glass-card rounded-2xl p-6">
            <h3 className="font-semibold mb-4">Security Posture</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={securityPostureData}>
                  <PolarGrid stroke="rgba(0,245,255,0.2)" />
                  <PolarAngleAxis dataKey="subject" stroke="#8892B0" fontSize={12} />
                  <Radar
                    name="Security"
                    dataKey="A"
                    stroke="#00F5FF"
                    fill="#00F5FF"
                    fillOpacity={0.3}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(15, 23, 42, 0.9)",
                      border: "1px solid rgba(0, 245, 255, 0.2)",
                      borderRadius: "8px",
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Resource Usage */}
          <div className="glass-card rounded-2xl p-6">
            <h3 className="font-semibold mb-4">Cloud Resources</h3>
            <div className="space-y-4">
              {cloudResources.map((resource) => (
                <div key={resource.name} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <resource.icon className="w-4 h-4 text-primary" />
                      <span className="text-sm">{resource.name}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {resource.used} / {resource.total} {resource.unit}
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className={cn(
                        "h-2 rounded-full transition-all",
                        (resource.used / resource.total) * 100 >= 90
                          ? "bg-destructive"
                          : (resource.used / resource.total) * 100 >= 75
                          ? "bg-cyber-yellow"
                          : "bg-gradient-to-r from-primary to-secondary"
                      )}
                      style={{ width: `${(resource.used / resource.total) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Ransomware Alert Patterns */}
            <div className="mt-6 pt-6 border-t border-primary/10">
              <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
                <AlertOctagon className="w-4 h-4 text-destructive" />
                Ransomware Patterns Monitored
              </h4>
              <div className="flex flex-wrap gap-2">
                {ransomwarePatterns.slice(0, 4).map((pattern) => (
                  <span
                    key={pattern.extension}
                    className={cn(
                      "px-2 py-1 rounded text-xs font-mono",
                      pattern.risk === "critical"
                        ? "bg-destructive/20 text-destructive"
                        : "bg-orange-500/20 text-orange-500"
                    )}
                  >
                    {pattern.extension}
                  </span>
                ))}
                <span className="px-2 py-1 rounded text-xs bg-muted text-muted-foreground">
                  +{ransomwarePatterns.length - 4} more
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
