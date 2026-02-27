"use client";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Pencil, Trash2, Package, DollarSign, BarChart3 } from "lucide-react";
import type { Product } from "@/types/product.types";
import { format } from "date-fns";
import { PRODUCT_CATEGORIES } from "@/constants/categories";
import { cn } from "@/lib/utils";

interface ProductDetailDrawerProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onEdit: (product: Product) => void;
  onDelete: (productId: string) => void;
}

export function ProductDetailDrawer({
  product,
  isOpen,
  onClose,
  onEdit,
  onDelete,
}: ProductDetailDrawerProps) {
  if (!product) return null;

  const profitMargin =
    product.price > 0
      ? ((product.price - product.costPrice) / product.price) * 100
      : 0;
  const stockValue = product.price * product.quantity;
  const categoryLabel =
    PRODUCT_CATEGORIES.find((c) => c.value === product.category)?.label ??
    product.category;

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="bg-surface-900 border-white/[0.06] text-white w-full sm:max-w-md overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="text-white text-left">Product Details</SheetTitle>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          {/* Header */}
          <div>
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold text-white leading-tight">
                  {product.name}
                </h2>
                <p className="text-sm text-surface-500 font-mono mt-1">
                  {product.sku}
                </p>
              </div>
              <StatusBadge status={product.status} />
            </div>

            <div className="flex items-center gap-2 mt-3">
              <Badge
                variant="outline"
                className="bg-white/[0.03] border-white/[0.08] text-surface-300 capitalize"
              >
                {categoryLabel}
              </Badge>
            </div>
          </div>

          <Separator className="bg-white/[0.06]" />

          {/* Stats cards */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-white/[0.02] border border-white/[0.05] p-4">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="h-4 w-4 text-accent-400" />
                <span className="text-xs text-surface-400">Selling Price</span>
              </div>
              <p className="text-lg font-bold text-white">
                ${product.price.toFixed(2)}
              </p>
            </div>

            <div className="rounded-lg bg-white/[0.02] border border-white/[0.05] p-4">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="h-4 w-4 text-surface-400" />
                <span className="text-xs text-surface-400">Cost Price</span>
              </div>
              <p className="text-lg font-bold text-white">
                ${product.costPrice.toFixed(2)}
              </p>
            </div>

            <div className="rounded-lg bg-white/[0.02] border border-white/[0.05] p-4">
              <div className="flex items-center gap-2 mb-2">
                <Package className="h-4 w-4 text-brand-400" />
                <span className="text-xs text-surface-400">In Stock</span>
              </div>
              <p className="text-lg font-bold text-white">
                {product.quantity}{" "}
                <span className="text-xs font-normal text-surface-500">units</span>
              </p>
            </div>

            <div className="rounded-lg bg-white/[0.02] border border-white/[0.05] p-4">
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 className="h-4 w-4 text-purple-400" />
                <span className="text-xs text-surface-400">Profit Margin</span>
              </div>
              <p
                className={cn(
                  "text-lg font-bold",
                  profitMargin > 30
                    ? "text-accent-400"
                    : profitMargin > 15
                    ? "text-amber-400"
                    : "text-red-400"
                )}
              >
                {profitMargin.toFixed(1)}%
              </p>
            </div>
          </div>

          {/* Additional details */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-surface-300">Details</h3>

            <div className="rounded-lg bg-white/[0.02] border border-white/[0.05] divide-y divide-white/[0.04]">
              <div className="flex justify-between px-4 py-3">
                <span className="text-sm text-surface-400">Stock Value</span>
                <span className="text-sm font-medium text-white">
                  ${stockValue.toLocaleString("en-US", { maximumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between px-4 py-3">
                <span className="text-sm text-surface-400">Low Stock Threshold</span>
                <span className="text-sm font-medium text-white">
                  {product.lowStockThreshold} units
                </span>
              </div>
              <div className="flex justify-between px-4 py-3">
                <span className="text-sm text-surface-400">Created</span>
                <span className="text-sm text-surface-300">
                  {format(new Date(product.createdAt), "MMM d, yyyy")}
                </span>
              </div>
              <div className="flex justify-between px-4 py-3">
                <span className="text-sm text-surface-400">Last Updated</span>
                <span className="text-sm text-surface-300">
                  {format(new Date(product.updatedAt), "MMM d, yyyy 'at' h:mm a")}
                </span>
              </div>
            </div>
          </div>

          {/* Description */}
          {product.description && (
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-surface-300">Description</h3>
              <p className="text-sm text-surface-400 leading-relaxed">
                {product.description}
              </p>
            </div>
          )}

          <Separator className="bg-white/[0.06]" />

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              onClick={() => {
                onEdit(product);
                onClose();
              }}
              className="flex-1 bg-brand-600 hover:bg-brand-700 text-white"
            >
              <Pencil className="mr-2 h-4 w-4" />
              Edit Product
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                onDelete(product.id);
                onClose();
              }}
              className="border-red-500/30 text-red-400 hover:bg-red-500/10 hover:text-red-300"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}