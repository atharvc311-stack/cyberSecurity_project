"use client";

import { Bell, Search, Moon, Sun, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface DashboardHeaderProps {
  title: string;
  subtitle?: string;
  onMenuToggle?: () => void;
  showMenu?: boolean;
}

export function DashboardHeader({
  title,
  subtitle,
  onMenuToggle,
  showMenu,
}: DashboardHeaderProps) {
  const [notifications] = useState([
    { id: 1, message: "New threat detected in network scan", time: "2m ago", type: "warning" },
    { id: 2, message: "Security scan completed successfully", time: "15m ago", type: "success" },
    { id: 3, message: "Suspicious file quarantined", time: "1h ago", type: "danger" },
  ]);
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="h-16 glass-card border-b border-primary/20 flex items-center justify-between px-6 sticky top-0 z-30">
      {/* Left side */}
      <div className="flex items-center gap-4">
        {/* Mobile menu toggle */}
        <button
          onClick={onMenuToggle}
          className="lg:hidden p-2 text-muted-foreground hover:text-primary transition-colors"
        >
          {showMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        <div>
          <h1 className="text-xl font-bold font-[var(--font-orbitron)]">{title}</h1>
          {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl cyber-input">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent border-none outline-none text-sm w-40 placeholder:text-muted-foreground"
          />
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-lg hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors relative"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full pulse-glow" />
          </button>

          {/* Notifications dropdown */}
          {showNotifications && (
            <div className="absolute right-0 top-12 w-80 glass-card rounded-xl border border-primary/20 shadow-2xl overflow-hidden">
              <div className="px-4 py-3 border-b border-primary/10">
                <h3 className="font-semibold">Notifications</h3>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className="px-4 py-3 hover:bg-primary/5 transition-colors border-b border-primary/5 last:border-0"
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-2 h-2 rounded-full mt-2 ${
                          notif.type === "warning"
                            ? "bg-cyber-yellow"
                            : notif.type === "success"
                            ? "bg-cyber-green"
                            : "bg-destructive"
                        }`}
                      />
                      <div>
                        <p className="text-sm">{notif.message}</p>
                        <p className="text-xs text-muted-foreground mt-1">{notif.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-4 py-3 border-t border-primary/10">
                <button className="text-sm text-primary hover:underline">
                  View all notifications
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Theme toggle placeholder */}
        <button className="p-2 rounded-lg hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors">
          <Moon className="w-5 h-5" />
        </button>

        {/* User avatar */}
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
          <span className="text-sm font-bold text-background">AU</span>
        </div>
      </div>
    </header>
  );
}
