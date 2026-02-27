"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/common/PageHeader";
import { GlassCard } from "@/components/common/GlassCard";
import { StockAdjustmentForm } from "@/features/inventory/StockAdjustmentForm";
import { StockHistory } from "@/features/inventory/StockHistory";
import { ThresholdAlerts } from "@/features/inventory/ThresholdAlerts";
import { useInventoryStore } from "@/store/useInventoryStore";
import { useProductStore } from "@/store/useProductStore";

export default function InventoryPage() {
  const { loadAdjustments, loadAlerts } = useInventoryStore();
  const { loadProducts } = useProductStore();
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    loadProducts();
    loadAdjustments();
    loadAlerts();
  }, [loadProducts, loadAdjustments, loadAlerts]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Inventory"
        description="Manage stock levels and track adjustments"
        action={
          <Button
            onClick={() => setIsFormOpen(true)}
            className="bg-brand-600 hover:bg-brand-700 text-white"
          >
            <Plus className="mr-2 h-4 w-4" />
            Adjust Stock
          </Button>
        }
      />

      <Tabs defaultValue="alerts" className="w-full">
        <TabsList className="bg-white/[0.03] border border-white/[0.06]">
          <TabsTrigger
            value="alerts"
            className="data-[state=active]:bg-brand-600/20 data-[state=active]:text-brand-400"
          >
            Threshold Alerts
          </TabsTrigger>
          <TabsTrigger
            value="history"
            className="data-[state=active]:bg-brand-600/20 data-[state=active]:text-brand-400"
          >
            Adjustment History
          </TabsTrigger>
        </TabsList>

        <TabsContent value="alerts" className="mt-4">
          <GlassCard>
            <ThresholdAlerts />
          </GlassCard>
        </TabsContent>

        <TabsContent value="history" className="mt-4">
          <GlassCard>
            <StockHistory />
          </GlassCard>
        </TabsContent>
      </Tabs>

      <StockAdjustmentForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
      />
    </div>
  );
}
