import { NextRequest, NextResponse } from "next/server"

// Known phishing domains and patterns
const PHISHING_INDICATORS = {
  suspiciousTLDs: [".tk", ".ml", ".ga", ".cf", ".gq", ".xyz", ".top", ".click", ".link", ".work"],
  phishingKeywords: [
    "login", "signin", "verify", "secure", "account", "update", "confirm",
    "banking", "paypal", "amazon", "microsoft", "apple", "google", "facebook",
    "netflix", "instagram", "whatsapp", "telegram"
  ],
  brandSpoofing: [
    { brand: "paypal", patterns: ["paypa1", "paypai", "paypaI", "paipal", "pay-pal"] },
    { brand: "amazon", patterns: ["amaz0n", "amazom", "arnazon", "arnazon"] },
    { brand: "microsoft", patterns: ["micr0soft", "mircosoft", "rnicrosoft"] },
    { brand: "google", patterns: ["g00gle", "googIe", "gooogle", "goog1e"] },
    { brand: "facebook", patterns: ["faceb00k", "facebok", "faecbook"] },
    { brand: "apple", patterns: ["app1e", "appie", "aple"] },
    { brand: "netflix", patterns: ["netf1ix", "netfilx", "netfIix"] },
    { brand: "instagram", patterns: ["1nstagram", "instagran", "lnstagram"] }
  ],
  suspiciousPatterns: [
    /\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/, // IP address in URL
    /@/, // @ symbol in URL (credential phishing)
    /[a-z0-9]{20,}\./, // Very long subdomain
    /-{2,}/, // Multiple consecutive hyphens
    /\.(com|org|net)\.[a-z]{2,}$/, // TLD followed by another TLD
  ],
  knownMaliciousDomains: [
    "evil-site.com", "malware-download.net", "phishing-test.org",
    "fake-bank.com", "scam-lottery.net"
  ]
}

interface URLAnalysis {
  url: string
  domain: string
  protocol: string
  riskLevel: "safe" | "low" | "medium" | "high" | "critical"
  riskScore: number
  threats: Array<{
    type: string
    description: string
    severity: "low" | "medium" | "high" | "critical"
  }>
  recommendations: string[]
  scanTime: string
  sslStatus: "secure" | "insecure" | "unknown"
  redirects: boolean
  ageIndicator: string
}

function analyzeURL(urlString: string): URLAnalysis {
  const threats: URLAnalysis["threats"] = []
  let riskScore = 0
  const recommendations: string[] = []
  
  // Parse URL
  let parsedURL: URL
  try {
    // Add protocol if missing
    if (!urlString.startsWith("http://") && !urlString.startsWith("https://")) {
      urlString = "https://" + urlString
    }
    parsedURL = new URL(urlString)
  } catch {
    return {
      url: urlString,
      domain: "invalid",
      protocol: "unknown",
      riskLevel: "critical",
      riskScore: 100,
      threats: [{
        type: "Invalid URL",
        description: "The provided URL is malformed and cannot be analyzed",
        severity: "critical"
      }],
      recommendations: ["Do not visit this URL"],
      scanTime: new Date().toISOString(),
      sslStatus: "unknown",
      redirects: false,
      ageIndicator: "unknown"
    }
  }
  
  const domain = parsedURL.hostname.toLowerCase()
  const protocol = parsedURL.protocol
  const fullPath = parsedURL.pathname + parsedURL.search
  
  // Check SSL
  const sslStatus = protocol === "https:" ? "secure" : "insecure"
  if (protocol !== "https:") {
    threats.push({
      type: "Insecure Connection",
      description: "Website does not use HTTPS encryption",
      severity: "medium"
    })
    riskScore += 20
    recommendations.push("This site does not use encryption. Avoid entering sensitive data.")
  }
  
  // Check suspicious TLDs
  for (const tld of PHISHING_INDICATORS.suspiciousTLDs) {
    if (domain.endsWith(tld)) {
      threats.push({
        type: "Suspicious TLD",
        description: `Domain uses ${tld} which is commonly associated with phishing`,
        severity: "medium"
      })
      riskScore += 25
      break
    }
  }
  
  // Check for brand spoofing
  for (const { brand, patterns } of PHISHING_INDICATORS.brandSpoofing) {
    for (const pattern of patterns) {
      if (domain.includes(pattern)) {
        threats.push({
          type: "Brand Spoofing",
          description: `Possible impersonation of ${brand} detected`,
          severity: "high"
        })
        riskScore += 40
        recommendations.push(`This URL may be impersonating ${brand}. Verify the official website.`)
        break
      }
    }
    // Also check if it has the brand name but isn't the official domain
    if (domain.includes(brand) && !isOfficialDomain(domain, brand)) {
      threats.push({
        type: "Suspicious Brand Usage",
        description: `Contains "${brand}" but is not the official domain`,
        severity: "medium"
      })
      riskScore += 20
    }
  }
  
  // Check phishing keywords in path
  const urlLower = urlString.toLowerCase()
  let keywordCount = 0
  for (const keyword of PHISHING_INDICATORS.phishingKeywords) {
    if (urlLower.includes(keyword)) {
      keywordCount++
    }
  }
  if (keywordCount >= 3) {
    threats.push({
      type: "Phishing Keywords",
      description: "Multiple suspicious keywords detected in URL",
      severity: "high"
    })
    riskScore += 30
  } else if (keywordCount >= 1) {
    threats.push({
      type: "Suspicious Keywords",
      description: "URL contains keywords commonly used in phishing",
      severity: "low"
    })
    riskScore += 10
  }
  
  // Check suspicious patterns
  for (const pattern of PHISHING_INDICATORS.suspiciousPatterns) {
    if (pattern.test(urlString)) {
      if (pattern.source.includes("\\d")) {
        threats.push({
          type: "IP Address URL",
          description: "URL uses IP address instead of domain name",
          severity: "high"
        })
        riskScore += 35
      } else if (pattern.source.includes("@")) {
        threats.push({
          type: "Credential Phishing Pattern",
          description: "URL contains @ symbol which can be used for phishing",
          severity: "critical"
        })
        riskScore += 50
      } else {
        threats.push({
          type: "Suspicious URL Pattern",
          description: "URL structure matches known phishing patterns",
          severity: "medium"
        })
        riskScore += 20
      }
      break
    }
  }
  
  // Check known malicious domains
  for (const malDomain of PHISHING_INDICATORS.knownMaliciousDomains) {
    if (domain.includes(malDomain)) {
      threats.push({
        type: "Known Malicious Domain",
        description: "This domain is flagged as malicious in our database",
        severity: "critical"
      })
      riskScore += 100
      break
    }
  }
  
  // Check for excessive subdomains
  const subdomainCount = domain.split(".").length - 2
  if (subdomainCount > 3) {
    threats.push({
      type: "Excessive Subdomains",
      description: "URL has unusually many subdomains",
      severity: "medium"
    })
    riskScore += 15
  }
  
  // Check URL length
  if (urlString.length > 200) {
    threats.push({
      type: "Long URL",
      description: "Unusually long URL which may hide malicious content",
      severity: "low"
    })
    riskScore += 10
  }
  
  // Check for URL encoding (possible obfuscation)
  if (urlString.includes("%") && (urlString.match(/%/g) || []).length > 5) {
    threats.push({
      type: "URL Encoding",
      description: "Heavy URL encoding may indicate obfuscation",
      severity: "medium"
    })
    riskScore += 20
  }
  
  // Determine risk level
  let riskLevel: URLAnalysis["riskLevel"]
  if (riskScore === 0) {
    riskLevel = "safe"
    recommendations.push("No immediate threats detected. URL appears to be safe.")
  } else if (riskScore < 20) {
    riskLevel = "low"
    recommendations.push("Minor concerns detected. Proceed with caution.")
  } else if (riskScore < 50) {
    riskLevel = "medium"
    recommendations.push("Multiple risk indicators found. Verify the legitimacy of this site.")
  } else if (riskScore < 80) {
    riskLevel = "high"
    recommendations.push("High risk detected. Avoid visiting this URL.")
  } else {
    riskLevel = "critical"
    recommendations.push("CRITICAL: Do not visit this URL. It is likely malicious.")
  }
  
  // Add general recommendations based on threats
  if (threats.some(t => t.type.includes("Brand"))) {
    recommendations.push("Always access banking and shopping sites by typing the URL directly.")
  }
  if (threats.some(t => t.severity === "critical")) {
    recommendations.push("Report this URL to your IT security team.")
  }
  
  return {
    url: urlString,
    domain,
    protocol,
    riskLevel,
    riskScore: Math.min(riskScore, 100),
    threats,
    recommendations,
    scanTime: new Date().toISOString(),
    sslStatus,
    redirects: fullPath.includes("redirect") || fullPath.includes("url="),
    ageIndicator: riskScore > 50 ? "Likely new/suspicious" : "Unknown"
  }
}

function isOfficialDomain(domain: string, brand: string): boolean {
  const officialDomains: Record<string, string[]> = {
    paypal: ["paypal.com", "paypal.me"],
    amazon: ["amazon.com", "amazon.co.uk", "amazon.in", "aws.amazon.com"],
    microsoft: ["microsoft.com", "live.com", "outlook.com", "office.com"],
    google: ["google.com", "gmail.com", "youtube.com", "googleapis.com"],
    facebook: ["facebook.com", "fb.com", "messenger.com"],
    apple: ["apple.com", "icloud.com"],
    netflix: ["netflix.com"],
    instagram: ["instagram.com"]
  }
  
  const official = officialDomains[brand] || []
  return official.some(d => domain === d || domain.endsWith("." + d))
}

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json()
    
    if (!url || typeof url !== "string") {
      return NextResponse.json(
        { error: "URL is required" },
        { status: 400 }
      )
    }
    
    const analysis = analyzeURL(url.trim())
    
    return NextResponse.json(analysis)
  } catch (error) {
    console.error("URL analysis error:", error)
    return NextResponse.json(
      { error: "Failed to analyze URL" },
      { status: 500 }
    )
  }
}
