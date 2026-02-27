"use client";

import { RevenueLineChart } from "@/components/charts/RevenueLineChart";
import type { MonthlyRevenueData } from "@/types/report.types";

interface MonthlyRevenueProps {
  data: MonthlyRevenueData[];
}

export function MonthlyRevenue({ data }: MonthlyRevenueProps) {
  return (
    <div>
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          {
            label: "Total Revenue",
            value: `$${data.reduce((s, d) => s + d.revenue, 0).toLocaleString("en-US", { maximumFractionDigits: 0 })}`,
            color: "text-brand-400",
          },
          {
            label: "Total Orders",
            value: data.reduce((s, d) => s + d.orders, 0).toString(),
            color: "text-accent-400",
          },
          {
            label: "Total Profit",
            value: `$${data.reduce((s, d) => s + d.profit, 0).toLocaleString("en-US", { maximumFractionDigits: 0 })}`,
            color: "text-purple-400",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-lg bg-white/[0.02] border border-white/[0.05] p-4 text-center"
          >
            <p className="text-xs text-surface-400">{stat.label}</p>
            <p className={`text-xl font-bold mt-1 ${stat.color}`}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>
      <RevenueLineChart data={data} />
    </div>
  );
}