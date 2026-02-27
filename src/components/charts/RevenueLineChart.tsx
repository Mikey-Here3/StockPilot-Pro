"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import type { MonthlyRevenueData } from "@/types/report.types";

interface RevenueLineChartProps {
  data: MonthlyRevenueData[];
}

interface PayloadEntry {
  dataKey: string;
  name: string;
  value: number;
  color: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: PayloadEntry[];
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="rounded-lg border border-white/[0.08] bg-surface-900/95 backdrop-blur-md p-3 shadow-xl">
      <p className="text-xs font-medium text-surface-400 mb-1">{label}</p>
      {payload.map((entry: PayloadEntry) => (
        <p key={entry.dataKey} className="text-sm font-semibold text-white">
          {entry.name}: ${entry.value?.toLocaleString()}
        </p>
      ))}
    </div>
  );
}

export function RevenueLineChart({ data }: RevenueLineChartProps) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
        <XAxis
          dataKey="month"
          tick={{ fill: "#6775a3", fontSize: 12 }}
          axisLine={{ stroke: "rgba(255,255,255,0.06)" }}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: "#6775a3", fontSize: 12 }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`}
        />
        <Tooltip content={<CustomTooltip />} />
        <Line
          type="monotone"
          dataKey="revenue"
          name="Revenue"
          stroke="#338dff"
          strokeWidth={2.5}
          dot={{ fill: "#338dff", r: 4, strokeWidth: 0 }}
          activeDot={{ r: 6, fill: "#338dff" }}
        />
        <Line
          type="monotone"
          dataKey="profit"
          name="Profit"
          stroke="#16b381"
          strokeWidth={2}
          dot={{ fill: "#16b381", r: 3, strokeWidth: 0 }}
          strokeDasharray="5 5"
        />
      </LineChart>
    </ResponsiveContainer>
  );
}