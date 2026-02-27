"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, AlertCircle, AlertTriangle, Info } from "lucide-react";
import { useToastStore, type ToastVariant } from "@/hooks/useToast";
import { cn } from "@/lib/utils";

const VARIANT_CONFIG: Record<
  ToastVariant,
  { icon: React.ElementType; className: string; iconClass: string }
> = {
  success: {
    icon: CheckCircle2,
    className: "border-accent-500/30 bg-accent-500/5",
    iconClass: "text-accent-400",
  },
  error: {
    icon: AlertCircle,
    className: "border-red-500/30 bg-red-500/5",
    iconClass: "text-red-400",
  },
  warning: {
    icon: AlertTriangle,
    className: "border-amber-500/30 bg-amber-500/5",
    iconClass: "text-amber-400",
  },
  info: {
    icon: Info,
    className: "border-brand-500/30 bg-brand-500/5",
    iconClass: "text-brand-400",
  },
};

export function ToastContainer() {
  const { toasts, removeToast } = useToastStore();

  return (
    <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 w-full max-w-sm">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => {
          const config = VARIANT_CONFIG[toast.variant];
          const Icon = config.icon;

          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, x: 50, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 50, scale: 0.95 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className={cn(
                "rounded-lg border backdrop-blur-xl shadow-2xl p-4",
                "bg-surface-900/95",
                config.className
              )}
            >
              <div className="flex items-start gap-3">
                <Icon className={cn("h-5 w-5 mt-0.5 shrink-0", config.iconClass)} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white">{toast.title}</p>
                  {toast.description && (
                    <p className="text-xs text-surface-400 mt-0.5">
                      {toast.description}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => removeToast(toast.id)}
                  className="text-surface-500 hover:text-white transition-colors shrink-0"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}