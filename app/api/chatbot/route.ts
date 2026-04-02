import { NextRequest, NextResponse } from "next/server"

// Knowledge base for cyber law chatbot
const CYBER_LAW_KB = {
  "it act": {
    keywords: ["it act", "information technology act", "2000", "2008", "india"],
    response: `The Information Technology Act, 2000 (amended in 2008) is India's primary legislation dealing with cybercrime and electronic commerce.

Key Sections:
• Section 43 - Penalty for damage to computer systems (up to ₹1 crore compensation)
• Section 66 - Computer-related offenses (up to 3 years imprisonment)
• Section 66A - Repealed (was about offensive messages)
• Section 66B - Punishment for receiving stolen computer resources
• Section 66C - Identity theft (up to 3 years imprisonment)
• Section 66D - Cheating by personation (up to 3 years imprisonment)
• Section 66E - Privacy violation (up to 3 years imprisonment)
• Section 66F - Cyber terrorism (life imprisonment)
• Section 67 - Publishing obscene material (up to 5 years)
• Section 72 - Breach of confidentiality and privacy

For more details, consult with a legal professional.`
  },
  
  "phishing": {
    keywords: ["phishing", "fake website", "credential theft", "email scam"],
    response: `Phishing attacks are covered under multiple sections of the IT Act:

Legal Framework:
• Section 66C - Identity theft through phishing
• Section 66D - Cheating by personation using fake websites
• Section 43 - Unauthorized access to computer systems

How to Report:
1. File a complaint at cybercrime.gov.in
2. Report to National Cyber Crime Reporting Portal
3. File FIR at local police station with cyber cell
4. Report to CERT-In (cert-in.org.in)

Prevention Tips:
• Verify URLs before entering credentials
• Look for HTTPS and padlock icon
• Don't click links in suspicious emails
• Enable two-factor authentication`
  },
  
  "data breach": {
    keywords: ["data breach", "data leak", "privacy", "personal data"],
    response: `Data breaches in India are governed by:

Legal Framework:
• IT Act Section 43A - Compensation for failure to protect data
• Section 72A - Punishment for disclosure of information in breach of lawful contract
• Upcoming: Digital Personal Data Protection Act, 2023

Penalties:
• Up to ₹5 crore penalty under DPDP Act
• Compensation claims under IT Act Section 43A
• Criminal liability under Section 72A

If You're a Victim:
1. Document the breach evidence
2. Change all passwords immediately
3. Monitor financial accounts
4. File complaint at cybercrime.gov.in
5. Notify affected services
6. Consider freezing credit`
  },
  
  "cyberbullying": {
    keywords: ["cyberbullying", "harassment", "trolling", "online abuse", "stalking"],
    response: `Cyberbullying and online harassment are serious offenses:

Legal Provisions:
• IT Act Section 66A - Repealed but...
• Section 67 - Publishing obscene material
• IPC Section 354D - Stalking
• IPC Section 499/500 - Defamation
• IPC Section 506 - Criminal intimidation
• IPC Section 509 - Word, gesture or act to insult modesty

How to Report:
1. Take screenshots of harassment
2. Report to platform (report buttons)
3. File complaint at cybercrime.gov.in
4. Contact local cyber cell
5. For women: NCW helpline 7827-170-170

Support Resources:
• iCall: 9152987821
• Cyber Peace Foundation`
  },
  
  "ransomware": {
    keywords: ["ransomware", "ransom", "encrypt", "bitcoin", "decrypt"],
    response: `Ransomware attacks are serious cybercrimes:

Legal Provisions:
• IT Act Section 43 - Damage to computer system
• IT Act Section 66 - Computer-related offenses
• IT Act Section 66F - If affecting critical infrastructure (cyber terrorism)
• IPC Section 384 - Extortion

Immediate Steps if Attacked:
1. Disconnect from network immediately
2. Do NOT pay the ransom
3. Document everything (screenshots, ransom notes)
4. Report to CERT-In: cert-in.org.in
5. File FIR with cyber cell
6. Report at cybercrime.gov.in

Prevention:
• Regular backups (3-2-1 rule)
• Keep systems updated
• Email security awareness
• Network segmentation`
  },
  
  "hacking": {
    keywords: ["hacking", "unauthorized access", "break in", "hack"],
    response: `Unauthorized access (hacking) is a criminal offense:

Legal Framework:
• IT Act Section 43 - Penalty and compensation (up to ₹1 crore)
• IT Act Section 66 - Hacking with intent to cause damage (3 years imprisonment + fine)
• IT Act Section 66F - Cyber terrorism (life imprisonment)

What Constitutes Hacking:
• Unauthorized access to computer systems
• Downloading or copying data without permission
• Introducing viruses or malware
• Denial of service attacks
• Network intrusion

Reporting:
1. cybercrime.gov.in
2. Local cyber cell
3. CERT-In for organizational attacks
4. Preserve all evidence (logs, screenshots)`
  },
  
  "social media": {
    keywords: ["social media", "facebook", "twitter", "instagram", "fake profile"],
    response: `Social media related cybercrimes:

Fake Profiles (Section 66D):
• Creating fake profiles is cheating by personation
• Punishment: Up to 3 years + fine

Defamation (IPC 499/500):
• False statements damaging reputation
• Civil and criminal remedies available

Impersonation (Section 66C):
• Using someone else's identity online
• Punishment: Up to 3 years + ₹1 lakh fine

How to Report:
1. Report within platform first
2. File complaint at cybercrime.gov.in
3. Screenshot all evidence
4. For impersonation: Include identity proof

Tips:
• Enable privacy settings
• Two-factor authentication
• Regular security audits`
  },
  
  "report": {
    keywords: ["report", "complaint", "file", "fir", "police"],
    response: `How to Report Cybercrime in India:

Online Reporting:
1. National Cyber Crime Portal: cybercrime.gov.in
2. Select complaint type (women/children or other)
3. Create account and file complaint
4. Track status with acknowledgment number

Offline Reporting:
1. Visit local police station
2. Go to cyber cell directly
3. File written complaint with evidence

Important Contacts:
• Helpline: 1930 (Cyber Crime)
• Women Helpline: 181
• CERT-In: incident@cert-in.org.in
• NCW: 7827-170-170

Evidence to Collect:
• Screenshots with timestamps
• Email headers
• URLs and IP addresses
• Transaction records
• Chat logs`
  },
  
  "cryptocurrency": {
    keywords: ["crypto", "bitcoin", "cryptocurrency", "blockchain"],
    response: `Cryptocurrency Regulations in India:

Current Status:
• Not illegal but regulated
• 30% tax on crypto gains
• 1% TDS on transactions
• No recognition as legal tender

Crypto-related Crimes:
• Investment scams - Section 420 IPC (Cheating)
• Exchange hacks - IT Act Section 43, 66
• Ransomware payments - Section 384 IPC
• Money laundering - PMLA

Safety Tips:
• Use reputable exchanges
• Enable 2FA
• Store in cold wallets
• Verify before investing
• Be wary of "guaranteed returns"

Report Crypto Scams:
• cybercrime.gov.in
• Economic Offenses Wing`
  }
}

function findBestMatch(query: string): string {
  const queryLower = query.toLowerCase()
  let bestMatch = null
  let maxScore = 0
  
  for (const [key, data] of Object.entries(CYBER_LAW_KB)) {
    let score = 0
    for (const keyword of data.keywords) {
      if (queryLower.includes(keyword)) {
        score += keyword.length // Longer matches score higher
      }
    }
    if (score > maxScore) {
      maxScore = score
      bestMatch = data.response
    }
  }
  
  return bestMatch || `I can help you with cyber law questions. Here are topics I can assist with:

• IT Act 2000/2008 - India's cybercrime legislation
• Phishing - Reporting and legal remedies
• Data Breach - Privacy laws and compensation
• Cyberbullying - Harassment and stalking laws
• Ransomware - Response and reporting
• Hacking - Unauthorized access laws
• Social Media - Fake profiles, defamation
• How to Report - Filing cyber complaints
• Cryptocurrency - Regulations and scams

Please ask about any of these topics or describe your situation.`
}

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json()
    
    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      )
    }
    
    const response = findBestMatch(message)
    
    return NextResponse.json({
      response,
      timestamp: new Date().toISOString(),
      disclaimer: "This information is for educational purposes only. For specific legal advice, please consult a qualified legal professional."
    })
  } catch (error) {
    console.error("Chatbot error:", error)
    return NextResponse.json(
      { error: "Failed to process message" },
      { status: 500 }
    )
  }
}
