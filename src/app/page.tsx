"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Box,
  ArrowRight,
  BarChart3,
  Package,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const FEATURES = [
  {
    icon: Package,
    title: "Product Management",
    description: "Full CRUD operations with search, filter, sort, and pagination.",
  },
  {
    icon: BarChart3,
    title: "Real-time Analytics",
    description: "Interactive charts for revenue tracking and category distribution.",
  },
  {
    icon: ShieldCheck,
    title: "Inventory Control",
    description: "Stock adjustments, threshold alerts, and complete audit history.",
  },
  {
    icon: Zap,
    title: "Sales Tracking",
    description: "Record sales with automatic stock reduction and full history.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-surface">
      {/* Nav */}
      <nav className="border-b border-white/[0.06] bg-surface-950/60 backdrop-blur-xl sticky top-0 z-50">
        <div className="mx-auto max-w-6xl flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600">
              <Box className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">
              StockPilot <span className="text-brand-400">Pro</span>
            </span>
          </div>
          <Link href="/login">
            <Button variant="outline" className="border-white/[0.1] text-white hover:bg-white/[0.05]">
              Sign In
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-600/10 via-transparent to-transparent" />
        <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-brand-600/5 blur-3xl" />
        <div className="absolute top-1/3 right-1/4 h-72 w-72 rounded-full bg-accent-500/5 blur-3xl" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto max-w-4xl px-6 pt-24 pb-20 text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-500/20 
                          bg-brand-500/10 px-4 py-1.5 mb-8">
            <Zap className="h-3.5 w-3.5 text-brand-400" />
            <span className="text-xs font-medium text-brand-300">
              Enterprise Inventory Management
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Manage inventory with{" "}
            <span className="gradient-text">precision and clarity</span>
          </h1>

          <p className="mt-6 text-lg text-surface-400 max-w-2xl mx-auto leading-relaxed">
            StockPilot Pro provides a complete inventory management solution with real-time 
            analytics, stock tracking, sales management, and comprehensive reporting — all 
            in a beautiful dark interface.
          </p>

          <div className="mt-10 flex items-center justify-center gap-4">
            <Link href="/login">
              <Button size="lg" className="bg-brand-600 hover:bg-brand-700 text-white h-12 px-8">
                Get Started <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/login">
              <Button
                size="lg"
                variant="outline"
                className="border-white/[0.1] text-white hover:bg-white/[0.05] h-12 px-8"
              >
                View Demo
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {FEATURES.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="glass-card-hover p-6 group"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl 
                              bg-brand-600/10 text-brand-400 group-hover:bg-brand-600/20 transition-colors">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">{feature.title}</h3>
              <p className="mt-2 text-sm text-surface-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] px-6 py-8">
        <div className="mx-auto max-w-6xl flex items-center justify-between">
          <p className="text-sm text-surface-500">
            © 2025 StockPilot Pro. Built with Next.js, TypeScript, and TailwindCSS.
          </p>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-accent-500 animate-pulse" />
            <span className="text-xs text-surface-500">All systems operational</span>
          </div>
        </div>
      </footer>
    </div>
  );
}