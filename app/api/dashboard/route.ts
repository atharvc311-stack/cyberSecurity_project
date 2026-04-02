import { NextResponse } from "next/server"

// Simulated dashboard data - in production, this would come from MongoDB
export async function GET() {
  // Simulate some realistic cybersecurity dashboard data
  const now = new Date()
  
  const dashboardData = {
    securityScore: 78,
    scoreChange: 5,
    
    stats: {
      totalScans: 1247,
      threatsBlocked: 89,
      filesAnalyzed: 3456,
      urlsChecked: 892
    },
    
    threatAlerts: [
      {
        id: "1",
        type: "Phishing Attempt",
        severity: "high",
        source: "Email Scanner",
        timestamp: new Date(now.getTime() - 15 * 60000).toISOString(),
        status: "active",
        description: "Suspicious email with PayPal impersonation detected"
      },
      {
        id: "2",
        type: "Malware Detected",
        severity: "critical",
        source: "File Scanner",
        timestamp: new Date(now.getTime() - 45 * 60000).toISOString(),
        status: "quarantined",
        description: "Trojan.GenericKD found in downloaded file"
      },
      {
        id: "3",
        type: "Suspicious Login",
        severity: "medium",
        source: "Auth Monitor",
        timestamp: new Date(now.getTime() - 2 * 3600000).toISOString(),
        status: "investigating",
        description: "Login attempt from unusual location (Russia)"
      },
      {
        id: "4",
        type: "Port Scan",
        severity: "low",
        source: "Network Monitor",
        timestamp: new Date(now.getTime() - 4 * 3600000).toISOString(),
        status: "blocked",
        description: "External port scan blocked from IP 185.x.x.x"
      }
    ],
    
    recentScans: [
      {
        id: "s1",
        fileName: "quarterly_report.pdf",
        scanType: "file",
        result: "safe",
        timestamp: new Date(now.getTime() - 5 * 60000).toISOString()
      },
      {
        id: "s2",
        fileName: "https://suspicious-link.xyz/login",
        scanType: "url",
        result: "dangerous",
        timestamp: new Date(now.getTime() - 12 * 60000).toISOString()
      },
      {
        id: "s3",
        fileName: "software_update.exe",
        scanType: "file",
        result: "suspicious",
        timestamp: new Date(now.getTime() - 30 * 60000).toISOString()
      },
      {
        id: "s4",
        fileName: "https://docs.google.com/document",
        scanType: "url",
        result: "safe",
        timestamp: new Date(now.getTime() - 60 * 60000).toISOString()
      },
      {
        id: "s5",
        fileName: "invoice_march.xlsx",
        scanType: "file",
        result: "safe",
        timestamp: new Date(now.getTime() - 90 * 60000).toISOString()
      }
    ],
    
    threatTrends: {
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      data: [12, 19, 8, 15, 22, 14, 9]
    },
    
    riskDistribution: {
      labels: ["Phishing", "Malware", "Network", "Data Leak", "Other"],
      data: [35, 25, 20, 12, 8]
    },
    
    deviceStatus: [
      { name: "Main Workstation", status: "protected", lastScan: "2 hours ago" },
      { name: "Laptop", status: "protected", lastScan: "1 hour ago" },
      { name: "Mobile Device", status: "warning", lastScan: "3 days ago" },
      { name: "Server", status: "protected", lastScan: "30 minutes ago" }
    ],
    
    recommendations: [
      {
        priority: "high",
        title: "Enable Two-Factor Authentication",
        description: "2FA is not enabled on your account"
      },
      {
        priority: "medium",
        title: "Update System Software",
        description: "3 security patches are available"
      },
      {
        priority: "low",
        title: "Review App Permissions",
        description: "5 apps have excessive permissions"
      }
    ],
    
    lastUpdated: now.toISOString()
  }
  
  return NextResponse.json(dashboardData)
}
