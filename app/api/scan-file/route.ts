import { NextRequest, NextResponse } from "next/server"

// Suspicious file extensions that could indicate malware
const SUSPICIOUS_EXTENSIONS = [
  ".exe", ".dll", ".bat", ".cmd", ".ps1", ".vbs", ".js", ".jar",
  ".scr", ".pif", ".com", ".msi", ".apk", ".deb", ".rpm"
]

// Known malware signatures (simplified hash patterns)
const KNOWN_MALWARE_HASHES = [
  "44d88612fea8a8f36de82e1278abb02f", // EICAR test file
  "275a021bbfb6489e54d471899f7db9d1", // Example malware hash
  "3395856ce81f2b7382dee72602f798b6"  // Example trojan hash
]

// Suspicious file name patterns
const SUSPICIOUS_PATTERNS = [
  /crack/i, /keygen/i, /patch/i, /hack/i, /cheat/i,
  /trojan/i, /malware/i, /virus/i, /worm/i,
  /\.exe\.jpg$/i, /\.exe\.png$/i, /\.scr\.doc$/i
]

interface ScanResult {
  fileName: string
  fileSize: number
  fileType: string
  riskLevel: "safe" | "low" | "medium" | "high" | "critical"
  riskScore: number
  threats: string[]
  recommendations: string[]
  scanTime: string
  hashMd5: string
  hashSha256: string
}

// Simple hash generation (for demo purposes)
function generateHash(data: string, type: "md5" | "sha256"): string {
  let hash = 0
  for (let i = 0; i < data.length; i++) {
    const char = data.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash
  }
  const hexHash = Math.abs(hash).toString(16).padStart(32, "0")
  return type === "sha256" ? hexHash + hexHash : hexHash
}

// Analyze file for threats
function analyzeFile(fileName: string, fileSize: number, fileContent: string): ScanResult {
  const threats: string[] = []
  let riskScore = 0
  const recommendations: string[] = []
  
  const extension = "." + fileName.split(".").pop()?.toLowerCase()
  const fileType = getFileType(extension)
  
  // Check file extension
  if (SUSPICIOUS_EXTENSIONS.includes(extension)) {
    threats.push(`Potentially dangerous file type: ${extension}`)
    riskScore += 30
    recommendations.push("Executable files can contain malware. Verify the source before running.")
  }
  
  // Check file name patterns
  for (const pattern of SUSPICIOUS_PATTERNS) {
    if (pattern.test(fileName)) {
      threats.push("Suspicious filename pattern detected")
      riskScore += 25
      recommendations.push("File name suggests potentially malicious content.")
      break
    }
  }
  
  // Check for double extensions (common malware trick)
  const parts = fileName.split(".")
  if (parts.length > 2) {
    const secondLast = parts[parts.length - 2].toLowerCase()
    if (["exe", "scr", "bat", "cmd", "ps1"].includes(secondLast)) {
      threats.push("Double extension detected - possible file spoofing")
      riskScore += 40
      recommendations.push("This file may be disguised as a different file type.")
    }
  }
  
  // Check file size anomalies
  if (fileSize === 0) {
    threats.push("Empty file detected")
    riskScore += 10
  } else if (fileSize > 100 * 1024 * 1024) {
    threats.push("Unusually large file size")
    riskScore += 15
    recommendations.push("Large files may contain hidden payloads.")
  }
  
  // Generate hashes
  const hashMd5 = generateHash(fileContent + fileName, "md5")
  const hashSha256 = generateHash(fileContent + fileName + Date.now(), "sha256")
  
  // Check against known malware hashes
  if (KNOWN_MALWARE_HASHES.includes(hashMd5)) {
    threats.push("Known malware signature detected!")
    riskScore += 100
    recommendations.push("CRITICAL: This file matches a known malware signature. Delete immediately.")
  }
  
  // Analyze content patterns (simplified)
  const suspiciousContentPatterns = [
    { pattern: /powershell/i, threat: "PowerShell commands detected", score: 20 },
    { pattern: /cmd\.exe/i, threat: "Command prompt execution detected", score: 20 },
    { pattern: /base64/i, threat: "Base64 encoding detected (possible obfuscation)", score: 15 },
    { pattern: /eval\(/i, threat: "Dynamic code execution detected", score: 25 },
    { pattern: /wget|curl/i, threat: "Network download commands detected", score: 20 },
    { pattern: /rm -rf|del \/f/i, threat: "Destructive commands detected", score: 35 },
    { pattern: /password|passwd|credential/i, threat: "Password-related strings detected", score: 10 }
  ]
  
  for (const { pattern, threat, score } of suspiciousContentPatterns) {
    if (pattern.test(fileContent)) {
      threats.push(threat)
      riskScore += score
    }
  }
  
  // Determine risk level
  let riskLevel: ScanResult["riskLevel"]
  if (riskScore === 0) {
    riskLevel = "safe"
  } else if (riskScore < 20) {
    riskLevel = "low"
  } else if (riskScore < 50) {
    riskLevel = "medium"
  } else if (riskScore < 80) {
    riskLevel = "high"
  } else {
    riskLevel = "critical"
  }
  
  // Add general recommendations
  if (threats.length === 0) {
    recommendations.push("No immediate threats detected. File appears to be safe.")
  }
  if (riskLevel !== "safe" && riskLevel !== "low") {
    recommendations.push("Consider scanning with additional antivirus software.")
    recommendations.push("Do not open this file unless you trust the source.")
  }
  
  return {
    fileName,
    fileSize,
    fileType,
    riskLevel,
    riskScore: Math.min(riskScore, 100),
    threats,
    recommendations,
    scanTime: new Date().toISOString(),
    hashMd5,
    hashSha256
  }
}

function getFileType(extension: string): string {
  const types: Record<string, string> = {
    ".exe": "Windows Executable",
    ".dll": "Dynamic Link Library",
    ".pdf": "PDF Document",
    ".doc": "Word Document",
    ".docx": "Word Document",
    ".xls": "Excel Spreadsheet",
    ".xlsx": "Excel Spreadsheet",
    ".zip": "Compressed Archive",
    ".rar": "RAR Archive",
    ".7z": "7-Zip Archive",
    ".js": "JavaScript File",
    ".py": "Python Script",
    ".bat": "Batch Script",
    ".ps1": "PowerShell Script",
    ".apk": "Android Package",
    ".jpg": "JPEG Image",
    ".png": "PNG Image",
    ".gif": "GIF Image",
    ".mp3": "MP3 Audio",
    ".mp4": "MP4 Video"
  }
  return types[extension] || "Unknown File Type"
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File | null
    
    if (!file) {
      return NextResponse.json(
        { error: "No file provided" },
        { status: 400 }
      )
    }
    
    const fileContent = await file.text()
    const result = analyzeFile(file.name, file.size, fileContent)
    
    return NextResponse.json(result)
  } catch (error) {
    console.error("Scan error:", error)
    return NextResponse.json(
      { error: "Failed to scan file" },
      { status: 500 }
    )
  }
}
