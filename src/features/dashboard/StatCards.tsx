"use client";

import { motion } from "framer-motion";
import { Package, DollarSign, AlertTriangle, TrendingUp } from "lucide-react";
import { GlassCard } from "@/components/common/GlassCard";
import { AnimatedCounter } from "@/components/common/AnimatedCounter";
import type { DashboardStats } from "@/types/report.types";

interface StatCardsProps {
  stats: DashboardStats;
}

const STAT_CONFIG = [
  {
    key: "totalProducts" as const,
    label: "Total Products",
    icon: Package,
    color: "text-brand-400",
    bgColor: "bg-brand-500/10",
    prefix: "",
    decimals: 0,
  },
  {
    key: "totalStockValue" as const,
    label: "Stock Value",
    icon: DollarSign,
    color: "text-accent-400",
    bgColor: "bg-accent-500/10",
    prefix: "$",
    decimals: 0,
  },
  {
    key: "lowStockCount" as const,
    label: "Low Stock Items",
    icon: AlertTriangle,
    color: "text-amber-400",
    bgColor: "bg-amber-500/10",
    prefix: "",
    decimals: 0,
  },
  {
    key: "totalRevenue" as const,
    label: "Total Revenue",
    icon: TrendingUp,
    color: "text-purple-400",
    bgColor: "bg-purple-500/10",
    prefix: "$",
    decimals: 2,
  },
];

export function StatCards({ stats }: StatCardsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {STAT_CONFIG.map((config, index) => (
        <GlassCard
          key={config.key}
          transition={{ delay: index * 0.1, duration: 0.4 }}
          className="relative overflow-hidden"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-surface-400">{config.label}</p>
              <div className="mt-2 text-2xl font-bold text-white">
                <AnimatedCounter
                  value={stats[config.key]}
                  prefix={config.prefix}
                  decimals={config.decimals}
                />
              </div>
            </div>
            <div className={`rounded-xl p-3 ${config.bgColor}`}>
              <config.icon className={`h-5 w-5 ${config.color}`} />
            </div>
          </div>
          {/* Decorative gradient */}
          <div
            className={`absolute -bottom-6 -right-6 h-24 w-24 rounded-full ${config.bgColor} blur-2xl opacity-50`}
          />
        </GlassCard>
      ))}
    </div>
  );
}