"use client";

import { Sun, Moon } from "lucide-react";
import { Label } from "@/components/ui/label";
import { useSettingsStore } from "@/store/useSettingsStore";
import { cn } from "@/lib/utils";

export function ThemeToggle() {
  const { theme, setTheme } = useSettingsStore();

  const options = [
    { value: "dark" as const, label: "Dark", icon: Moon },
    { value: "light" as const, label: "Light", icon: Sun },
  ];

  return (
    <div className="space-y-2">
      <Label className="text-surface-300">Theme</Label>
      <div className="flex gap-3">
        {options.map((option) => (
          <button
            key={option.value}
            onClick={() => setTheme(option.value)}
            className={cn(
              "flex items-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium transition-all",
              theme === option.value
                ? "border-brand-500/40 bg-brand-500/10 text-brand-400"
                : "border-white/[0.06] bg-white/[0.02] text-surface-400 hover:bg-white/[0.04]"
            )}
          >
            <option.icon className="h-4 w-4" />
            {option.label}
          </button>
        ))}
      </div>
      <p className="text-xs text-surface-500">
        Theme preference is saved to your browser. Light mode is a preview — the
        app is optimized for dark mode.
      </p>
    </div>
  );
}