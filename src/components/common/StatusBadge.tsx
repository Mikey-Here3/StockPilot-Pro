import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { ProductStatus } from "@/types/product.types";

const STATUS_CONFIG: Record<
  ProductStatus,
  { label: string; className: string }
> = {
  in_stock: {
    label: "In Stock",
    className: "bg-accent-500/15 text-accent-400 border-accent-500/30",
  },
  low_stock: {
    label: "Low Stock",
    className: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  },
  out_of_stock: {
    label: "Out of Stock",
    className: "bg-red-500/15 text-red-400 border-red-500/30",
  },
};

interface StatusBadgeProps {
  status: ProductStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];
  return (
    <Badge
      variant="outline"
      className={cn("text-xs font-medium", config.className, className)}
    >
      {config.label}
    </Badge>
  );
}