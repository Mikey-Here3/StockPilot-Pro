"use client";

import { format } from "date-fns";
import { ArrowUpCircle, ArrowDownCircle, Settings2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/common/EmptyState";
import { useInventoryStore } from "@/store/useInventoryStore";
import type { StockAdjustment } from "@/types/inventory.types";
import { cn } from "@/lib/utils";

const TYPE_CONFIG = {
  add: {
    icon: ArrowUpCircle,
    label: "Added",
    className: "text-accent-400 bg-accent-500/10",
  },
  remove: {
    icon: ArrowDownCircle,
    label: "Removed",
    className: "text-red-400 bg-red-500/10",
  },
  set: {
    icon: Settings2,
    label: "Set",
    className: "text-brand-400 bg-brand-500/10",
  },
};

export function StockHistory() {
  const { adjustments } = useInventoryStore();

  if (adjustments.length === 0) {
    return (
      <EmptyState
        title="No adjustment history"
        description="Stock adjustments will appear here once you make changes."
      />
    );
  }

  return (
    <div className="space-y-3">
      {adjustments.slice(0, 20).map((adjustment) => {
        const config = TYPE_CONFIG[adjustment.type];
        const Icon = config.icon;

        return (
          <div
            key={adjustment.id}
            className="flex items-start gap-4 rounded-lg border border-white/[0.04] bg-white/[0.01] 
                       p-4 transition-colors hover:bg-white/[0.02]"
          >
            <div className={cn("rounded-lg p-2", config.className)}>
              <Icon className="h-4 w-4" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-medium text-white truncate">
                    {adjustment.productName}
                  </p>
                  <p className="text-xs text-surface-500 mt-0.5">
                    {adjustment.reason.replace("_", " ")} ·{" "}
                    {format(new Date(adjustment.createdAt), "MMM d, yyyy 'at' h:mm a")}
                  </p>
                </div>
                <Badge
                  variant="outline"
                  className={cn("text-xs font-medium shrink-0", config.className)}
                >
                  {config.label}
                </Badge>
              </div>

              <div className="flex items-center gap-4 mt-2 text-xs">
                <span className="text-surface-500">
                  Previous: <span className="text-surface-300">{adjustment.previousQuantity}</span>
                </span>
                <span className="text-surface-600">→</span>
                <span className="text-surface-500">
                  New: <span className="text-white font-medium">{adjustment.newQuantity}</span>
                </span>
                <span className="text-surface-600">
                  ({adjustment.type === "remove" ? "-" : "+"}
                  {adjustment.quantity})
                </span>
              </div>

              {adjustment.notes && (
                <p className="text-xs text-surface-500 mt-1.5 italic">
                  {adjustment.notes}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}