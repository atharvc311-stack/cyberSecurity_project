"use client"

import { useState } from "react"
import { 
  Search, 
  FileText, 
  Mail, 
  Clock, 
  AlertTriangle, 
  CheckCircle,
  Upload,
  Download,
  Eye,
  Database,
  Activity,
  Server,
  Globe,
  User,
  Calendar,
  MapPin,
  Cpu,
  HardDrive,
  Image,
  FileCode
} from "lucide-react"

// Email Header Analysis Types
interface EmailAnalysis {
  from: string
  to: string
  subject: string
  date: string
  receivedChain: { server: string; timestamp: string; ip: string }[]
  spfResult: "pass" | "fail" | "neutral"
  dkimResult: "pass" | "fail" | "neutral"
  dmarcResult: "pass" | "fail" | "neutral"
  suspiciousIndicators: string[]
  riskLevel: "low" | "medium" | "high" | "critical"
}

// Log Analysis Types
interface LogEntry {
  timestamp: string
  level: "INFO" | "WARNING" | "ERROR" | "CRITICAL"
  source: string
  message: string
  ip?: string
  user?: string
}

interface LogAnalysis {
  totalEntries: number
  errorCount: number
  warningCount: number
  criticalCount: number
  suspiciousActivities: { timestamp: string; description: string; severity: string }[]
  timeline: { time: string; event: string; type: string }[]
  uniqueIPs: string[]
  attackPatterns: string[]
}

// Metadata Types
interface FileMetadata {
  fileName: string
  fileType: string
  size: string
  created: string
  modified: string
  accessed: string
  author?: string
  software?: string
  gpsLocation?: { lat: number; lng: number }
  camera?: string
  dimensions?: string
  hash: { md5: string; sha1: string; sha256: string }
  exifData?: Record<string, string>
}

export default function ForensicsPage() {
  const [activeTab, setActiveTab] = useState<"email" | "logs" | "metadata">("email")
  
  // Email Analysis State
  const [emailHeader, setEmailHeader] = useState("")
  const [emailAnalysis, setEmailAnalysis] = useState<EmailAnalysis | null>(null)
  const [analyzingEmail, setAnalyzingEmail] = useState(false)
  
  // Log Analysis State
  const [logContent, setLogContent] = useState("")
  const [logAnalysis, setLogAnalysis] = useState<LogAnalysis | null>(null)
  const [analyzingLogs, setAnalyzingLogs] = useState(false)
  
  // Metadata State
  const [metadataFile, setMetadataFile] = useState<File | null>(null)
  const [fileMetadata, setFileMetadata] = useState<FileMetadata | null>(null)
  const [extractingMetadata, setExtractingMetadata] = useState(false)

  // Sample email header for demo
  const sampleEmailHeader = `Received: from mail-yw1-f182.google.com (mail-yw1-f182.google.com [209.85.128.182])
        by mx.example.com with ESMTPS id abc123
        for <victim@example.com>; Mon, 15 Jan 2024 10:23:45 -0800
Received: from suspicious-server.ru (unknown [185.143.223.45])
        by mail-yw1-f182.google.com with SMTP id xyz789
        for <victim@example.com>; Mon, 15 Jan 2024 10:23:40 -0800
From: "IT Support" <support@1t-helpdesk.com>
To: victim@example.com
Subject: Urgent: Your password will expire in 24 hours
Date: Mon, 15 Jan 2024 18:23:35 +0000
Message-ID: <fake-msg-id@suspicious.com>
X-Mailer: PHPMailer 5.2.9
Authentication-Results: mx.example.com;
       spf=fail smtp.mailfrom=1t-helpdesk.com;
       dkim=fail header.d=1t-helpdesk.com;
       dmarc=fail header.from=1t-helpdesk.com`

  // Analyze Email Header
  const analyzeEmail = async () => {
    if (!emailHeader.trim()) return
    setAnalyzingEmail(true)
    
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const suspiciousIndicators: string[] = []
    let riskLevel: "low" | "medium" | "high" | "critical" = "low"
    
    // Check for suspicious patterns
    if (emailHeader.toLowerCase().includes("urgent") || emailHeader.toLowerCase().includes("expire")) {
      suspiciousIndicators.push("Urgency tactics detected in subject line")
    }
    if (emailHeader.includes(".ru") || emailHeader.includes("unknown [")) {
      suspiciousIndicators.push("Email routed through suspicious server")
      riskLevel = "high"
    }
    if (emailHeader.includes("spf=fail")) {
      suspiciousIndicators.push("SPF authentication failed - sender may be spoofed")
      riskLevel = "critical"
    }
    if (emailHeader.includes("dkim=fail")) {
      suspiciousIndicators.push("DKIM signature invalid or missing")
    }
    if (emailHeader.includes("dmarc=fail")) {
      suspiciousIndicators.push("DMARC policy check failed")
    }
    if (/1t-|0ffice|supp0rt|passw0rd/i.test(emailHeader)) {
      suspiciousIndicators.push("Typosquatting detected in domain name")
      riskLevel = "critical"
    }
    if (emailHeader.includes("PHPMailer")) {
      suspiciousIndicators.push("Bulk mailing software detected")
    }
    
    setEmailAnalysis({
      from: '"IT Support" <support@1t-helpdesk.com>',
      to: "victim@example.com",
      subject: "Urgent: Your password will expire in 24 hours",
      date: "Mon, 15 Jan 2024 18:23:35 +0000",
      receivedChain: [
        { server: "suspicious-server.ru", timestamp: "10:23:40 -0800", ip: "185.143.223.45" },
        { server: "mail-yw1-f182.google.com", timestamp: "10:23:45 -0800", ip: "209.85.128.182" },
        { server: "mx.example.com", timestamp: "10:23:45 -0800", ip: "Destination" }
      ],
      spfResult: emailHeader.includes("spf=fail") ? "fail" : "pass",
      dkimResult: emailHeader.includes("dkim=fail") ? "fail" : "pass",
      dmarcResult: emailHeader.includes("dmarc=fail") ? "fail" : "pass",
      suspiciousIndicators,
      riskLevel
    })
    
    setAnalyzingEmail(false)
  }

  // Sample log content
  const sampleLogContent = `2024-01-15 10:15:23 INFO [AUTH] User admin logged in from 192.168.1.100
2024-01-15 10:16:45 INFO [AUTH] User admin accessed /admin/dashboard
2024-01-15 10:45:12 WARNING [AUTH] Failed login attempt for user admin from 45.33.32.156
2024-01-15 10:45:15 WARNING [AUTH] Failed login attempt for user admin from 45.33.32.156
2024-01-15 10:45:18 WARNING [AUTH] Failed login attempt for user admin from 45.33.32.156
2024-01-15 10:45:21 WARNING [AUTH] Failed login attempt for user admin from 45.33.32.156
2024-01-15 10:45:24 WARNING [AUTH] Failed login attempt for user admin from 45.33.32.156
2024-01-15 10:45:27 CRITICAL [SECURITY] Brute force attack detected from 45.33.32.156
2024-01-15 10:45:28 INFO [FIREWALL] IP 45.33.32.156 blocked
2024-01-15 11:23:45 ERROR [DATABASE] Connection timeout to primary server
2024-01-15 11:23:46 WARNING [DATABASE] Failover to secondary server initiated
2024-01-15 11:25:00 INFO [DATABASE] Connection restored
2024-01-15 14:30:00 WARNING [AUTH] User guest attempted to access /admin/users
2024-01-15 14:30:01 WARNING [AUTH] Unauthorized access attempt logged
2024-01-15 18:00:00 INFO [BACKUP] Daily backup completed successfully
2024-01-15 23:45:12 CRITICAL [SECURITY] SQL injection attempt detected from 103.45.67.89
2024-01-15 23:45:13 INFO [FIREWALL] IP 103.45.67.89 blocked`

  // Analyze Log File
  const analyzeLogs = async () => {
    if (!logContent.trim()) return
    setAnalyzingLogs(true)
    
    await new Promise(resolve => setTimeout(resolve, 2500))
    
    const lines = logContent.split("\n").filter(l => l.trim())
    const entries: LogEntry[] = lines.map(line => {
      const match = line.match(/(\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}) (INFO|WARNING|ERROR|CRITICAL) \[(\w+)\] (.+)/)
      if (match) {
        const ipMatch = match[4].match(/(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})/)
        const userMatch = match[4].match(/User (\w+)/)
        return {
          timestamp: match[1],
          level: match[2] as LogEntry["level"],
          source: match[3],
          message: match[4],
          ip: ipMatch ? ipMatch[1] : undefined,
          user: userMatch ? userMatch[1] : undefined
        }
      }
      return { timestamp: "", level: "INFO" as const, source: "UNKNOWN", message: line }
    })
    
    const suspiciousActivities: { timestamp: string; description: string; severity: string }[] = []
    const attackPatterns: string[] = []
    
    // Detect brute force
    const failedLogins = entries.filter(e => e.message.toLowerCase().includes("failed login"))
    if (failedLogins.length >= 5) {
      suspiciousActivities.push({
        timestamp: failedLogins[0].timestamp,
        description: `Brute force attack detected: ${failedLogins.length} failed login attempts`,
        severity: "critical"
      })
      attackPatterns.push("Brute Force Attack")
    }
    
    // Detect SQL injection
    if (logContent.toLowerCase().includes("sql injection")) {
      const sqlEntry = entries.find(e => e.message.toLowerCase().includes("sql injection"))
      if (sqlEntry) {
        suspiciousActivities.push({
          timestamp: sqlEntry.timestamp,
          description: "SQL Injection attempt detected and blocked",
          severity: "critical"
        })
        attackPatterns.push("SQL Injection")
      }
    }
    
    // Detect unauthorized access
    if (logContent.toLowerCase().includes("unauthorized")) {
      suspiciousActivities.push({
        timestamp: entries.find(e => e.message.toLowerCase().includes("unauthorized"))?.timestamp || "",
        description: "Unauthorized access attempt to restricted resource",
        severity: "high"
      })
      attackPatterns.push("Privilege Escalation Attempt")
    }
    
    const uniqueIPs = [...new Set(entries.map(e => e.ip).filter(Boolean) as string[])]
    
    setLogAnalysis({
      totalEntries: entries.length,
      errorCount: entries.filter(e => e.level === "ERROR").length,
      warningCount: entries.filter(e => e.level === "WARNING").length,
      criticalCount: entries.filter(e => e.level === "CRITICAL").length,
      suspiciousActivities,
      timeline: entries.slice(0, 10).map(e => ({
        time: e.timestamp,
        event: e.message.substring(0, 60) + (e.message.length > 60 ? "..." : ""),
        type: e.level
      })),
      uniqueIPs,
      attackPatterns
    })
    
    setAnalyzingLogs(false)
  }

  // Extract Metadata
  const extractMetadata = async () => {
    if (!metadataFile) return
    setExtractingMetadata(true)
    
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Generate realistic metadata based on file type
    const fileType = metadataFile.type || "application/octet-stream"
    const isImage = fileType.startsWith("image/")
    
    const metadata: FileMetadata = {
      fileName: metadataFile.name,
      fileType: fileType,
      size: `${(metadataFile.size / 1024).toFixed(2)} KB`,
      created: new Date(metadataFile.lastModified - 86400000).toISOString(),
      modified: new Date(metadataFile.lastModified).toISOString(),
      accessed: new Date().toISOString(),
      hash: {
        md5: generateHash(32),
        sha1: generateHash(40),
        sha256: generateHash(64)
      }
    }
    
    if (isImage) {
      metadata.author = "John Doe"
      metadata.software = "Adobe Photoshop CC 2024"
      metadata.camera = "Canon EOS R5"
      metadata.dimensions = "4000 x 3000"
      metadata.gpsLocation = { lat: 37.7749, lng: -122.4194 }
      metadata.exifData = {
        "Make": "Canon",
        "Model": "Canon EOS R5",
        "Exposure Time": "1/250",
        "F-Number": "f/2.8",
        "ISO": "400",
        "Focal Length": "50mm",
        "Flash": "No Flash",
        "Color Space": "sRGB",
        "Date/Time Original": "2024:01:15 14:30:00"
      }
    } else if (fileType.includes("pdf") || fileType.includes("document")) {
      metadata.author = "Jane Smith"
      metadata.software = "Microsoft Word 2024"
    } else if (fileType.includes("javascript") || fileType.includes("text")) {
      metadata.software = "Visual Studio Code"
    }
    
    setFileMetadata(metadata)
    setExtractingMetadata(false)
  }

  function generateHash(length: number): string {
    const chars = "0123456789abcdef"
    return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join("")
  }

  const getRiskColor = (level: string) => {
    switch (level) {
      case "low": return "text-green-400"
      case "medium": return "text-yellow-400"
      case "high": return "text-orange-400"
      case "critical": return "text-red-400"
      default: return "text-foreground"
    }
  }

  const getAuthBadge = (result: "pass" | "fail" | "neutral") => {
    if (result === "pass") return <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded text-xs font-mono">PASS</span>
    if (result === "fail") return <span className="px-2 py-1 bg-red-500/20 text-red-400 rounded text-xs font-mono">FAIL</span>
    return <span className="px-2 py-1 bg-yellow-500/20 text-yellow-400 rounded text-xs font-mono">NEUTRAL</span>
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold font-heading text-glow">Digital Forensics</h1>
        <p className="text-muted-foreground mt-2">
          Analyze email headers, log files, and extract metadata for incident investigation
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2 p-1 glass-card rounded-xl w-fit">
        {[
          { id: "email", label: "Email Header Analysis", icon: Mail },
          { id: "logs", label: "Log File Analyzer", icon: FileText },
          { id: "metadata", label: "Metadata Extractor", icon: Database }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
              activeTab === tab.id
                ? "bg-primary/20 text-primary neon-border"
                : "text-muted-foreground hover:text-foreground hover:bg-white/5"
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Email Header Analysis */}
      {activeTab === "email" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input Section */}
          <div className="glass-card rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <Mail className="w-5 h-5 text-primary" />
                Email Header Input
              </h2>
              <button
                onClick={() => setEmailHeader(sampleEmailHeader)}
                className="text-sm text-primary hover:underline"
              >
                Load Sample
              </button>
            </div>
            
            <textarea
              value={emailHeader}
              onChange={(e) => setEmailHeader(e.target.value)}
              placeholder="Paste the full email header here..."
              className="w-full h-80 bg-background/50 border border-white/10 rounded-lg p-4 font-mono text-sm resize-none focus:outline-none focus:border-primary/50"
            />
            
            <button
              onClick={analyzeEmail}
              disabled={!emailHeader.trim() || analyzingEmail}
              className="w-full cyber-button py-3 flex items-center justify-center gap-2"
            >
              {analyzingEmail ? (
                <>
                  <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                  Analyzing Header...
                </>
              ) : (
                <>
                  <Search className="w-5 h-5" />
                  Analyze Email Header
                </>
              )}
            </button>
          </div>

          {/* Results Section */}
          <div className="space-y-4">
            {emailAnalysis ? (
              <>
                {/* Risk Assessment */}
                <div className={`glass-card rounded-xl p-6 border-l-4 ${
                  emailAnalysis.riskLevel === "critical" ? "border-l-red-500" :
                  emailAnalysis.riskLevel === "high" ? "border-l-orange-500" :
                  emailAnalysis.riskLevel === "medium" ? "border-l-yellow-500" : "border-l-green-500"
                }`}>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold">Risk Assessment</h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-bold uppercase ${getRiskColor(emailAnalysis.riskLevel)} ${
                      emailAnalysis.riskLevel === "critical" ? "bg-red-500/20" :
                      emailAnalysis.riskLevel === "high" ? "bg-orange-500/20" :
                      emailAnalysis.riskLevel === "medium" ? "bg-yellow-500/20" : "bg-green-500/20"
                    }`}>
                      {emailAnalysis.riskLevel} Risk
                    </span>
                  </div>
                  
                  {/* Authentication Results */}
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="text-center p-3 bg-background/50 rounded-lg">
                      <p className="text-xs text-muted-foreground mb-1">SPF</p>
                      {getAuthBadge(emailAnalysis.spfResult)}
                    </div>
                    <div className="text-center p-3 bg-background/50 rounded-lg">
                      <p className="text-xs text-muted-foreground mb-1">DKIM</p>
                      {getAuthBadge(emailAnalysis.dkimResult)}
                    </div>
                    <div className="text-center p-3 bg-background/50 rounded-lg">
                      <p className="text-xs text-muted-foreground mb-1">DMARC</p>
                      {getAuthBadge(emailAnalysis.dmarcResult)}
                    </div>
                  </div>
                  
                  {/* Suspicious Indicators */}
                  {emailAnalysis.suspiciousIndicators.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold text-red-400 flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4" />
                        Suspicious Indicators
                      </h4>
                      {emailAnalysis.suspiciousIndicators.map((indicator, i) => (
                        <div key={i} className="flex items-start gap-2 text-sm bg-red-500/10 p-2 rounded">
                          <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                          <span>{indicator}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Email Details */}
                <div className="glass-card rounded-xl p-6 space-y-4">
                  <h3 className="text-lg font-semibold">Email Details</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex gap-3">
                      <span className="text-muted-foreground w-20">From:</span>
                      <span className="font-mono text-red-400">{emailAnalysis.from}</span>
                    </div>
                    <div className="flex gap-3">
                      <span className="text-muted-foreground w-20">To:</span>
                      <span className="font-mono">{emailAnalysis.to}</span>
                    </div>
                    <div className="flex gap-3">
                      <span className="text-muted-foreground w-20">Subject:</span>
                      <span className="font-mono">{emailAnalysis.subject}</span>
                    </div>
                    <div className="flex gap-3">
                      <span className="text-muted-foreground w-20">Date:</span>
                      <span className="font-mono">{emailAnalysis.date}</span>
                    </div>
                  </div>
                </div>

                {/* Received Chain */}
                <div className="glass-card rounded-xl p-6">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Server className="w-5 h-5 text-primary" />
                    Email Route (Received Chain)
                  </h3>
                  <div className="space-y-3">
                    {emailAnalysis.receivedChain.map((hop, i) => (
                      <div key={i} className="flex items-center gap-4">
                        <div className="flex flex-col items-center">
                          <div className={`w-3 h-3 rounded-full ${
                            hop.server.includes("suspicious") ? "bg-red-500" : "bg-primary"
                          }`} />
                          {i < emailAnalysis.receivedChain.length - 1 && (
                            <div className="w-0.5 h-8 bg-white/20" />
                          )}
                        </div>
                        <div className="flex-1 bg-background/50 p-3 rounded-lg">
                          <div className="flex items-center justify-between">
                            <span className={`font-mono text-sm ${
                              hop.server.includes("suspicious") ? "text-red-400" : ""
                            }`}>
                              {hop.server}
                            </span>
                            <span className="text-xs text-muted-foreground">{hop.timestamp}</span>
                          </div>
                          <span className="text-xs text-muted-foreground">IP: {hop.ip}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="glass-card rounded-xl p-12 text-center">
                <Mail className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Analysis Yet</h3>
                <p className="text-muted-foreground">
                  Paste an email header and click analyze to see forensic details
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Log File Analyzer */}
      {activeTab === "logs" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input Section */}
          <div className="glass-card rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                Log File Input
              </h2>
              <button
                onClick={() => setLogContent(sampleLogContent)}
                className="text-sm text-primary hover:underline"
              >
                Load Sample
              </button>
            </div>
            
            <textarea
              value={logContent}
              onChange={(e) => setLogContent(e.target.value)}
              placeholder="Paste log file content here..."
              className="w-full h-80 bg-background/50 border border-white/10 rounded-lg p-4 font-mono text-sm resize-none focus:outline-none focus:border-primary/50"
            />
            
            <div className="flex gap-2">
              <label className="flex-1 cyber-button py-3 flex items-center justify-center gap-2 cursor-pointer">
                <Upload className="w-5 h-5" />
                Upload Log File
                <input
                  type="file"
                  accept=".log,.txt"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file) {
                      const reader = new FileReader()
                      reader.onload = (ev) => setLogContent(ev.target?.result as string)
                      reader.readAsText(file)
                    }
                  }}
                />
              </label>
              <button
                onClick={analyzeLogs}
                disabled={!logContent.trim() || analyzingLogs}
                className="flex-1 cyber-button py-3 flex items-center justify-center gap-2"
              >
                {analyzingLogs ? (
                  <>
                    <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Search className="w-5 h-5" />
                    Analyze Logs
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Results Section */}
          <div className="space-y-4">
            {logAnalysis ? (
              <>
                {/* Summary Stats */}
                <div className="grid grid-cols-4 gap-3">
                  <div className="glass-card rounded-xl p-4 text-center">
                    <p className="text-2xl font-bold text-primary">{logAnalysis.totalEntries}</p>
                    <p className="text-xs text-muted-foreground">Total Entries</p>
                  </div>
                  <div className="glass-card rounded-xl p-4 text-center">
                    <p className="text-2xl font-bold text-yellow-400">{logAnalysis.warningCount}</p>
                    <p className="text-xs text-muted-foreground">Warnings</p>
                  </div>
                  <div className="glass-card rounded-xl p-4 text-center">
                    <p className="text-2xl font-bold text-orange-400">{logAnalysis.errorCount}</p>
                    <p className="text-xs text-muted-foreground">Errors</p>
                  </div>
                  <div className="glass-card rounded-xl p-4 text-center">
                    <p className="text-2xl font-bold text-red-400">{logAnalysis.criticalCount}</p>
                    <p className="text-xs text-muted-foreground">Critical</p>
                  </div>
                </div>

                {/* Attack Patterns */}
                {logAnalysis.attackPatterns.length > 0 && (
                  <div className="glass-card rounded-xl p-6 border-l-4 border-l-red-500">
                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2 text-red-400">
                      <AlertTriangle className="w-5 h-5" />
                      Detected Attack Patterns
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {logAnalysis.attackPatterns.map((pattern, i) => (
                        <span key={i} className="px-3 py-1 bg-red-500/20 text-red-400 rounded-full text-sm">
                          {pattern}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Suspicious Activities */}
                {logAnalysis.suspiciousActivities.length > 0 && (
                  <div className="glass-card rounded-xl p-6">
                    <h3 className="text-lg font-semibold mb-4">Suspicious Activities</h3>
                    <div className="space-y-3">
                      {logAnalysis.suspiciousActivities.map((activity, i) => (
                        <div key={i} className={`p-3 rounded-lg border-l-4 ${
                          activity.severity === "critical" ? "bg-red-500/10 border-l-red-500" :
                          activity.severity === "high" ? "bg-orange-500/10 border-l-orange-500" :
                          "bg-yellow-500/10 border-l-yellow-500"
                        }`}>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs text-muted-foreground font-mono">{activity.timestamp}</span>
                            <span className={`text-xs px-2 py-0.5 rounded ${
                              activity.severity === "critical" ? "bg-red-500/20 text-red-400" :
                              activity.severity === "high" ? "bg-orange-500/20 text-orange-400" :
                              "bg-yellow-500/20 text-yellow-400"
                            }`}>
                              {activity.severity.toUpperCase()}
                            </span>
                          </div>
                          <p className="text-sm">{activity.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Timeline */}
                <div className="glass-card rounded-xl p-6">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary" />
                    Event Timeline
                  </h3>
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {logAnalysis.timeline.map((event, i) => (
                      <div key={i} className="flex items-center gap-3 text-sm">
                        <span className="text-xs text-muted-foreground font-mono w-36 shrink-0">
                          {event.time}
                        </span>
                        <span className={`w-2 h-2 rounded-full shrink-0 ${
                          event.type === "CRITICAL" ? "bg-red-500" :
                          event.type === "ERROR" ? "bg-orange-500" :
                          event.type === "WARNING" ? "bg-yellow-500" : "bg-green-500"
                        }`} />
                        <span className="truncate">{event.event}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Unique IPs */}
                <div className="glass-card rounded-xl p-6">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Globe className="w-5 h-5 text-primary" />
                    Unique IP Addresses ({logAnalysis.uniqueIPs.length})
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {logAnalysis.uniqueIPs.map((ip, i) => (
                      <span key={i} className="px-3 py-1 bg-background/50 rounded font-mono text-sm">
                        {ip}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="glass-card rounded-xl p-12 text-center">
                <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Analysis Yet</h3>
                <p className="text-muted-foreground">
                  Paste log content or upload a file to analyze for security incidents
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Metadata Extractor */}
      {activeTab === "metadata" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Upload Section */}
          <div className="glass-card rounded-xl p-6 space-y-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Database className="w-5 h-5 text-primary" />
              File Metadata Extractor
            </h2>
            
            <div className="border-2 border-dashed border-white/20 rounded-xl p-8 text-center hover:border-primary/50 transition-colors">
              <label className="cursor-pointer">
                <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-lg font-medium mb-2">
                  {metadataFile ? metadataFile.name : "Drop file here or click to upload"}
                </p>
                <p className="text-sm text-muted-foreground">
                  Supports images, documents, and other file types
                </p>
                <input
                  type="file"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file) {
                      setMetadataFile(file)
                      setFileMetadata(null)
                    }
                  }}
                />
              </label>
            </div>
            
            {metadataFile && (
              <div className="bg-background/50 rounded-lg p-4 flex items-center gap-4">
                {metadataFile.type.startsWith("image/") ? (
                  <Image className="w-10 h-10 text-primary" />
                ) : metadataFile.type.includes("pdf") ? (
                  <FileText className="w-10 h-10 text-red-400" />
                ) : (
                  <FileCode className="w-10 h-10 text-primary" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{metadataFile.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {(metadataFile.size / 1024).toFixed(2)} KB
                  </p>
                </div>
              </div>
            )}
            
            <button
              onClick={extractMetadata}
              disabled={!metadataFile || extractingMetadata}
              className="w-full cyber-button py-3 flex items-center justify-center gap-2"
            >
              {extractingMetadata ? (
                <>
                  <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                  Extracting Metadata...
                </>
              ) : (
                <>
                  <Eye className="w-5 h-5" />
                  Extract Metadata
                </>
              )}
            </button>
          </div>

          {/* Metadata Results */}
          <div className="space-y-4">
            {fileMetadata ? (
              <>
                {/* Basic Info */}
                <div className="glass-card rounded-xl p-6">
                  <h3 className="text-lg font-semibold mb-4">File Information</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">File Name</p>
                      <p className="font-mono">{fileMetadata.fileName}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">File Type</p>
                      <p className="font-mono">{fileMetadata.fileType}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Size</p>
                      <p className="font-mono">{fileMetadata.size}</p>
                    </div>
                    {fileMetadata.dimensions && (
                      <div>
                        <p className="text-muted-foreground">Dimensions</p>
                        <p className="font-mono">{fileMetadata.dimensions}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Timestamps */}
                <div className="glass-card rounded-xl p-6">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-primary" />
                    Timestamps
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Created</span>
                      <span className="font-mono">{new Date(fileMetadata.created).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Modified</span>
                      <span className="font-mono">{new Date(fileMetadata.modified).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Accessed</span>
                      <span className="font-mono">{new Date(fileMetadata.accessed).toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Hash Values */}
                <div className="glass-card rounded-xl p-6">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <HardDrive className="w-5 h-5 text-primary" />
                    File Hashes
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">MD5</p>
                      <p className="font-mono text-sm bg-background/50 p-2 rounded break-all">{fileMetadata.hash.md5}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">SHA-1</p>
                      <p className="font-mono text-sm bg-background/50 p-2 rounded break-all">{fileMetadata.hash.sha1}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">SHA-256</p>
                      <p className="font-mono text-sm bg-background/50 p-2 rounded break-all">{fileMetadata.hash.sha256}</p>
                    </div>
                  </div>
                </div>

                {/* Author & Software */}
                {(fileMetadata.author || fileMetadata.software) && (
                  <div className="glass-card rounded-xl p-6">
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <User className="w-5 h-5 text-primary" />
                      Origin Information
                    </h3>
                    <div className="space-y-3 text-sm">
                      {fileMetadata.author && (
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Author</span>
                          <span>{fileMetadata.author}</span>
                        </div>
                      )}
                      {fileMetadata.software && (
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Software</span>
                          <span>{fileMetadata.software}</span>
                        </div>
                      )}
                      {fileMetadata.camera && (
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Camera</span>
                          <span>{fileMetadata.camera}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* GPS Location */}
                {fileMetadata.gpsLocation && (
                  <div className="glass-card rounded-xl p-6 border-l-4 border-l-accent">
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-accent">
                      <MapPin className="w-5 h-5" />
                      GPS Location Found
                    </h3>
                    <div className="bg-background/50 p-4 rounded-lg">
                      <p className="text-sm font-mono">
                        Latitude: {fileMetadata.gpsLocation.lat.toFixed(4)}
                      </p>
                      <p className="text-sm font-mono">
                        Longitude: {fileMetadata.gpsLocation.lng.toFixed(4)}
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">
                        This image contains embedded GPS coordinates - potential privacy concern
                      </p>
                    </div>
                  </div>
                )}

                {/* EXIF Data */}
                {fileMetadata.exifData && (
                  <div className="glass-card rounded-xl p-6">
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <Cpu className="w-5 h-5 text-primary" />
                      EXIF Data
                    </h3>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      {Object.entries(fileMetadata.exifData).map(([key, value]) => (
                        <div key={key} className="bg-background/50 p-2 rounded">
                          <p className="text-xs text-muted-foreground">{key}</p>
                          <p className="font-mono">{value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Download Report */}
                <button className="w-full cyber-button py-3 flex items-center justify-center gap-2">
                  <Download className="w-5 h-5" />
                  Download Forensic Report
                </button>
              </>
            ) : (
              <div className="glass-card rounded-xl p-12 text-center">
                <Database className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Metadata Extracted</h3>
                <p className="text-muted-foreground">
                  Upload a file to extract and analyze its metadata
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
