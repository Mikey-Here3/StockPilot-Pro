"use client";

import { useState, useEffect } from "react";
import { AuthGuard } from "@/features/auth/AuthGuard";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { MobileNav } from "@/components/layout/MobileNav";
import { CommandPalette } from "@/features/command/CommandPalette";
import { useInventoryStore } from "@/store/useInventoryStore";
import { useProductStore } from "@/store/useProductStore";
import { useDashboardShortcuts } from "@/hooks/useKeyboardShortcuts";

function DashboardShell({ children }: { children: React.ReactNode }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const loadAlerts = useInventoryStore((s) => s.loadAlerts);
  const loadProducts = useProductStore((s) => s.loadProducts);

  useDashboardShortcuts();

  useEffect(() => {
    loadAlerts();
    loadProducts();
  }, [loadAlerts, loadProducts]);

  return (
    <div className="min-h-screen bg-surface">
      <Sidebar />
      <MobileNav isOpen={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
      <CommandPalette />

      <div className="lg:pl-64">
        <Header onMenuClick={() => setMobileNavOpen(true)} />
        <main className="p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <DashboardShell>{children}</DashboardShell>
    </AuthGuard>
  );
}