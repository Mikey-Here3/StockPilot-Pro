"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { GlassCard } from "@/components/common/GlassCard";
import { cn } from "@/lib/utils";

interface ComparisonItem {
  label: string;
  current: number;
  previous: number;
  format: "currency" | "number" | "percent";
}

interface QuickComparisonProps {
  items: ComparisonItem[];
}

function formatValue(value: number, format: ComparisonItem["format"]): string {
  switch (format) {
    case "currency":
      return `$${value.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
    case "percent":
      return `${value.toFixed(1)}%`;
    case "number":
    default:
      return value.toLocaleString("en-US");
  }
}

export function QuickComparison({ items }: QuickComparisonProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, index) => {
        const diff = item.previous > 0
          ? ((item.current - item.previous) / item.previous) * 100
          : 0;
        const isUp = diff > 0;
        const isFlat = Math.abs(diff) < 0.5;

        return (
          <GlassCard
            key={item.label}
            transition={{ delay: index * 0.08, duration: 0.35 }}
          >
            <p className="text-xs font-medium uppercase tracking-wider text-surface-500">
              {item.label}
            </p>
            <p className="mt-2 text-xl font-bold text-white">
              {formatValue(item.current, item.format)}
            </p>

            <div className="mt-3 flex items-center gap-2">
              <div
                className={cn(
                  "flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
                  isFlat
                    ? "bg-surface-700/50 text-surface-400"
                    : isUp
                    ? "bg-accent-500/10 text-accent-400"
                    : "bg-red-500/10 text-red-400"
                )}
              >
                {isFlat ? (
                  <Minus className="h-3 w-3" />
                ) : isUp ? (
                  <TrendingUp className="h-3 w-3" />
                ) : (
                  <TrendingDown className="h-3 w-3" />
                )}
                {Math.abs(diff).toFixed(1)}%
              </div>
              <span className="text-xs text-surface-600">vs last period</span>
            </div>

            {/* Sparkline bar */}
            <div className="mt-3 flex items-end gap-0.5 h-8">
              {Array.from({ length: 7 }).map((_, i) => {
                const height = 20 + Math.random() * 80;
                return (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ delay: index * 0.08 + i * 0.05, duration: 0.4 }}
                    className={cn(
                      "flex-1 rounded-sm",
                      i === 6
                        ? isUp
                          ? "bg-accent-500"
                          : "bg-red-500"
                        : "bg-white/[0.06]"
                    )}
                  />
                );
              })}
            </div>
          </GlassCard>
        );
      })}
    </div>
  );
}