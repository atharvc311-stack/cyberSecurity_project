"use client";

import { useState, useCallback } from "react";
import { DashboardHeader } from "@/components/dashboard-header";
import {
  Lock,
  Unlock,
  Upload,
  Download,
  Key,
  Shield,
  Eye,
  EyeOff,
  Copy,
  CheckCircle,
  RefreshCw,
  FileText,
  Hash,
  AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Password strength calculation
function calculatePasswordStrength(password: string): {
  score: number;
  label: string;
  color: string;
  feedback: string[];
} {
  let score = 0;
  const feedback: string[] = [];

  if (password.length === 0) {
    return { score: 0, label: "Enter password", color: "bg-muted", feedback: [] };
  }

  // Length checks
  if (password.length >= 8) score += 20;
  else feedback.push("Use at least 8 characters");

  if (password.length >= 12) score += 10;
  if (password.length >= 16) score += 10;

  // Character variety
  if (/[a-z]/.test(password)) score += 10;
  else feedback.push("Add lowercase letters");

  if (/[A-Z]/.test(password)) score += 15;
  else feedback.push("Add uppercase letters");

  if (/[0-9]/.test(password)) score += 15;
  else feedback.push("Add numbers");

  if (/[^a-zA-Z0-9]/.test(password)) score += 20;
  else feedback.push("Add special characters");

  // Patterns to avoid
  if (/(.)\1{2,}/.test(password)) {
    score -= 10;
    feedback.push("Avoid repeated characters");
  }

  if (/^[a-zA-Z]+$/.test(password)) {
    score -= 5;
    feedback.push("Mix letters with numbers");
  }

  // Common patterns
  const commonPatterns = ["123", "abc", "qwerty", "password", "admin"];
  if (commonPatterns.some((p) => password.toLowerCase().includes(p))) {
    score -= 20;
    feedback.push("Avoid common patterns");
  }

  score = Math.max(0, Math.min(100, score));

  let label: string;
  let color: string;

  if (score < 25) {
    label = "Very Weak";
    color = "bg-destructive";
  } else if (score < 50) {
    label = "Weak";
    color = "bg-orange-500";
  } else if (score < 75) {
    label = "Good";
    color = "bg-cyber-yellow";
  } else {
    label = "Strong";
    color = "bg-cyber-green";
  }

  return { score, label, color, feedback };
}

// Generate secure password
function generatePassword(length: number = 16): string {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?";
  let password = "";
  const randomValues = new Uint32Array(length);
  crypto.getRandomValues(randomValues);
  for (let i = 0; i < length; i++) {
    password += chars[randomValues[i] % chars.length];
  }
  return password;
}

// Simple text encryption (AES simulation for demo)
async function encryptText(text: string, key: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  const keyData = encoder.encode(key.padEnd(32, "0").slice(0, 32));
  
  const cryptoKey = await crypto.subtle.importKey(
    "raw",
    keyData,
    { name: "AES-GCM" },
    false,
    ["encrypt"]
  );
  
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const encrypted = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    cryptoKey,
    data
  );
  
  const combined = new Uint8Array(iv.length + encrypted.byteLength);
  combined.set(iv);
  combined.set(new Uint8Array(encrypted), iv.length);
  
  return btoa(String.fromCharCode(...combined));
}

async function decryptText(encryptedText: string, key: string): Promise<string> {
  try {
    const encoder = new TextEncoder();
    const keyData = encoder.encode(key.padEnd(32, "0").slice(0, 32));
    
    const combined = new Uint8Array(
      atob(encryptedText).split("").map((c) => c.charCodeAt(0))
    );
    
    const iv = combined.slice(0, 12);
    const data = combined.slice(12);
    
    const cryptoKey = await crypto.subtle.importKey(
      "raw",
      keyData,
      { name: "AES-GCM" },
      false,
      ["decrypt"]
    );
    
    const decrypted = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv },
      cryptoKey,
      data
    );
    
    return new TextDecoder().decode(decrypted);
  } catch {
    throw new Error("Decryption failed. Invalid key or corrupted data.");
  }
}

// Hash functions
async function hashText(text: string, algorithm: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  const hashBuffer = await crypto.subtle.digest(algorithm, data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

export default function CryptographyPage() {
  // Password checker state
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [generatedPassword, setGeneratedPassword] = useState("");
  const [passwordLength, setPasswordLength] = useState(16);

  // Encryption state
  const [encryptMode, setEncryptMode] = useState<"encrypt" | "decrypt">("encrypt");
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [encryptionKey, setEncryptionKey] = useState("");
  const [encryptionError, setEncryptionError] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  // File encryption state
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileKey, setFileKey] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  // Hash state
  const [hashInput, setHashInput] = useState("");
  const [hashResults, setHashResults] = useState<{ algorithm: string; hash: string }[]>([]);
  const [copiedHash, setCopiedHash] = useState<string | null>(null);

  const passwordStrength = calculatePasswordStrength(password);

  const handleGeneratePassword = () => {
    const newPassword = generatePassword(passwordLength);
    setGeneratedPassword(newPassword);
  };

  const handleEncryptDecrypt = async () => {
    if (!inputText || !encryptionKey) {
      setEncryptionError("Please enter both text and encryption key");
      return;
    }

    setIsProcessing(true);
    setEncryptionError("");

    try {
      if (encryptMode === "encrypt") {
        const encrypted = await encryptText(inputText, encryptionKey);
        setOutputText(encrypted);
      } else {
        const decrypted = await decryptText(inputText, encryptionKey);
        setOutputText(decrypted);
      }
    } catch (error) {
      setEncryptionError(error instanceof Error ? error.message : "Operation failed");
      setOutputText("");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleHashText = async () => {
    if (!hashInput) return;

    const algorithms = ["SHA-1", "SHA-256", "SHA-384", "SHA-512"];
    const results = await Promise.all(
      algorithms.map(async (alg) => ({
        algorithm: alg,
        hash: await hashText(hashInput, alg),
      }))
    );
    setHashResults(results);
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedHash(id);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      setSelectedFile(file);
    }
  }, []);

  return (
    <div className="min-h-screen">
      <DashboardHeader
        title="Cryptography Tools"
        subtitle="Encryption, hashing, and password security"
      />

      <div className="p-6 space-y-6">
        {/* Top Row - Password Tools */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Password Strength Checker */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Key className="w-5 h-5 text-background" />
              </div>
              <div>
                <h3 className="font-semibold">Password Strength Checker</h3>
                <p className="text-sm text-muted-foreground">Analyze password security</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password to check..."
                  className="w-full cyber-input rounded-xl px-4 py-3 pr-12"
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>

              {/* Strength Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Strength</span>
                  <span
                    className={cn(
                      "font-medium",
                      passwordStrength.score < 25 && "text-destructive",
                      passwordStrength.score >= 25 && passwordStrength.score < 50 && "text-orange-500",
                      passwordStrength.score >= 50 && passwordStrength.score < 75 && "text-cyber-yellow",
                      passwordStrength.score >= 75 && "text-cyber-green"
                    )}
                  >
                    {passwordStrength.label}
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                  <div
                    className={cn("h-full transition-all duration-300", passwordStrength.color)}
                    style={{ width: `${passwordStrength.score}%` }}
                  />
                </div>
              </div>

              {/* Feedback */}
              {passwordStrength.feedback.length > 0 && (
                <div className="space-y-2 p-4 rounded-xl bg-muted/30">
                  <p className="text-sm font-medium flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-cyber-yellow" />
                    Suggestions:
                  </p>
                  <ul className="space-y-1">
                    {passwordStrength.feedback.map((fb, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-muted-foreground" />
                        {fb}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Password Generator */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-secondary to-accent flex items-center justify-center">
                <RefreshCw className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold">Password Generator</h3>
                <p className="text-sm text-muted-foreground">Create secure passwords</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm text-muted-foreground">Length: {passwordLength}</label>
                </div>
                <input
                  type="range"
                  min="8"
                  max="32"
                  value={passwordLength}
                  onChange={(e) => setPasswordLength(Number(e.target.value))}
                  className="w-full accent-primary"
                />
              </div>

              <Button onClick={handleGeneratePassword} className="w-full cyber-button-primary">
                <RefreshCw className="w-4 h-4 mr-2" />
                Generate Password
              </Button>

              {generatedPassword && (
                <div className="p-4 rounded-xl bg-muted/30 space-y-3">
                  <div className="flex items-center justify-between">
                    <code className="text-sm font-mono text-primary break-all">
                      {generatedPassword}
                    </code>
                    <button
                      onClick={() => handleCopy(generatedPassword, "generated")}
                      className="p-2 hover:bg-primary/10 rounded-lg transition-colors"
                    >
                      {copiedHash === "generated" ? (
                        <CheckCircle className="w-4 h-4 text-cyber-green" />
                      ) : (
                        <Copy className="w-4 h-4 text-muted-foreground" />
                      )}
                    </button>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Strength: {calculatePasswordStrength(generatedPassword).label} (
                    {calculatePasswordStrength(generatedPassword).score}%)
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Text Encryption */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-cyan-400 flex items-center justify-center">
              <Lock className="w-5 h-5 text-background" />
            </div>
            <div>
              <h3 className="font-semibold">AES Text Encryption</h3>
              <p className="text-sm text-muted-foreground">Encrypt and decrypt text with AES-GCM</p>
            </div>
          </div>

          <div className="space-y-4">
            {/* Mode Toggle */}
            <div className="flex gap-2 p-1 rounded-xl bg-muted/30 w-fit">
              <button
                onClick={() => setEncryptMode("encrypt")}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                  encryptMode === "encrypt"
                    ? "bg-primary text-background"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Lock className="w-4 h-4 inline mr-2" />
                Encrypt
              </button>
              <button
                onClick={() => setEncryptMode("decrypt")}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                  encryptMode === "decrypt"
                    ? "bg-primary text-background"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Unlock className="w-4 h-4 inline mr-2" />
                Decrypt
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Input */}
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">
                  {encryptMode === "encrypt" ? "Plain Text" : "Encrypted Text"}
                </label>
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={
                    encryptMode === "encrypt"
                      ? "Enter text to encrypt..."
                      : "Paste encrypted text..."
                  }
                  className="w-full h-32 cyber-input rounded-xl px-4 py-3 resize-none font-mono text-sm"
                />
              </div>

              {/* Output */}
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">
                  {encryptMode === "encrypt" ? "Encrypted Output" : "Decrypted Output"}
                </label>
                <div className="relative">
                  <textarea
                    value={outputText}
                    readOnly
                    placeholder="Output will appear here..."
                    className="w-full h-32 cyber-input rounded-xl px-4 py-3 resize-none font-mono text-sm"
                  />
                  {outputText && (
                    <button
                      onClick={() => handleCopy(outputText, "output")}
                      className="absolute top-2 right-2 p-2 hover:bg-primary/10 rounded-lg transition-colors"
                    >
                      {copiedHash === "output" ? (
                        <CheckCircle className="w-4 h-4 text-cyber-green" />
                      ) : (
                        <Copy className="w-4 h-4 text-muted-foreground" />
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Encryption Key */}
            <div className="flex gap-4">
              <div className="flex-1">
                <input
                  type="password"
                  value={encryptionKey}
                  onChange={(e) => setEncryptionKey(e.target.value)}
                  placeholder="Encryption key..."
                  className="w-full cyber-input rounded-xl px-4 py-3"
                />
              </div>
              <Button
                onClick={handleEncryptDecrypt}
                disabled={isProcessing}
                className="cyber-button-primary px-8"
              >
                {isProcessing ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : encryptMode === "encrypt" ? (
                  <>
                    <Lock className="w-4 h-4 mr-2" />
                    Encrypt
                  </>
                ) : (
                  <>
                    <Unlock className="w-4 h-4 mr-2" />
                    Decrypt
                  </>
                )}
              </Button>
            </div>

            {encryptionError && (
              <p className="text-sm text-destructive flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                {encryptionError}
              </p>
            )}
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* File Encryption */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-pink-400 flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold">File Encryption</h3>
                <p className="text-sm text-muted-foreground">Secure file encryption</p>
              </div>
            </div>

            {/* Drop Zone */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={cn(
                "border-2 border-dashed rounded-xl p-8 text-center transition-colors",
                isDragging
                  ? "border-primary bg-primary/5"
                  : "border-primary/20 hover:border-primary/40"
              )}
            >
              {selectedFile ? (
                <div className="space-y-3">
                  <FileText className="w-12 h-12 mx-auto text-primary" />
                  <p className="font-medium">{selectedFile.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {(selectedFile.size / 1024).toFixed(2)} KB
                  </p>
                  <button
                    onClick={() => setSelectedFile(null)}
                    className="text-sm text-destructive hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <Upload className="w-12 h-12 mx-auto text-muted-foreground" />
                  <p className="text-muted-foreground">
                    Drag and drop a file here, or{" "}
                    <label className="text-primary cursor-pointer hover:underline">
                      browse
                      <input
                        type="file"
                        className="hidden"
                        onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                      />
                    </label>
                  </p>
                </div>
              )}
            </div>

            {selectedFile && (
              <div className="mt-4 space-y-3">
                <input
                  type="password"
                  value={fileKey}
                  onChange={(e) => setFileKey(e.target.value)}
                  placeholder="Encryption key..."
                  className="w-full cyber-input rounded-xl px-4 py-3"
                />
                <div className="flex gap-3">
                  <Button className="flex-1 cyber-button-primary">
                    <Lock className="w-4 h-4 mr-2" />
                    Encrypt File
                  </Button>
                  <Button variant="outline" className="flex-1 cyber-button border-primary/30">
                    <Download className="w-4 h-4 mr-2" />
                    Decrypt File
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Hash Generator */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyber-green to-emerald-400 flex items-center justify-center">
                <Hash className="w-5 h-5 text-background" />
              </div>
              <div>
                <h3 className="font-semibold">Hash Generator</h3>
                <p className="text-sm text-muted-foreground">SHA-1, SHA-256, SHA-384, SHA-512</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={hashInput}
                  onChange={(e) => setHashInput(e.target.value)}
                  placeholder="Enter text to hash..."
                  className="flex-1 cyber-input rounded-xl px-4 py-3"
                />
                <Button onClick={handleHashText} className="cyber-button-primary">
                  <Hash className="w-4 h-4 mr-2" />
                  Generate
                </Button>
              </div>

              {hashResults.length > 0 && (
                <div className="space-y-3">
                  {hashResults.map((result) => (
                    <div
                      key={result.algorithm}
                      className="p-3 rounded-xl bg-muted/30 space-y-1"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-primary">
                          {result.algorithm}
                        </span>
                        <button
                          onClick={() => handleCopy(result.hash, result.algorithm)}
                          className="p-1 hover:bg-primary/10 rounded transition-colors"
                        >
                          {copiedHash === result.algorithm ? (
                            <CheckCircle className="w-4 h-4 text-cyber-green" />
                          ) : (
                            <Copy className="w-4 h-4 text-muted-foreground" />
                          )}
                        </button>
                      </div>
                      <code className="text-xs font-mono text-muted-foreground break-all">
                        {result.hash}
                      </code>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
