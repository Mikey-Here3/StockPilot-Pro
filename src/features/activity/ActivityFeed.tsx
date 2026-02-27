"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { formatDistanceToNow } from "date-fns";
import {
  ShoppingCart,
  Warehouse,
  Settings,
  LogIn,
  LogOut,
  Trash2,
  Pencil,
  Plus,
  type LucideIcon,
} from "lucide-react";
import { EmptyState } from "@/components/common/EmptyState";
import { useActivityStore } from "@/store/useActivityStore";
import type { ActivityAction } from "@/types/activity.types";
import { cn } from "@/lib/utils";

const ACTION_CONFIG: Record<
  ActivityAction,
  { icon: LucideIcon; color: string; bgColor: string }
> = {
  product_created: {
    icon: Plus,
    color: "text-accent-400",
    bgColor: "bg-accent-500/10",
  },
  product_updated: {
    icon: Pencil,
    color: "text-brand-400",
    bgColor: "bg-brand-500/10",
  },
  product_deleted: {
    icon: Trash2,
    color: "text-red-400",
    bgColor: "bg-red-500/10",
  },
  stock_adjusted: {
    icon: Warehouse,
    color: "text-purple-400",
    bgColor: "bg-purple-500/10",
  },
  sale_recorded: {
    icon: ShoppingCart,
    color: "text-amber-400",
    bgColor: "bg-amber-500/10",
  },
  settings_updated: {
    icon: Settings,
    color: "text-surface-300",
    bgColor: "bg-white/[0.05]",
  },
  login: {
    icon: LogIn,
    color: "text-accent-400",
    bgColor: "bg-accent-500/10",
  },
  logout: {
    icon: LogOut,
    color: "text-surface-400",
    bgColor: "bg-white/[0.05]",
  },
};

export function ActivityFeed() {
  const { entries, loadEntries } = useActivityStore();

  useEffect(() => {
    loadEntries();
  }, [loadEntries]);

  if (entries.length === 0) {
    return (
      <EmptyState
        title="No recent activity"
        description="Actions you take across the system will be logged here."
      />
    );
  }

  return (
    <div className="space-y-1">
      {entries.slice(0, 15).map((entry, index) => {
        const config = ACTION_CONFIG[entry.action];
        const Icon = config.icon;
        const timeAgo = formatDistanceToNow(new Date(entry.createdAt), {
          addSuffix: true,
        });

        return (
          <motion.div
            key={entry.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.03 }}
            className="flex items-start gap-3 rounded-lg px-3 py-3 transition-colors hover:bg-white/[0.02]"
          >
            <div className={cn("rounded-lg p-2 mt-0.5 shrink-0", config.bgColor)}>
              <Icon className={cn("h-3.5 w-3.5", config.color)} />
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-sm text-surface-300 leading-snug">
                {entry.description}
              </p>
              <p className="text-xs text-surface-600 mt-0.5">{timeAgo}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}