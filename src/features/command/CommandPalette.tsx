"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  LayoutDashboard,
  Package,
  Warehouse,
  ShoppingCart,
  BarChart3,
  Settings,
  type LucideIcon,
} from "lucide-react";
import { useProductStore } from "@/store/useProductStore";
import { cn } from "@/lib/utils";

interface CommandItem {
  id: string;
  label: string;
  sublabel?: string;
  icon: LucideIcon;
  action: () => void;
  category: string;
}

export function CommandPalette() {
  const router = useRouter();
  const { products } = useProductStore();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
        setQuery("");
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const items = useMemo<CommandItem[]>(() => {
    const nav: CommandItem[] = [
      {
        id: "nav-dashboard",
        label: "Dashboard",
        icon: LayoutDashboard,
        action: () => router.push("/dashboard"),
        category: "Navigation",
      },
      {
        id: "nav-products",
        label: "Products",
        icon: Package,
        action: () => router.push("/dashboard/products"),
        category: "Navigation",
      },
      {
        id: "nav-inventory",
        label: "Inventory",
        icon: Warehouse,
        action: () => router.push("/dashboard/inventory"),
        category: "Navigation",
      },
      {
        id: "nav-sales",
        label: "Sales",
        icon: ShoppingCart,
        action: () => router.push("/dashboard/sales"),
        category: "Navigation",
      },
      {
        id: "nav-reports",
        label: "Reports",
        icon: BarChart3,
        action: () => router.push("/dashboard/reports"),
        category: "Navigation",
      },
      {
        id: "nav-settings",
        label: "Settings",
        icon: Settings,
        action: () => router.push("/dashboard/settings"),
        category: "Navigation",
      },
    ];

    const productItems: CommandItem[] = products.slice(0, 20).map((p) => ({
      id: `product-${p.id}`,
      label: p.name,
      sublabel: `${p.sku} · $${p.price.toFixed(2)} · ${p.quantity} in stock`,
      icon: Package,
      action: () => router.push("/dashboard/products"),
      category: "Products",
    }));

    return [...nav, ...productItems];
  }, [products, router]);

  const filtered = useMemo(() => {
    if (!query.trim()) return items.slice(0, 10);
    const lower = query.toLowerCase();
    return items
      .filter(
        (item) =>
          item.label.toLowerCase().includes(lower) ||
          (item.sublabel?.toLowerCase().includes(lower) ?? false)
      )
      .slice(0, 10);
  }, [items, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleSelect = useCallback(
    (item: CommandItem) => {
      item.action();
      setIsOpen(false);
    },
    []
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => Math.min(prev + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === "Enter") {
      const item = filtered[selectedIndex];
      if (item) {
        handleSelect(item);
      }
    }
  };

  // Build grouped items with flat indices
  const groupedWithIndices = useMemo(() => {
    const groups: {
      category: string;
      items: { item: CommandItem; flatIndex: number }[];
    }[] = [];
    const categoryMap = new Map<
      string,
      { item: CommandItem; flatIndex: number }[]
    >();

    let idx = 0;
    for (const item of filtered) {
      if (!categoryMap.has(item.category)) {
        categoryMap.set(item.category, []);
      }
      categoryMap.get(item.category)!.push({ item, flatIndex: idx });
      idx++;
    }

    for (const [category, categoryItems] of categoryMap) {
      groups.push({ category, items: categoryItems });
    }

    return groups;
  }, [filtered]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -20 }}
            transition={{ type: "spring", damping: 30, stiffness: 400 }}
            className="fixed top-[20%] left-1/2 -translate-x-1/2 z-[61] w-full max-w-lg px-4"
          >
            <div className="rounded-xl border border-white/[0.08] bg-surface-900/98 backdrop-blur-2xl shadow-2xl overflow-hidden">
              {/* Search input */}
              <div className="flex items-center gap-3 border-b border-white/[0.06] px-4 py-3">
                <Search className="h-5 w-5 text-surface-400 shrink-0" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  autoFocus
                  placeholder="Search commands and products..."
                  className="flex-1 bg-transparent text-white placeholder:text-surface-500 text-sm outline-none"
                />
                <kbd className="hidden sm:inline-flex h-5 items-center rounded bg-white/[0.06] border border-white/[0.1] px-1.5 text-[10px] text-surface-500">
                  ESC
                </kbd>
              </div>

              {/* Results */}
              <div className="max-h-80 overflow-y-auto py-2">
                {filtered.length === 0 ? (
                  <p className="px-4 py-8 text-center text-sm text-surface-500">
                    No results found for &ldquo;{query}&rdquo;
                  </p>
                ) : (
                  groupedWithIndices.map((group) => (
                    <div key={group.category}>
                      <p className="px-4 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-surface-600">
                        {group.category}
                      </p>
                      {group.items.map(({ item, flatIndex }) => {
                        const isSelected = flatIndex === selectedIndex;
                        return (
                          <button
                            key={item.id}
                            onClick={() => handleSelect(item)}
                            onMouseEnter={() => setSelectedIndex(flatIndex)}
                            className={cn(
                              "flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors",
                              isSelected
                                ? "bg-brand-600/10 text-white"
                                : "text-surface-300 hover:bg-white/[0.03]"
                            )}
                          >
                            <item.icon
                              className={cn(
                                "h-4 w-4 shrink-0",
                                isSelected ? "text-brand-400" : "text-surface-500"
                              )}
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium truncate">
                                {item.label}
                              </p>
                              {item.sublabel && (
                                <p className="text-xs text-surface-500 truncate">
                                  {item.sublabel}
                                </p>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  ))
                )}
              </div>

              {/* Footer */}
              <div className="border-t border-white/[0.06] px-4 py-2.5 flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <kbd className="h-5 min-w-[20px] flex items-center justify-center rounded bg-white/[0.06] border border-white/[0.1] px-1 text-[10px] text-surface-500">
                    ↑↓
                  </kbd>
                  <span className="text-[10px] text-surface-600">Navigate</span>
                </div>
                <div className="flex items-center gap-1">
                  <kbd className="h-5 min-w-[20px] flex items-center justify-center rounded bg-white/[0.06] border border-white/[0.1] px-1 text-[10px] text-surface-500">
                    ↵
                  </kbd>
                  <span className="text-[10px] text-surface-600">Select</span>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}