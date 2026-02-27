"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { GlassCard } from "@/components/common/GlassCard";
import { MonthlyRevenue } from "@/features/reports/MonthlyRevenue";
import { TopProducts } from "@/features/reports/TopProducts";
import { ExportButton } from "@/features/reports/ExportButton";
import { reportService } from "@/services/reportService";
import type { MonthlyRevenueData, TopProductData } from "@/types/report.types";

export default function ReportsPage() {
  const [revenueData, setRevenueData] = useState<MonthlyRevenueData[]>([]);
  const [topProducts, setTopProducts] = useState<TopProductData[]>([]);

  useEffect(() => {
    setRevenueData(reportService.getMonthlyRevenue());
    setTopProducts(reportService.getTopProducts());
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports"
        description="Analytics, insights, and data exports"
        action={<ExportButton />}
      />

      <GlassCard>
        <h3 className="text-lg font-semibold text-white mb-4">
          Monthly Revenue
        </h3>
        <MonthlyRevenue data={revenueData} />
      </GlassCard>

      <GlassCard transition={{ delay: 0.2 }}>
        <h3 className="text-lg font-semibold text-white mb-4">
          Top Performing Products
        </h3>
        <TopProducts data={topProducts} />
      </GlassCard>
    </div>
  );
}