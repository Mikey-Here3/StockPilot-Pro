"use client";

import { GlassCard } from "@/components/common/GlassCard";
import { RevenueLineChart } from "@/components/charts/RevenueLineChart";
import { CategoryPieChart } from "@/components/charts/CategoryPieChart";
import type { MonthlyRevenueData, CategoryDistribution } from "@/types/report.types";

interface DashboardChartsProps {
  revenueData: MonthlyRevenueData[];
  categoryData: CategoryDistribution[];
}

export function DashboardCharts({
  revenueData,
  categoryData,
}: DashboardChartsProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-5 mt-6">
      <GlassCard
        className="lg:col-span-3"
        transition={{ delay: 0.4, duration: 0.4 }}
      >
        <h3 className="text-lg font-semibold text-white mb-4">Revenue Overview</h3>
        <RevenueLineChart data={revenueData} />
      </GlassCard>

      <GlassCard
        className="lg:col-span-2"
        transition={{ delay: 0.5, duration: 0.4 }}
      >
        <h3 className="text-lg font-semibold text-white mb-4">
          Category Distribution
        </h3>
        <CategoryPieChart data={categoryData} />
      </GlassCard>
    </div>
  );
}