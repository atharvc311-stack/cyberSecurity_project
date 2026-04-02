"use client";

import { DashboardSidebar } from "@/components/dashboard-sidebar";
import { GridBackground } from "@/components/cyber-background";
import { useState } from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <GridBackground />
      <DashboardSidebar />
      <main className="lg:pl-64 min-h-screen relative z-10 transition-all duration-300">
        {children}
      </main>
    </div>
  );
}
