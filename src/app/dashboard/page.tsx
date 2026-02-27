"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { GlassCard } from "@/components/common/GlassCard";
import { StatCards } from "@/features/dashboard/StatCards";
import { DashboardCharts } from "@/features/dashboard/DashboardCharts";
import { ActivityFeed } from "@/features/activity/ActivityFeed";
import { reportService } from "@/services/reportService";
import type {
  DashboardStats,
  MonthlyRevenueData,
  CategoryDistribution,
} from "@/types/report.types";

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [revenue, setRevenue] = useState<MonthlyRevenueData[]>([]);
  const [categories, setCategories] = useState<CategoryDistribution[]>([]);

  useEffect(() => {
    setStats(reportService.getDashboardStats());
    setRevenue(reportService.getMonthlyRevenue());
    setCategories(reportService.getCategoryDistribution());
  }, []);

  if (!stats) return null;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Overview of your inventory and sales performance"
      />
      <StatCards stats={stats} />
      <DashboardCharts revenueData={revenue} categoryData={categories} />

      {/* Activity Feed */}
      <GlassCard transition={{ delay: 0.6, duration: 0.4 }}>
        <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
        <ActivityFeed />
      </GlassCard>
    </div>
  );
}