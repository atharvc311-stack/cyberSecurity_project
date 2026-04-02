"use client";

import { DashboardHeader } from "@/components/dashboard-header";
import {
  Shield,
  AlertTriangle,
  Scan,
  Monitor,
  TrendingUp,
  TrendingDown,
  Clock,
  FileWarning,
  CheckCircle,
  XCircle,
  Activity,
  Globe,
  Lock,
  Server,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  BarChart,
  Bar,
} from "recharts";

// Mock data for charts
const threatTrendData = [
  { name: "Mon", threats: 12, blocked: 10 },
  { name: "Tue", threats: 19, blocked: 18 },
  { name: "Wed", threats: 8, blocked: 8 },
  { name: "Thu", threats: 25, blocked: 23 },
  { name: "Fri", threats: 15, blocked: 14 },
  { name: "Sat", threats: 5, blocked: 5 },
  { name: "Sun", threats: 3, blocked: 3 },
];

const riskDistributionData = [
  { name: "Low", value: 45, color: "#00FF88" },
  { name: "Medium", value: 30, color: "#FFD700" },
  { name: "High", value: 18, color: "#FF8C00" },
  { name: "Critical", value: 7, color: "#FF4757" },
];

const scanActivityData = [
  { name: "00:00", scans: 45 },
  { name: "04:00", scans: 23 },
  { name: "08:00", scans: 89 },
  { name: "12:00", scans: 134 },
  { name: "16:00", scans: 156 },
  { name: "20:00", scans: 98 },
  { name: "23:59", scans: 67 },
];

const threatTypesData = [
  { type: "Phishing", count: 45 },
  { type: "Malware", count: 32 },
  { type: "Ransomware", count: 12 },
  { type: "DDoS", count: 8 },
  { type: "Injection", count: 15 },
];

const recentScans = [
  { id: 1, file: "document.pdf", status: "safe", time: "2 min ago", size: "2.4 MB" },
  { id: 2, file: "download.exe", status: "malicious", time: "5 min ago", size: "15.2 MB" },
  { id: 3, file: "image.png", status: "safe", time: "12 min ago", size: "4.1 MB" },
  { id: 4, file: "script.js", status: "suspicious", time: "18 min ago", size: "156 KB" },
  { id: 5, file: "archive.zip", status: "safe", time: "25 min ago", size: "89.3 MB" },
];

const deviceStatus = [
  { name: "Workstations", total: 150, secure: 142, icon: Monitor },
  { name: "Servers", total: 24, secure: 24, icon: Server },
  { name: "Network", total: 8, secure: 7, icon: Globe },
  { name: "Endpoints", total: 312, secure: 298, icon: Lock },
];

export default function DashboardPage() {
  const securityScore = 85;

  return (
    <div className="min-h-screen">
      <DashboardHeader title="Security Dashboard" subtitle="Real-time threat monitoring" />

      <div className="p-6 space-y-6">
        {/* Top Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Security Score */}
          <div className="glass-card rounded-2xl p-6 cyber-card-hover">
            <div className="flex items-center justify-between mb-4">
              <span className="text-muted-foreground text-sm">Security Score</span>
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <div className="flex items-end gap-4">
              <div className="relative w-20 h-20">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <circle
                    cx="18"
                    cy="18"
                    r="15.9155"
                    fill="none"
                    stroke="rgba(0, 245, 255, 0.1)"
                    strokeWidth="3"
                  />
                  <circle
                    cx="18"
                    cy="18"
                    r="15.9155"
                    fill="none"
                    stroke="url(#scoreGradient)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray={`${securityScore}, 100`}
                  />
                  <defs>
                    <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#00F5FF" />
                      <stop offset="100%" stopColor="#7A00FF" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary">{securityScore}</span>
                </div>
              </div>
              <div>
                <span className="text-xs px-2 py-1 rounded-full bg-cyber-green/20 text-cyber-green">
                  Good
                </span>
                <p className="text-xs text-muted-foreground mt-1">+5 from last week</p>
              </div>
            </div>
          </div>

          {/* Threat Alerts */}
          <div className="glass-card rounded-2xl p-6 cyber-card-hover">
            <div className="flex items-center justify-between mb-4">
              <span className="text-muted-foreground text-sm">Active Threats</span>
              <AlertTriangle className="w-5 h-5 text-cyber-yellow" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold">12</span>
              <span className="text-destructive flex items-center text-sm">
                <TrendingUp className="w-4 h-4 mr-1" />
                +3
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">3 critical, 5 high, 4 medium</p>
          </div>

          {/* Recent Scans */}
          <div className="glass-card rounded-2xl p-6 cyber-card-hover">
            <div className="flex items-center justify-between mb-4">
              <span className="text-muted-foreground text-sm">Files Scanned</span>
              <Scan className="w-5 h-5 text-secondary" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold">1,248</span>
              <span className="text-cyber-green flex items-center text-sm">
                <TrendingUp className="w-4 h-4 mr-1" />
                +156
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">Today</p>
          </div>

          {/* Device Status */}
          <div className="glass-card rounded-2xl p-6 cyber-card-hover">
            <div className="flex items-center justify-between mb-4">
              <span className="text-muted-foreground text-sm">Protected Devices</span>
              <Monitor className="w-5 h-5 text-accent" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold">471</span>
              <span className="text-sm text-muted-foreground">/ 494</span>
            </div>
            <div className="mt-2 w-full bg-muted rounded-full h-2">
              <div
                className="h-2 rounded-full bg-gradient-to-r from-primary to-secondary"
                style={{ width: "95.3%" }}
              />
            </div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Threat Trends */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-semibold">Threat Trends</h3>
                <p className="text-sm text-muted-foreground">Last 7 days</p>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-destructive" />
                  <span>Detected</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-cyber-green" />
                  <span>Blocked</span>
                </div>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={threatTrendData}>
                  <defs>
                    <linearGradient id="threatGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FF4757" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#FF4757" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="blockedGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00FF88" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#00FF88" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,245,255,0.1)" />
                  <XAxis dataKey="name" stroke="#8892B0" fontSize={12} />
                  <YAxis stroke="#8892B0" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(15, 23, 42, 0.9)",
                      border: "1px solid rgba(0, 245, 255, 0.2)",
                      borderRadius: "8px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="threats"
                    stroke="#FF4757"
                    fill="url(#threatGradient)"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="blocked"
                    stroke="#00FF88"
                    fill="url(#blockedGradient)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Risk Distribution */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-semibold">Risk Distribution</h3>
                <p className="text-sm text-muted-foreground">By severity level</p>
              </div>
            </div>
            <div className="h-64 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={riskDistributionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {riskDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(15, 23, 42, 0.9)",
                      border: "1px solid rgba(0, 245, 255, 0.2)",
                      borderRadius: "8px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-6 mt-4">
              {riskDistributionData.map((item) => (
                <div key={item.name} className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-muted-foreground">{item.name}</span>
                  <span className="font-medium">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Scans */}
          <div className="lg:col-span-2 glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-semibold">Recent Scans</h3>
                <p className="text-sm text-muted-foreground">Latest file analysis results</p>
              </div>
              <button className="text-sm text-primary hover:underline">View all</button>
            </div>
            <div className="space-y-3">
              {recentScans.map((scan) => (
                <div
                  key={scan.id}
                  className="flex items-center justify-between p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        scan.status === "safe"
                          ? "bg-cyber-green/20"
                          : scan.status === "malicious"
                          ? "bg-destructive/20"
                          : "bg-cyber-yellow/20"
                      }`}
                    >
                      {scan.status === "safe" ? (
                        <CheckCircle className="w-5 h-5 text-cyber-green" />
                      ) : scan.status === "malicious" ? (
                        <XCircle className="w-5 h-5 text-destructive" />
                      ) : (
                        <AlertTriangle className="w-5 h-5 text-cyber-yellow" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium">{scan.file}</p>
                      <p className="text-xs text-muted-foreground">{scan.size}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        scan.status === "safe"
                          ? "bg-cyber-green/20 text-cyber-green"
                          : scan.status === "malicious"
                          ? "bg-destructive/20 text-destructive"
                          : "bg-cyber-yellow/20 text-cyber-yellow"
                      }`}
                    >
                      {scan.status}
                    </span>
                    <p className="text-xs text-muted-foreground mt-1 flex items-center justify-end gap-1">
                      <Clock className="w-3 h-3" />
                      {scan.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Device Status */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-semibold">Device Status</h3>
                <p className="text-sm text-muted-foreground">Protection overview</p>
              </div>
            </div>
            <div className="space-y-4">
              {deviceStatus.map((device) => {
                const percentage = (device.secure / device.total) * 100;
                return (
                  <div key={device.name} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <device.icon className="w-4 h-4 text-primary" />
                        <span className="text-sm">{device.name}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {device.secure}/{device.total}
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all ${
                          percentage === 100
                            ? "bg-cyber-green"
                            : percentage >= 90
                            ? "bg-gradient-to-r from-primary to-secondary"
                            : "bg-cyber-yellow"
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Threat Types Mini Chart */}
            <div className="mt-8 pt-6 border-t border-primary/10">
              <h4 className="text-sm font-medium mb-4">Threat Types</h4>
              <div className="h-32">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={threatTypesData} layout="vertical">
                    <XAxis type="number" hide />
                    <YAxis dataKey="type" type="category" width={70} fontSize={11} stroke="#8892B0" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "rgba(15, 23, 42, 0.9)",
                        border: "1px solid rgba(0, 245, 255, 0.2)",
                        borderRadius: "8px",
                      }}
                    />
                    <Bar dataKey="count" fill="url(#barGradient)" radius={[0, 4, 4, 0]} />
                    <defs>
                      <linearGradient id="barGradient" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#00F5FF" />
                        <stop offset="100%" stopColor="#7A00FF" />
                      </linearGradient>
                    </defs>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
