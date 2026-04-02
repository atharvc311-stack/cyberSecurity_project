import { NextRequest, NextResponse } from "next/server"

// Simple XOR-based encryption for demonstration
// In production, use proper crypto libraries like Web Crypto API
function encryptData(data: string, key: string): string {
  const keyBytes = new TextEncoder().encode(key)
  const dataBytes = new TextEncoder().encode(data)
  const encrypted = new Uint8Array(dataBytes.length)
  
  for (let i = 0; i < dataBytes.length; i++) {
    encrypted[i] = dataBytes[i] ^ keyBytes[i % keyBytes.length]
  }
  
  // Convert to base64 for safe transmission
  return btoa(String.fromCharCode(...encrypted))
}

function decryptData(encryptedBase64: string, key: string): string {
  const keyBytes = new TextEncoder().encode(key)
  const encryptedBytes = new Uint8Array(
    atob(encryptedBase64).split("").map(c => c.charCodeAt(0))
  )
  const decrypted = new Uint8Array(encryptedBytes.length)
  
  for (let i = 0; i < encryptedBytes.length; i++) {
    decrypted[i] = encryptedBytes[i] ^ keyBytes[i % keyBytes.length]
  }
  
  return new TextDecoder().decode(decrypted)
}

// Generate a random encryption key
function generateKey(length: number = 32): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*"
  let key = ""
  for (let i = 0; i < length; i++) {
    key += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return key
}

// Password strength checker
function checkPasswordStrength(password: string): {
  score: number
  level: "weak" | "fair" | "good" | "strong" | "excellent"
  feedback: string[]
} {
  let score = 0
  const feedback: string[] = []
  
  // Length checks
  if (password.length >= 8) score += 20
  if (password.length >= 12) score += 10
  if (password.length >= 16) score += 10
  if (password.length < 8) feedback.push("Use at least 8 characters")
  
  // Character variety
  if (/[a-z]/.test(password)) score += 10
  else feedback.push("Add lowercase letters")
  
  if (/[A-Z]/.test(password)) score += 15
  else feedback.push("Add uppercase letters")
  
  if (/[0-9]/.test(password)) score += 15
  else feedback.push("Add numbers")
  
  if (/[^a-zA-Z0-9]/.test(password)) score += 20
  else feedback.push("Add special characters (!@#$%^&*)")
  
  // Pattern checks
  if (/(.)\1{2,}/.test(password)) {
    score -= 10
    feedback.push("Avoid repeated characters")
  }
  
  if (/^[a-zA-Z]+$/.test(password)) {
    score -= 10
    feedback.push("Don't use only letters")
  }
  
  if (/^[0-9]+$/.test(password)) {
    score -= 15
    feedback.push("Don't use only numbers")
  }
  
  // Common patterns
  const commonPatterns = [
    "password", "123456", "qwerty", "abc123", "letmein",
    "admin", "welcome", "monkey", "dragon", "master"
  ]
  
  if (commonPatterns.some(p => password.toLowerCase().includes(p))) {
    score -= 30
    feedback.push("Avoid common password patterns")
  }
  
  // Keyboard patterns
  const keyboardPatterns = ["qwerty", "asdfgh", "zxcvbn", "12345", "!@#$%"]
  if (keyboardPatterns.some(p => password.toLowerCase().includes(p))) {
    score -= 15
    feedback.push("Avoid keyboard patterns")
  }
  
  // Normalize score
  score = Math.max(0, Math.min(100, score))
  
  // Determine level
  let level: "weak" | "fair" | "good" | "strong" | "excellent"
  if (score < 30) level = "weak"
  else if (score < 50) level = "fair"
  else if (score < 70) level = "good"
  else if (score < 90) level = "strong"
  else level = "excellent"
  
  if (feedback.length === 0) {
    feedback.push("Great password!")
  }
  
  return { score, level, feedback }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, data, key, password } = body
    
    switch (action) {
      case "encrypt": {
        if (!data) {
          return NextResponse.json({ error: "Data is required" }, { status: 400 })
        }
        const encryptionKey = key || generateKey()
        const encrypted = encryptData(data, encryptionKey)
        return NextResponse.json({
          encrypted,
          key: encryptionKey,
          algorithm: "XOR-Base64",
          timestamp: new Date().toISOString()
        })
      }
      
      case "decrypt": {
        if (!data || !key) {
          return NextResponse.json(
            { error: "Encrypted data and key are required" },
            { status: 400 }
          )
        }
        try {
          const decrypted = decryptData(data, key)
          return NextResponse.json({
            decrypted,
            timestamp: new Date().toISOString()
          })
        } catch {
          return NextResponse.json(
            { error: "Decryption failed - invalid key or data" },
            { status: 400 }
          )
        }
      }
      
      case "generate-key": {
        const length = body.length || 32
        const newKey = generateKey(length)
        return NextResponse.json({
          key: newKey,
          length: newKey.length,
          timestamp: new Date().toISOString()
        })
      }
      
      case "check-password": {
        if (!password) {
          return NextResponse.json(
            { error: "Password is required" },
            { status: 400 }
          )
        }
        const strength = checkPasswordStrength(password)
        return NextResponse.json({
          ...strength,
          timestamp: new Date().toISOString()
        })
      }
      
      default:
        return NextResponse.json(
          { error: "Invalid action. Use: encrypt, decrypt, generate-key, or check-password" },
          { status: 400 }
        )
    }
  } catch (error) {
    console.error("Encryption error:", error)
    return NextResponse.json(
      { error: "Operation failed" },
      { status: 500 }
    )
  }
}
