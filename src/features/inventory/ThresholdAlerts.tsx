"use client";

import { motion } from "framer-motion";
import { AlertTriangle, PackageX } from "lucide-react";
import { EmptyState } from "@/components/common/EmptyState";
import { useInventoryStore } from "@/store/useInventoryStore";
import { cn } from "@/lib/utils";

export function ThresholdAlerts() {
  const { alerts } = useInventoryStore();

  if (alerts.length === 0) {
    return (
      <EmptyState
        title="All stock levels healthy"
        description="No products are below their low stock threshold."
      />
    );
  }

  return (
    <div className="space-y-3">
      {alerts.map((alert, index) => {
        const isOutOfStock = alert.status === "out_of_stock";
        return (
          <motion.div
            key={alert.productId}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className={cn(
              "flex items-center gap-4 rounded-lg border p-4",
              isOutOfStock
                ? "border-red-500/20 bg-red-500/5"
                : "border-amber-500/20 bg-amber-500/5"
            )}
          >
            <div
              className={cn(
                "rounded-lg p-2",
                isOutOfStock
                  ? "bg-red-500/10 text-red-400"
                  : "bg-amber-500/10 text-amber-400"
              )}
            >
              {isOutOfStock ? (
                <PackageX className="h-5 w-5" />
              ) : (
                <AlertTriangle className="h-5 w-5" />
              )}
            </div>

            <div className="flex-1">
              <p className="text-sm font-medium text-white">{alert.productName}</p>
              <p className="text-xs text-surface-400 mt-0.5">
                {isOutOfStock
                  ? "Completely out of stock"
                  : `Only ${alert.currentQuantity} units remaining (threshold: ${alert.threshold})`}
              </p>
            </div>

            <div className="text-right">
              <p
                className={cn(
                  "text-lg font-bold",
                  isOutOfStock ? "text-red-400" : "text-amber-400"
                )}
              >
                {alert.currentQuantity}
              </p>
              <p className="text-xs text-surface-500">units</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}