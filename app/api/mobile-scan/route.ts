import { NextRequest, NextResponse } from "next/server"

// Dangerous Android permissions
const DANGEROUS_PERMISSIONS = [
  { name: "android.permission.READ_CONTACTS", category: "Contacts", risk: "high" },
  { name: "android.permission.WRITE_CONTACTS", category: "Contacts", risk: "high" },
  { name: "android.permission.READ_CALL_LOG", category: "Phone", risk: "high" },
  { name: "android.permission.READ_SMS", category: "SMS", risk: "critical" },
  { name: "android.permission.SEND_SMS", category: "SMS", risk: "critical" },
  { name: "android.permission.RECEIVE_SMS", category: "SMS", risk: "critical" },
  { name: "android.permission.CAMERA", category: "Camera", risk: "medium" },
  { name: "android.permission.RECORD_AUDIO", category: "Microphone", risk: "high" },
  { name: "android.permission.ACCESS_FINE_LOCATION", category: "Location", risk: "high" },
  { name: "android.permission.ACCESS_COARSE_LOCATION", category: "Location", risk: "medium" },
  { name: "android.permission.READ_EXTERNAL_STORAGE", category: "Storage", risk: "medium" },
  { name: "android.permission.WRITE_EXTERNAL_STORAGE", category: "Storage", risk: "medium" },
  { name: "android.permission.READ_PHONE_STATE", category: "Phone", risk: "medium" },
  { name: "android.permission.CALL_PHONE", category: "Phone", risk: "high" },
  { name: "android.permission.SYSTEM_ALERT_WINDOW", category: "System", risk: "critical" },
  { name: "android.permission.BIND_ACCESSIBILITY_SERVICE", category: "System", risk: "critical" },
  { name: "android.permission.BIND_DEVICE_ADMIN", category: "System", risk: "critical" },
  { name: "android.permission.REQUEST_INSTALL_PACKAGES", category: "System", risk: "critical" }
]

// Suspicious file extensions for mobile
const SUSPICIOUS_MOBILE_FILES = [
  { ext: ".apk", risk: "high", description: "Android application package" },
  { ext: ".dex", risk: "critical", description: "Dalvik executable" },
  { ext: ".jar", risk: "high", description: "Java archive" },
  { ext: ".sh", risk: "medium", description: "Shell script" },
  { ext: ".so", risk: "medium", description: "Shared library" },
  { ext: ".bin", risk: "medium", description: "Binary file" }
]

interface MobileScanResult {
  deviceId: string
  scanTime: string
  securityScore: number
  vulnerabilities: Array<{
    type: string
    severity: string
    description: string
    recommendation: string
  }>
  permissionAnalysis: {
    totalPermissions: number
    dangerousCount: number
    criticalCount: number
    permissions: Array<{
      name: string
      category: string
      risk: string
      granted: boolean
    }>
  }
  fileScans: Array<{
    fileName: string
    path: string
    status: string
    threats: string[]
  }>
  systemStatus: {
    osVersion: string
    securityPatch: string
    unknownSources: boolean
    developerMode: boolean
    rootStatus: boolean
    screenLock: boolean
    encryption: boolean
  }
}

function analyzePermissions(permissions: string[]): MobileScanResult["permissionAnalysis"] {
  const analyzed = permissions.map(perm => {
    const dangerous = DANGEROUS_PERMISSIONS.find(d => d.name === perm)
    return {
      name: perm,
      category: dangerous?.category || "Other",
      risk: dangerous?.risk || "low",
      granted: true
    }
  })
  
  return {
    totalPermissions: permissions.length,
    dangerousCount: analyzed.filter(p => p.risk === "high" || p.risk === "critical").length,
    criticalCount: analyzed.filter(p => p.risk === "critical").length,
    permissions: analyzed
  }
}

function analyzeFiles(files: Array<{ name: string; path: string; size: number }>): MobileScanResult["fileScans"] {
  return files.map(file => {
    const ext = "." + file.name.split(".").pop()?.toLowerCase()
    const suspicious = SUSPICIOUS_MOBILE_FILES.find(s => s.ext === ext)
    const threats: string[] = []
    let status = "safe"
    
    if (suspicious) {
      threats.push(`${suspicious.description} detected`)
      status = suspicious.risk === "critical" ? "malicious" : "suspicious"
    }
    
    // Check for suspicious file names
    if (file.name.match(/hack|crack|keygen|patch|root|exploit/i)) {
      threats.push("Suspicious filename pattern")
      status = "suspicious"
    }
    
    // Check for hidden files (common malware technique)
    if (file.name.startsWith(".")) {
      threats.push("Hidden file detected")
    }
    
    return {
      fileName: file.name,
      path: file.path,
      status,
      threats: threats.length > 0 ? threats : ["No threats detected"]
    }
  })
}

function checkSystemVulnerabilities(systemInfo: {
  osVersion?: string
  securityPatch?: string
  unknownSources?: boolean
  developerMode?: boolean
  rootStatus?: boolean
  screenLock?: boolean
  encryption?: boolean
}): MobileScanResult["vulnerabilities"] {
  const vulnerabilities: MobileScanResult["vulnerabilities"] = []
  
  // Check OS version
  const osVersion = systemInfo.osVersion || "Unknown"
  const majorVersion = parseInt(osVersion.split(".")[0]) || 0
  if (majorVersion < 11) {
    vulnerabilities.push({
      type: "Outdated OS",
      severity: majorVersion < 9 ? "critical" : "high",
      description: `Android ${osVersion} is outdated and missing security patches`,
      recommendation: "Update to the latest Android version if available"
    })
  }
  
  // Check security patch
  const patchDate = systemInfo.securityPatch ? new Date(systemInfo.securityPatch) : null
  const threeMonthsAgo = new Date()
  threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3)
  
  if (!patchDate || patchDate < threeMonthsAgo) {
    vulnerabilities.push({
      type: "Security Patch",
      severity: "high",
      description: "Security patches are more than 3 months old",
      recommendation: "Install the latest security updates from your device manufacturer"
    })
  }
  
  // Check unknown sources
  if (systemInfo.unknownSources) {
    vulnerabilities.push({
      type: "Unknown Sources",
      severity: "high",
      description: "Installation from unknown sources is enabled",
      recommendation: "Disable 'Install unknown apps' in Settings > Security"
    })
  }
  
  // Check developer mode
  if (systemInfo.developerMode) {
    vulnerabilities.push({
      type: "Developer Mode",
      severity: "medium",
      description: "Developer options are enabled",
      recommendation: "Disable developer options unless actively developing"
    })
  }
  
  // Check root status
  if (systemInfo.rootStatus) {
    vulnerabilities.push({
      type: "Rooted Device",
      severity: "critical",
      description: "Device appears to be rooted",
      recommendation: "Rooted devices are more vulnerable. Consider unrooting for security"
    })
  }
  
  // Check screen lock
  if (systemInfo.screenLock === false) {
    vulnerabilities.push({
      type: "No Screen Lock",
      severity: "high",
      description: "No screen lock is configured",
      recommendation: "Enable PIN, pattern, or biometric screen lock"
    })
  }
  
  // Check encryption
  if (systemInfo.encryption === false) {
    vulnerabilities.push({
      type: "Unencrypted Storage",
      severity: "high",
      description: "Device storage is not encrypted",
      recommendation: "Enable device encryption in Settings > Security"
    })
  }
  
  return vulnerabilities
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { 
      deviceId,
      permissions = [],
      files = [],
      systemInfo = {}
    } = body
    
    if (!deviceId) {
      return NextResponse.json(
        { error: "Device ID is required" },
        { status: 400 }
      )
    }
    
    // Analyze permissions
    const permissionAnalysis = analyzePermissions(permissions)
    
    // Analyze files
    const fileScans = analyzeFiles(files)
    
    // Check system vulnerabilities
    const vulnerabilities = checkSystemVulnerabilities(systemInfo)
    
    // Calculate security score
    let securityScore = 100
    
    // Deduct for vulnerabilities
    for (const vuln of vulnerabilities) {
      if (vuln.severity === "critical") securityScore -= 20
      else if (vuln.severity === "high") securityScore -= 10
      else if (vuln.severity === "medium") securityScore -= 5
    }
    
    // Deduct for dangerous permissions
    securityScore -= permissionAnalysis.criticalCount * 10
    securityScore -= permissionAnalysis.dangerousCount * 5
    
    // Deduct for suspicious files
    for (const scan of fileScans) {
      if (scan.status === "malicious") securityScore -= 15
      else if (scan.status === "suspicious") securityScore -= 5
    }
    
    securityScore = Math.max(0, Math.min(100, securityScore))
    
    const result: MobileScanResult = {
      deviceId,
      scanTime: new Date().toISOString(),
      securityScore,
      vulnerabilities,
      permissionAnalysis,
      fileScans,
      systemStatus: {
        osVersion: systemInfo.osVersion || "Unknown",
        securityPatch: systemInfo.securityPatch || "Unknown",
        unknownSources: systemInfo.unknownSources ?? false,
        developerMode: systemInfo.developerMode ?? false,
        rootStatus: systemInfo.rootStatus ?? false,
        screenLock: systemInfo.screenLock ?? true,
        encryption: systemInfo.encryption ?? true
      }
    }
    
    return NextResponse.json(result)
  } catch (error) {
    console.error("Mobile scan error:", error)
    return NextResponse.json(
      { error: "Scan failed" },
      { status: 500 }
    )
  }
}
