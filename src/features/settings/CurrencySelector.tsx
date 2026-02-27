"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { CURRENCIES } from "@/constants/currencies";
import { useSettingsStore } from "@/store/useSettingsStore";
import type { Currency } from "@/types/settings.types";

export function CurrencySelector() {
  const { currency, setCurrency } = useSettingsStore();

  return (
    <div className="space-y-2">
      <Label className="text-surface-300">Currency</Label>
      <Select
        value={currency}
        onValueChange={(v) => setCurrency(v as Currency)}
      >
        <SelectTrigger className="w-full sm:w-64 bg-white/[0.03] border-white/[0.08] text-white">
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="bg-surface-900 border-white/[0.08]">
          {CURRENCIES.map((cur) => (
            <SelectItem key={cur.value} value={cur.value}>
              {cur.symbol} {cur.label} ({cur.value})
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <p className="text-xs text-surface-500">
        This affects how prices are displayed throughout the application.
      </p>
    </div>
  );
}