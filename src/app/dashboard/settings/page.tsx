"use client";

import { PageHeader } from "@/components/common/PageHeader";
import { GlassCard } from "@/components/common/GlassCard";
import { Separator } from "@/components/ui/separator";
import { BusinessSettings } from "@/features/settings/BusinessSettings";
import { CurrencySelector } from "@/features/settings/CurrencySelector";
import { ThemeToggle } from "@/features/settings/ThemeToggle";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        description="Configure your StockPilot Pro instance"
      />

      <GlassCard>
        <h3 className="text-lg font-semibold text-white mb-6">
          Business Information
        </h3>
        <BusinessSettings />
      </GlassCard>

      <GlassCard transition={{ delay: 0.1 }}>
        <h3 className="text-lg font-semibold text-white mb-6">Preferences</h3>
        <div className="space-y-6">
          <CurrencySelector />
          <Separator className="bg-white/[0.06]" />
          <ThemeToggle />
        </div>
      </GlassCard>
    </div>
  );
}