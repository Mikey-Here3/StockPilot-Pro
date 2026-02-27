"use client";

import { useEffect } from "react";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/common/PageHeader";
import { GlassCard } from "@/components/common/GlassCard";
import { RecordSaleForm } from "@/features/sales/RecordSaleForm";
import { SalesHistory } from "@/features/sales/SalesHistory";
import { useSalesStore } from "@/store/useSalesStore";
import { useProductStore } from "@/store/useProductStore";

export default function SalesPage() {
  const { loadSales, setFormOpen } = useSalesStore();
  const { loadProducts } = useProductStore();

  useEffect(() => {
    loadProducts();
    loadSales();
  }, [loadProducts, loadSales]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Sales"
        description="Record transactions and view sales history"
        action={
          <Button
            onClick={() => setFormOpen(true)}
            className="bg-accent-600 hover:bg-accent-700 text-white"
          >
            <ShoppingCart className="mr-2 h-4 w-4" />
            New Sale
          </Button>
        }
      />

      <GlassCard>
        <h3 className="text-lg font-semibold text-white mb-4">Sales History</h3>
        <SalesHistory />
      </GlassCard>

      <RecordSaleForm />
    </div>
  );
}