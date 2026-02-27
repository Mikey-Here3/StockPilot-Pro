"use client";

import { motion } from "framer-motion";
import {
  Trophy,
  Medal,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/common/EmptyState";
import type { TopProductData } from "@/types/report.types";
import { cn } from "@/lib/utils";

interface TopProductsProps {
  data: TopProductData[];
}

const RANK_STYLES: Record<number, {
  icon: React.ElementType;
  gradient: string;
  badge: string;
  ring: string;
}> = {
  0: {
    icon: Trophy,
    gradient: "from-yellow-500/20 to-yellow-600/5",
    badge: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
    ring: "ring-yellow-500/30",
  },
  1: {
    icon: Medal,
    gradient: "from-surface-300/10 to-surface-400/5",
    badge: "bg-surface-400/15 text-surface-300 border-surface-400/30",
    ring: "ring-surface-400/20",
  },
  2: {
    icon: Medal,
    gradient: "from-amber-700/15 to-amber-800/5",
    badge: "bg-amber-600/15 text-amber-500 border-amber-600/30",
    ring: "ring-amber-600/20",
  },
};

const DEFAULT_RANK_STYLE = {
  icon: TrendingUp,
  gradient: "from-white/[0.03] to-transparent",
  badge: "bg-white/[0.05] text-surface-400 border-white/[0.08]",
  ring: "ring-white/[0.05]",
};

export function TopProducts({ data }: TopProductsProps) {
  if (data.length === 0) {
    return (
      <EmptyState
        title="No sales data yet"
        description="Top products will appear once sales are recorded."
      />
    );
  }

  const maxRevenue = data[0]?.totalRevenue ?? 1;
  const totalRevenue = data.reduce((sum, p) => sum + p.totalRevenue, 0);

  return (
    <div className="space-y-4">
      {/* Summary row */}
      <div className="flex items-center justify-between rounded-lg bg-white/[0.02] border border-white/[0.05] px-4 py-3">
        <div className="flex items-center gap-2">
          <ArrowUpRight className="h-4 w-4 text-accent-400" />
          <span className="text-sm text-surface-400">
            Top {data.length} products account for
          </span>
        </div>
        <span className="text-sm font-bold text-white">
          ${totalRevenue.toLocaleString("en-US", { maximumFractionDigits: 0 })} revenue
        </span>
      </div>

      {/* Product rankings */}
      {data.map((product, index) => {
        const style = RANK_STYLES[index] ?? DEFAULT_RANK_STYLE;
        const Icon = style.icon;
        const revenuePercent = (product.totalRevenue / maxRevenue) * 100;
        const sharePercent = totalRevenue > 0
          ? ((product.totalRevenue / totalRevenue) * 100).toFixed(1)
          : "0";

        return (
          <motion.div
            key={product.productId}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              delay: index * 0.1,
              duration: 0.4,
              ease: "easeOut",
            }}
            className={cn(
              "relative overflow-hidden rounded-lg border border-white/[0.04]",
              "bg-gradient-to-r",
              style.gradient,
              "p-4 transition-all duration-300 hover:border-white/[0.08]",
              "group"
            )}
          >
            <div className="flex items-center gap-4">
              {/* Rank badge */}
              <div
                className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-xl",
                  "ring-1",
                  style.ring,
                  "bg-white/[0.03] shrink-0"
                )}
              >
                {index < 3 ? (
                  <Icon className={cn("h-5 w-5", index === 0 ? "text-yellow-400" : index === 1 ? "text-surface-300" : "text-amber-500")} />
                ) : (
                  <span className="text-sm font-bold text-surface-400">
                    #{index + 1}
                  </span>
                )}
              </div>

              {/* Product info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-white truncate">
                    {product.productName}
                  </p>
                  {index < 3 && (
                    <Badge
                      variant="outline"
                      className={cn("text-[10px] shrink-0", style.badge)}
                    >
                      {index === 0 ? "Best Seller" : index === 1 ? "Runner Up" : "3rd Place"}
                    </Badge>
                  )}
                </div>

                <div className="flex items-center gap-4 mt-1">
                  <span className="text-xs text-surface-500">
                    {product.totalSold} units sold
                  </span>
                  <span className="text-xs text-surface-600">·</span>
                  <span className="text-xs text-surface-500">
                    {sharePercent}% of total
                  </span>
                </div>

                {/* Revenue progress bar */}
                <div className="mt-3 h-2 w-full rounded-full bg-white/[0.04] overflow-hidden">
                  <motion.div
                    className={cn(
                      "h-full rounded-full",
                      index === 0
                        ? "bg-gradient-to-r from-yellow-500 to-yellow-400"
                        : index === 1
                        ? "bg-gradient-to-r from-brand-500 to-brand-400"
                        : index === 2
                        ? "bg-gradient-to-r from-amber-600 to-amber-500"
                        : "bg-brand-600"
                    )}
                    initial={{ width: 0 }}
                    animate={{ width: `${revenuePercent}%` }}
                    transition={{
                      delay: index * 0.12 + 0.3,
                      duration: 0.8,
                      ease: "easeOut",
                    }}
                  />
                </div>
              </div>

              {/* Revenue amount */}
              <div className="text-right shrink-0">
                <p className="text-lg font-bold text-white">
                  ${product.totalRevenue.toLocaleString("en-US", {
                    maximumFractionDigits: 0,
                  })}
                </p>
                <p className="text-xs text-surface-500">revenue</p>
              </div>
            </div>

            {/* Subtle hover glow */}
            <div className="absolute -right-8 -bottom-8 h-24 w-24 rounded-full bg-brand-500/5 
                            blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </motion.div>
        );
      })}
    </div>
  );
}