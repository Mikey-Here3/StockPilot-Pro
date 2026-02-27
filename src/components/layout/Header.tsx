"use client";

import { Bell, Menu, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/useAuthStore";
import { useInventoryStore } from "@/store/useInventoryStore";

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const user = useAuthStore((s) => s.user);
  const alertCount = useInventoryStore((s) => s.alerts.length);

  return (
    <header
      className="sticky top-0 z-30 flex h-16 items-center justify-between border-b
                  border-white/[0.06] bg-surface-950/60 backdrop-blur-xl px-4 lg:px-8"
    >
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={onMenuClick}
          className="lg:hidden text-surface-400"
        >
          <Menu className="h-5 w-5" />
        </Button>

        <button
          onClick={() => {
            window.dispatchEvent(
              new KeyboardEvent("keydown", { key: "k", metaKey: true })
            );
          }}
          className="hidden lg:flex items-center gap-2 rounded-lg border border-white/[0.06]
                     bg-white/[0.02] px-3 py-1.5 text-sm text-surface-500 hover:bg-white/[0.04]
                     transition-colors cursor-pointer"
        >
          <Search className="h-3.5 w-3.5" />
          <span>Search...</span>
          <kbd className="ml-4 inline-flex h-5 items-center rounded bg-white/[0.06] border
                          border-white/[0.1] px-1.5 text-[10px] font-medium text-surface-500">
            Ctrl+K
          </kbd>
        </button>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="relative text-surface-400">
          <Bell className="h-5 w-5" />
          {alertCount > 0 && (
            <span
              className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-red-500
                          text-[10px] font-bold text-white flex items-center justify-center"
            >
              {alertCount}
            </span>
          )}
        </Button>

        <div className="flex items-center gap-3 ml-2">
          <div className="h-8 w-8 rounded-full bg-brand-600 flex items-center justify-center">
            <span className="text-xs font-bold text-white">
              {user?.name?.charAt(0) ?? "A"}
            </span>
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-white">{user?.name ?? "Admin"}</p>
            <p className="text-xs text-surface-500">{user?.role ?? "admin"}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
