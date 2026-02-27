"use client";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";
import type { CategoryDistribution } from "@/types/report.types";
import { CATEGORY_COLORS } from "@/constants/categories";
import type { ProductCategory } from "@/types/product.types";

interface CategoryPieChartProps {
  data: CategoryDistribution[];
}

interface PiePayloadEntry {
  name: string;
  value: number;
  count: number;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: { name: string; value: number; payload: PiePayloadEntry }[];
}

function CustomTooltip({ active, payload }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  const entry = payload[0];
  if (!entry) return null;
  return (
    <div className="rounded-lg border border-white/[0.08] bg-surface-900/95 backdrop-blur-md p-3 shadow-xl">
      <p className="text-sm font-semibold text-white capitalize">{entry.name}</p>
      <p className="text-xs text-surface-400">
        {entry.payload.count} products &middot; ${entry.value?.toLocaleString()}
      </p>
    </div>
  );
}

export function CategoryPieChart({ data }: CategoryPieChartProps) {
  return (
    <div className="flex flex-col sm:flex-row items-center gap-6">
      <ResponsiveContainer width="100%" height={250} className="max-w-[250px]">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="category"
            cx="50%"
            cy="50%"
            outerRadius={100}
            innerRadius={60}
            paddingAngle={2}
            strokeWidth={0}
          >
            {data.map((entry) => (
              <Cell
                key={entry.category}
                fill={
                  CATEGORY_COLORS[entry.category as ProductCategory] ?? "#6775a3"
                }
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      <div className="flex flex-wrap gap-3">
        {data.map((entry) => (
          <div key={entry.category} className="flex items-center gap-2">
            <div
              className="h-3 w-3 rounded-full"
              style={{
                backgroundColor:
                  CATEGORY_COLORS[entry.category as ProductCategory] ?? "#6775a3",
              }}
            />
            <span className="text-xs text-surface-400 capitalize">
              {entry.category}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
