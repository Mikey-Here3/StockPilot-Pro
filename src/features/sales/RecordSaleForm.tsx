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
import { AlertCircle } from "lucide-react";
import { useSalesStore } from "@/store/useSalesStore";
import { useProductStore } from "@/store/useProductStore";
import type { SaleFormData } from "@/types/sales.types";

export function RecordSaleForm() {
  const { isFormOpen, setFormOpen, recordSale } = useSalesStore();
  const { products, loadProducts } = useProductStore();
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState<SaleFormData>({
    productId: "",
    quantity: 1,
    customerName: "",
  });

  const selectedProduct = products.find((p) => p.id === formData.productId);
  const subtotal = selectedProduct
    ? selectedProduct.price * formData.quantity
    : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.productId) {
      setError("Please select a product");
      return;
    }

    if (selectedProduct && formData.quantity > selectedProduct.quantity) {
      setError(
        `Insufficient stock. Only ${selectedProduct.quantity} units available.`
      );
      return;
    }

    const success = recordSale(formData);
    if (success) {
      loadProducts();
      setFormData({ productId: "", quantity: 1, customerName: "" });
      setFormOpen(false);
    } else {
      setError("Failed to record sale. Please try again.");
    }
  };

  const inputClass =
    "bg-white/[0.03] border-white/[0.08] text-white placeholder:text-surface-600 focus:border-brand-500/50";

  return (
    <Dialog open={isFormOpen} onOpenChange={setFormOpen}>
      <DialogContent className="bg-surface-900 border-white/[0.08] text-white sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Record Sale</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          {error && (
            <div className="flex items-center gap-2 rounded-lg bg-red-500/10 border border-red-500/20 px-4 py-3">
              <AlertCircle className="h-4 w-4 text-red-400 flex-shrink-0" />
              <p className="text-sm text-red-400">{error}</p>
            </div>
          )}

          <div className="space-y-2">
            <Label className="text-surface-300">Customer Name</Label>
            <Input
              value={formData.customerName}
              onChange={(e) =>
                setFormData((d) => ({ ...d, customerName: e.target.value }))
              }
              required
              className={inputClass}
              placeholder="e.g., John Smith"
            />
          </div>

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
                {products
                  .filter((p) => p.quantity > 0)
                  .map((product) => (
                    <SelectItem key={product.id} value={product.id}>
                      <div className="flex items-center justify-between w-full">
                        <span>{product.name}</span>
                        <span className="ml-4 text-xs text-surface-500">
                          ${product.price.toFixed(2)} · {product.quantity} left
                        </span>
                      </div>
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
              max={selectedProduct?.quantity ?? 999}
              value={formData.quantity}
              onChange={(e) =>
                setFormData((d) => ({
                  ...d,
                  quantity: parseInt(e.target.value, 10) || 1,
                }))
              }
              required
              className={inputClass}
            />
          </div>

          {selectedProduct && (
            <div className="rounded-lg bg-white/[0.02] border border-white/[0.05] p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-surface-400">Subtotal</span>
                <span className="text-surface-300">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-surface-400">Tax (8%)</span>
                <span className="text-surface-300">${tax.toFixed(2)}</span>
              </div>
              <div className="border-t border-white/[0.06] pt-2 flex justify-between text-sm">
                <span className="font-medium text-white">Total</span>
                <span className="font-bold text-white">${total.toFixed(2)}</span>
              </div>
            </div>
          )}

          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setFormOpen(false)}
              className="text-surface-400"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-accent-600 hover:bg-accent-700 text-white"
              disabled={!formData.productId}
            >
              Complete Sale
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}