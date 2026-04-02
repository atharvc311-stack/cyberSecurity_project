import { NextRequest, NextResponse } from "next/server"

// Simple in-memory user store for demo (in production, use MongoDB)
const users = new Map<string, { id: string; email: string; passwordHash: string; createdAt: string }>()

// Simple hash function for demo (in production, use bcrypt)
function simpleHash(password: string): string {
  let hash = 0
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash
  }
  return Math.abs(hash).toString(16).padStart(16, "0")
}

// Generate session token
function generateToken(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
  let token = ""
  for (let i = 0; i < 64; i++) {
    token += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return token
}

// Validate email format
function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, email, password } = body
    
    if (action === "register") {
      // Validate input
      if (!email || !password) {
        return NextResponse.json(
          { error: "Email and password are required" },
          { status: 400 }
        )
      }
      
      if (!isValidEmail(email)) {
        return NextResponse.json(
          { error: "Invalid email format" },
          { status: 400 }
        )
      }
      
      if (password.length < 8) {
        return NextResponse.json(
          { error: "Password must be at least 8 characters" },
          { status: 400 }
        )
      }
      
      // Check if user exists
      if (users.has(email.toLowerCase())) {
        return NextResponse.json(
          { error: "Email already registered" },
          { status: 409 }
        )
      }
      
      // Create user
      const userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      const passwordHash = simpleHash(password)
      
      users.set(email.toLowerCase(), {
        id: userId,
        email: email.toLowerCase(),
        passwordHash,
        createdAt: new Date().toISOString()
      })
      
      // Generate session token
      const token = generateToken()
      
      return NextResponse.json({
        success: true,
        message: "Registration successful",
        user: {
          id: userId,
          email: email.toLowerCase()
        },
        token,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
      })
    }
    
    if (action === "login") {
      // Validate input
      if (!email || !password) {
        return NextResponse.json(
          { error: "Email and password are required" },
          { status: 400 }
        )
      }
      
      // Find user
      const user = users.get(email.toLowerCase())
      
      if (!user) {
        return NextResponse.json(
          { error: "Invalid email or password" },
          { status: 401 }
        )
      }
      
      // Verify password
      const passwordHash = simpleHash(password)
      if (user.passwordHash !== passwordHash) {
        return NextResponse.json(
          { error: "Invalid email or password" },
          { status: 401 }
        )
      }
      
      // Generate session token
      const token = generateToken()
      
      return NextResponse.json({
        success: true,
        message: "Login successful",
        user: {
          id: user.id,
          email: user.email
        },
        token,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
      })
    }
    
    if (action === "logout") {
      return NextResponse.json({
        success: true,
        message: "Logged out successfully"
      })
    }
    
    return NextResponse.json(
      { error: "Invalid action. Use: register, login, or logout" },
      { status: 400 }
    )
  } catch (error) {
    console.error("Auth error:", error)
    return NextResponse.json(
      { error: "Authentication failed" },
      { status: 500 }
    )
  }
}
