import { NextRequest, NextResponse } from "next/server"

// Cloud security misconfiguration patterns
const MISCONFIGURATION_PATTERNS = [
  {
    id: "s3-public",
    service: "S3 Bucket",
    pattern: /bucket.*public|public.*bucket|s3.*acl.*public/i,
    severity: "critical",
    finding: "S3 bucket with public access detected",
    recommendation: "Enable S3 Block Public Access and review bucket policies"
  },
  {
    id: "iam-admin",
    service: "IAM",
    pattern: /AdministratorAccess|iam:.*\*|admin.*policy/i,
    severity: "high",
    finding: "Overly permissive IAM policy detected",
    recommendation: "Apply least privilege principle to IAM policies"
  },
  {
    id: "sg-open",
    service: "Security Group",
    pattern: /0\.0\.0\.0\/0|::/i,
    severity: "high",
    finding: "Security group allows traffic from any IP",
    recommendation: "Restrict inbound rules to specific IP ranges"
  },
  {
    id: "encryption-disabled",
    service: "Storage",
    pattern: /encryption.*false|encrypted.*no|sse.*disabled/i,
    severity: "medium",
    finding: "Storage encryption not enabled",
    recommendation: "Enable server-side encryption for all storage resources"
  },
  {
    id: "logging-disabled",
    service: "CloudTrail",
    pattern: /logging.*disabled|cloudtrail.*off|audit.*false/i,
    severity: "medium",
    finding: "Audit logging not enabled",
    recommendation: "Enable CloudTrail or equivalent logging service"
  },
  {
    id: "mfa-disabled",
    service: "IAM",
    pattern: /mfa.*disabled|mfa.*false|no.*mfa/i,
    severity: "high",
    finding: "MFA not enabled for users",
    recommendation: "Enable MFA for all IAM users, especially administrators"
  },
  {
    id: "root-access",
    service: "IAM",
    pattern: /root.*key|root.*access|root.*user/i,
    severity: "critical",
    finding: "Root account access keys may be in use",
    recommendation: "Remove root access keys and use IAM users instead"
  },
  {
    id: "unencrypted-traffic",
    service: "Network",
    pattern: /http:\/\/|port.*80|unencrypted/i,
    severity: "medium",
    finding: "Unencrypted network traffic detected",
    recommendation: "Use HTTPS and TLS for all network communications"
  }
]

// Ransomware indicators
const RANSOMWARE_INDICATORS = [
  {
    pattern: /\.encrypted$|\.locked$|\.crypto$/i,
    type: "File Extension",
    description: "Files with ransomware-typical extensions detected"
  },
  {
    pattern: /readme.*ransom|how.*decrypt|pay.*bitcoin/i,
    type: "Ransom Note",
    description: "Potential ransom note content detected"
  },
  {
    pattern: /mass.*rename|bulk.*encrypt|recursive.*encrypt/i,
    type: "Bulk Operation",
    description: "Mass file encryption operation detected"
  },
  {
    pattern: /shadow.*delete|vss.*remove|backup.*delete/i,
    type: "Backup Deletion",
    description: "Shadow copy or backup deletion detected"
  }
]

interface CloudScanResult {
  timestamp: string
  scanType: string
  totalFindings: number
  criticalCount: number
  highCount: number
  mediumCount: number
  lowCount: number
  findings: Array<{
    id: string
    service: string
    severity: string
    finding: string
    recommendation: string
    lineNumber?: number
  }>
  ransomwareAlerts: Array<{
    type: string
    description: string
    detected: boolean
  }>
  complianceStatus: {
    overall: string
    frameworks: Array<{
      name: string
      status: string
      passedChecks: number
      totalChecks: number
    }>
  }
}

function scanConfiguration(config: string): CloudScanResult {
  const findings: CloudScanResult["findings"] = []
  let criticalCount = 0
  let highCount = 0
  let mediumCount = 0
  let lowCount = 0
  
  // Split config into lines for line number tracking
  const lines = config.split("\n")
  
  // Check each misconfiguration pattern
  for (const pattern of MISCONFIGURATION_PATTERNS) {
    for (let i = 0; i < lines.length; i++) {
      if (pattern.pattern.test(lines[i])) {
        const finding = {
          id: `${pattern.id}-${i}`,
          service: pattern.service,
          severity: pattern.severity,
          finding: pattern.finding,
          recommendation: pattern.recommendation,
          lineNumber: i + 1
        }
        
        // Avoid duplicate findings for same pattern
        if (!findings.some(f => f.id.startsWith(pattern.id))) {
          findings.push(finding)
          
          switch (pattern.severity) {
            case "critical": criticalCount++; break
            case "high": highCount++; break
            case "medium": mediumCount++; break
            case "low": lowCount++; break
          }
        }
      }
    }
  }
  
  // Check for ransomware indicators
  const ransomwareAlerts = RANSOMWARE_INDICATORS.map(indicator => ({
    type: indicator.type,
    description: indicator.description,
    detected: indicator.pattern.test(config)
  }))
  
  const ransomwareDetected = ransomwareAlerts.filter(a => a.detected).length
  if (ransomwareDetected > 0) {
    criticalCount += ransomwareDetected
  }
  
  // Calculate compliance status
  const totalChecks = MISCONFIGURATION_PATTERNS.length
  const passedChecks = totalChecks - findings.length
  const compliancePercentage = Math.round((passedChecks / totalChecks) * 100)
  
  const complianceStatus = {
    overall: compliancePercentage >= 80 ? "Compliant" : 
             compliancePercentage >= 60 ? "Partial" : "Non-Compliant",
    frameworks: [
      {
        name: "CIS Benchmarks",
        status: criticalCount === 0 && highCount <= 2 ? "Pass" : "Fail",
        passedChecks: Math.max(0, 10 - criticalCount - highCount),
        totalChecks: 10
      },
      {
        name: "AWS Well-Architected",
        status: findings.length <= 3 ? "Pass" : "Fail",
        passedChecks: Math.max(0, 8 - Math.floor(findings.length / 2)),
        totalChecks: 8
      },
      {
        name: "SOC 2 Type II",
        status: criticalCount === 0 ? "Pass" : "Fail",
        passedChecks: Math.max(0, 12 - findings.length),
        totalChecks: 12
      },
      {
        name: "ISO 27001",
        status: compliancePercentage >= 70 ? "Pass" : "Fail",
        passedChecks: Math.round(15 * compliancePercentage / 100),
        totalChecks: 15
      }
    ]
  }
  
  return {
    timestamp: new Date().toISOString(),
    scanType: "Cloud Configuration Audit",
    totalFindings: findings.length,
    criticalCount,
    highCount,
    mediumCount,
    lowCount,
    findings,
    ransomwareAlerts,
    complianceStatus
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, config, file } = body
    
    if (action === "scan-config") {
      if (!config || typeof config !== "string") {
        return NextResponse.json(
          { error: "Configuration content is required" },
          { status: 400 }
        )
      }
      
      const result = scanConfiguration(config)
      return NextResponse.json(result)
    }
    
    if (action === "scan-file") {
      if (!file) {
        return NextResponse.json(
          { error: "File content is required" },
          { status: 400 }
        )
      }
      
      const result = scanConfiguration(file.content || "")
      return NextResponse.json({
        ...result,
        fileName: file.name || "unknown",
        fileSize: file.size || 0
      })
    }
    
    // Default: return a sample security posture
    return NextResponse.json({
      timestamp: new Date().toISOString(),
      securityPosture: {
        score: 72,
        trend: "improving",
        lastAssessment: new Date(Date.now() - 86400000).toISOString()
      },
      activeThreats: 3,
      resourcesCovered: 156,
      recommendations: [
        "Enable encryption for 12 S3 buckets",
        "Review 5 overly permissive IAM roles",
        "Configure CloudTrail for all regions"
      ]
    })
  } catch (error) {
    console.error("Cloud security scan error:", error)
    return NextResponse.json(
      { error: "Scan failed" },
      { status: 500 }
    )
  }
}
