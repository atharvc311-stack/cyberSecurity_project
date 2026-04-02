"use client"

import { useState } from "react"
import { 
  Settings, 
  User, 
  Bell, 
  Shield, 
  Key, 
  Monitor,
  Moon,
  Sun,
  Globe,
  Mail,
  Smartphone,
  Save,
  CheckCircle2
} from "lucide-react"

export default function SettingsPage() {
  const [saved, setSaved] = useState(false)
  const [settings, setSettings] = useState({
    // Profile
    displayName: "Security Analyst",
    email: "analyst@cybershield.ai",
    
    // Notifications
    emailAlerts: true,
    pushNotifications: true,
    threatAlerts: true,
    weeklyReport: true,
    
    // Security
    twoFactorEnabled: false,
    sessionTimeout: "30",
    loginAlerts: true,
    
    // Scanning
    autoScan: true,
    scanSchedule: "daily",
    deepScan: false,
    
    // Appearance
    theme: "dark",
    language: "en"
  })

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const updateSetting = (key: string, value: string | boolean) => {
    setSettings(prev => ({ ...prev, [key]: value }))
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold text-foreground flex items-center gap-3">
            <div className="p-2 rounded-lg bg-muted border border-border">
              <Settings className="h-8 w-8 text-foreground" />
            </div>
            Settings
          </h1>
          <p className="text-muted-foreground mt-2">
            Configure your CyberShield AI preferences
          </p>
        </div>
        <button onClick={handleSave} className="cyber-button">
          {saved ? (
            <>
              <CheckCircle2 className="h-4 w-4" />
              Saved!
            </>
          ) : (
            <>
              <Save className="h-4 w-4" />
              Save Changes
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Settings */}
        <div className="cyber-card p-6">
          <h2 className="text-xl font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
            <User className="h-5 w-5 text-primary" />
            Profile
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Display Name
              </label>
              <input
                type="text"
                value={settings.displayName}
                onChange={(e) => updateSetting("displayName", e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-card border border-border text-foreground focus:border-primary focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={settings.email}
                onChange={(e) => updateSetting("email", e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-card border border-border text-foreground focus:border-primary focus:outline-none transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="cyber-card p-6">
          <h2 className="text-xl font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
            <Bell className="h-5 w-5 text-warning" />
            Notifications
          </h2>
          <div className="space-y-4">
            {[
              { key: "emailAlerts", label: "Email Alerts", icon: Mail },
              { key: "pushNotifications", label: "Push Notifications", icon: Smartphone },
              { key: "threatAlerts", label: "Threat Alerts", icon: Shield },
              { key: "weeklyReport", label: "Weekly Security Report", icon: Monitor }
            ].map(({ key, label, icon: Icon }) => (
              <div key={key} className="flex items-center justify-between p-3 rounded-lg bg-card border border-border">
                <div className="flex items-center gap-3">
                  <Icon className="h-4 w-4 text-muted-foreground" />
                  <span className="text-foreground">{label}</span>
                </div>
                <button
                  onClick={() => updateSetting(key, !settings[key as keyof typeof settings])}
                  className={`w-12 h-6 rounded-full transition-colors ${
                    settings[key as keyof typeof settings] ? "bg-primary" : "bg-muted"
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full bg-white transition-transform ${
                    settings[key as keyof typeof settings] ? "translate-x-6" : "translate-x-0.5"
                  }`} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Security Settings */}
        <div className="cyber-card p-6">
          <h2 className="text-xl font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
            <Key className="h-5 w-5 text-success" />
            Security
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg bg-card border border-border">
              <div>
                <p className="text-foreground font-medium">Two-Factor Authentication</p>
                <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
              </div>
              <button
                onClick={() => updateSetting("twoFactorEnabled", !settings.twoFactorEnabled)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  settings.twoFactorEnabled 
                    ? "bg-success/20 text-success" 
                    : "bg-muted text-foreground hover:bg-primary/20 hover:text-primary"
                }`}
              >
                {settings.twoFactorEnabled ? "Enabled" : "Enable"}
              </button>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Session Timeout (minutes)
              </label>
              <select
                value={settings.sessionTimeout}
                onChange={(e) => updateSetting("sessionTimeout", e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-card border border-border text-foreground focus:border-primary focus:outline-none transition-colors"
              >
                <option value="15">15 minutes</option>
                <option value="30">30 minutes</option>
                <option value="60">1 hour</option>
                <option value="120">2 hours</option>
              </select>
            </div>
            
            <div className="flex items-center justify-between p-3 rounded-lg bg-card border border-border">
              <div>
                <p className="text-foreground font-medium">Login Alerts</p>
                <p className="text-sm text-muted-foreground">Get notified of new logins</p>
              </div>
              <button
                onClick={() => updateSetting("loginAlerts", !settings.loginAlerts)}
                className={`w-12 h-6 rounded-full transition-colors ${
                  settings.loginAlerts ? "bg-primary" : "bg-muted"
                }`}
              >
                <div className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  settings.loginAlerts ? "translate-x-6" : "translate-x-0.5"
                }`} />
              </button>
            </div>
          </div>
        </div>

        {/* Scanning Settings */}
        <div className="cyber-card p-6">
          <h2 className="text-xl font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
            <Shield className="h-5 w-5 text-accent" />
            Scanning
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg bg-card border border-border">
              <div>
                <p className="text-foreground font-medium">Auto Scan</p>
                <p className="text-sm text-muted-foreground">Automatically scan downloads</p>
              </div>
              <button
                onClick={() => updateSetting("autoScan", !settings.autoScan)}
                className={`w-12 h-6 rounded-full transition-colors ${
                  settings.autoScan ? "bg-primary" : "bg-muted"
                }`}
              >
                <div className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  settings.autoScan ? "translate-x-6" : "translate-x-0.5"
                }`} />
              </button>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Scan Schedule
              </label>
              <select
                value={settings.scanSchedule}
                onChange={(e) => updateSetting("scanSchedule", e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-card border border-border text-foreground focus:border-primary focus:outline-none transition-colors"
              >
                <option value="hourly">Every hour</option>
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="manual">Manual only</option>
              </select>
            </div>
            
            <div className="flex items-center justify-between p-3 rounded-lg bg-card border border-border">
              <div>
                <p className="text-foreground font-medium">Deep Scan</p>
                <p className="text-sm text-muted-foreground">More thorough but slower</p>
              </div>
              <button
                onClick={() => updateSetting("deepScan", !settings.deepScan)}
                className={`w-12 h-6 rounded-full transition-colors ${
                  settings.deepScan ? "bg-primary" : "bg-muted"
                }`}
              >
                <div className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  settings.deepScan ? "translate-x-6" : "translate-x-0.5"
                }`} />
              </button>
            </div>
          </div>
        </div>

        {/* Appearance Settings */}
        <div className="cyber-card p-6 lg:col-span-2">
          <h2 className="text-xl font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
            <Monitor className="h-5 w-5 text-quantum" />
            Appearance
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-3">
                Theme
              </label>
              <div className="flex gap-3">
                {[
                  { value: "dark", label: "Dark", icon: Moon },
                  { value: "light", label: "Light", icon: Sun }
                ].map(({ value, label, icon: Icon }) => (
                  <button
                    key={value}
                    onClick={() => updateSetting("theme", value)}
                    className={`flex-1 flex items-center justify-center gap-2 p-4 rounded-lg border transition-all ${
                      settings.theme === value
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border bg-card text-foreground hover:border-primary/50"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    {label}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-3">
                Language
              </label>
              <div className="flex items-center gap-2 p-4 rounded-lg border border-border bg-card">
                <Globe className="h-5 w-5 text-muted-foreground" />
                <select
                  value={settings.language}
                  onChange={(e) => updateSetting("language", e.target.value)}
                  className="flex-1 bg-transparent text-foreground focus:outline-none"
                >
                  <option value="en">English</option>
                  <option value="hi">Hindi</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                  <option value="ja">Japanese</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
