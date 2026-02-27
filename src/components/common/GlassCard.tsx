"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  transition?: {
    delay?: number;
    duration?: number;
  };
}

export function GlassCard({
  children,
  className,
  hoverEffect = false,
  transition,
}: GlassCardProps) {
  return (
    <motion.div
      className={cn(
        hoverEffect ? "glass-card-hover" : "glass-card",
        "p-6",
        className
      )}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: transition?.duration ?? 0.4,
        delay: transition?.delay ?? 0,
        ease: "easeOut",
      }}
    >
      {children}
    </motion.div>
  );
}