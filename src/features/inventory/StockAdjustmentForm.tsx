"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useInventoryStore } from "@/store/useInventoryStore";
import { useProductStore } from "@/store/useProductStore";
import type {
  StockAdjustmentFormData,
  AdjustmentType,
  AdjustmentReason,
} from "@/types/inventory.types";

const ADJUSTMENT_TYPES: { value: AdjustmentType; label: string }[] = [
  { value: "add", label: "Add Stock" },
  { value: "remove", label: "Remove Stock" },
  { value: "set", label: "Set Quantity" },
];

const ADJUSTMENT_REASONS: { value: AdjustmentReason; label: string }[] = [
  { value: "purchase_order", label: "Purchase Order" },
  { value: "return", label: "Customer Return" },
  { value: "damage", label: "Damaged Goods" },
  { value: "correction", label: "Inventory Correction" },
  { value: "theft", label: "Theft / Shrinkage" },
  { value: "other", label: "Other" },
];

interface StockAdjustmentFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export function StockAdjustmentForm({ isOpen, onClose }: StockAdjustmentFormProps) {
  const { addAdjustment } = useInventoryStore();
  const { products, loadProducts } = useProductStore();

  const [formData, setFormData] = useState<StockAdjustmentFormData>({
    productId: "",
    type: "add",
    quantity: 0,
    reason: "purchase_order",
    notes: "",
  });

  const selectedProduct = products.find((p) => p.id === formData.productId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.productId || formData.quantity <= 0) return;

    addAdjustment(formData);
    loadProducts();

    setFormData({
      productId: "",
      type: "add",
      quantity: 0,
      reason: "purchase_order",
      notes: "",
    });
    onClose();
  };

  const inputClass =
    "bg-white/[0.03] border-white/[0.08] text-white placeholder:text-surface-600 focus:border-brand-500/50";

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-surface-900 border-white/[0.08] text-white sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Adjust Stock</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label className="text-surface-300">Product</Label>
            <Select
              value={formData.productId}
              onValueChange={(v) =>
                setFormData((d) => ({ ...d, productId: v }))
              }
            >
              <SelectTrigger className={inputClass}>
                <SelectValue placeholder="Select a product" />
              </SelectTrigger>
              <SelectContent className="bg-surface-900 border-white/[0.08] max-h-60">
                {products.map((product) => (
                  <SelectItem key={product.id} value={product.id}>
                    <div className="flex items-center justify-between w-full">
                      <span>{product.name}</span>
                      <span className="ml-4 text-xs text-surface-500">
                        Qty: {product.quantity}
                      </span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {selectedProduct && (
            <div className="rounded-lg bg-white/[0.02] border border-white/[0.05] p-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-surface-400">Current Stock</span>
                <span className="font-semibold text-white">
                  {selectedProduct.quantity} units
                </span>
              </div>
              <div className="flex items-center justify-between text-sm mt-1">
                <span className="text-surface-400">Low Threshold</span>
                <span className="text-surface-300">
                  {selectedProduct.lowStockThreshold} units
                </span>
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-surface-300">Adjustment Type</Label>
              <Select
                value={formData.type}
                onValueChange={(v) =>
                  setFormData((d) => ({ ...d, type: v as AdjustmentType }))
                }
              >
                <SelectTrigger className={inputClass}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-surface-900 border-white/[0.08]">
                  {ADJUSTMENT_TYPES.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-surface-300">Quantity</Label>
              <Input
                type="number"
                min="1"
                value={formData.quantity || ""}
                onChange={(e) =>
                  setFormData((d) => ({
                    ...d,
                    quantity: parseInt(e.target.value, 10) || 0,
                  }))
                }
                required
                className={inputClass}
                placeholder="0"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-surface-300">Reason</Label>
            <Select
              value={formData.reason}
              onValueChange={(v) =>
                setFormData((d) => ({ ...d, reason: v as AdjustmentReason }))
              }
            >
              <SelectTrigger className={inputClass}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-surface-900 border-white/[0.08]">
                {ADJUSTMENT_REASONS.map((reason) => (
                  <SelectItem key={reason.value} value={reason.value}>
                    {reason.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-surface-300">Notes (optional)</Label>
            <textarea
              value={formData.notes}
              onChange={(e) =>
                setFormData((d) => ({ ...d, notes: e.target.value }))
              }
              rows={2}
              className={`w-full rounded-md px-3 py-2 text-sm resize-none border ${inputClass}`}
              placeholder="Additional notes about this adjustment..."
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="ghost"
              onClick={onClose}
              className="text-surface-400"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-brand-600 hover:bg-brand-700 text-white"
              disabled={!formData.productId || formData.quantity <= 0}
            >
              Apply Adjustment
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}