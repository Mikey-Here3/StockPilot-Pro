"use client";

import { useState, useEffect } from "react";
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
import { PRODUCT_CATEGORIES } from "@/constants/categories";
import { useProductStore } from "@/store/useProductStore";
import { validateProductForm, type ValidationError } from "@/utils/validators";
import type { ProductFormData, ProductCategory } from "@/types/product.types";
import { cn } from "@/lib/utils";

export function ProductForm() {
  const {
    isFormOpen,
    setFormOpen,
    selectedProduct,
    addProduct,
    updateProduct,
  } = useProductStore();

  const [formData, setFormData] = useState<ProductFormData>({
    name: "",
    sku: "",
    category: "electronics",
    price: 0,
    costPrice: 0,
    quantity: 0,
    lowStockThreshold: 10,
    description: "",
  });

  const [errors, setErrors] = useState<ValidationError[]>([]);
  const [touched, setTouched] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (selectedProduct) {
      setFormData({
        name: selectedProduct.name,
        sku: selectedProduct.sku,
        category: selectedProduct.category,
        price: selectedProduct.price,
        costPrice: selectedProduct.costPrice,
        quantity: selectedProduct.quantity,
        lowStockThreshold: selectedProduct.lowStockThreshold,
        description: selectedProduct.description,
      });
    } else {
      setFormData({
        name: "",
        sku: "",
        category: "electronics",
        price: 0,
        costPrice: 0,
        quantity: 0,
        lowStockThreshold: 10,
        description: "",
      });
    }
    setErrors([]);
    setTouched(new Set());
  }, [selectedProduct, isFormOpen]);

  const getFieldError = (field: string): string | undefined => {
    if (!touched.has(field)) return undefined;
    return errors.find((e) => e.field === field)?.message;
  };

  const handleBlur = (field: string) => {
    setTouched((prev) => new Set(prev).add(field));
    const result = validateProductForm(formData);
    setErrors(result.errors);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const allFields = new Set([
      "name", "sku", "price", "costPrice", "quantity",
      "lowStockThreshold", "description",
    ]);
    setTouched(allFields);

    const result = validateProductForm(formData);
    setErrors(result.errors);

    if (!result.isValid) return;

    if (selectedProduct) {
      updateProduct(selectedProduct.id, formData);
    } else {
      addProduct(formData);
    }
    setFormOpen(false);
  };

  const inputClass =
    "bg-white/[0.03] border-white/[0.08] text-white placeholder:text-surface-600 focus:border-brand-500/50";
  const errorInputClass = "border-red-500/50 focus:border-red-500/70";

  return (
    <Dialog open={isFormOpen} onOpenChange={setFormOpen}>
      <DialogContent className="bg-surface-900 border-white/[0.08] text-white sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {selectedProduct ? "Edit Product" : "Add New Product"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-surface-300">Product Name *</Label>
              <Input
                value={formData.name}
                onChange={(e) =>
                  setFormData((d) => ({ ...d, name: e.target.value }))
                }
                onBlur={() => handleBlur("name")}
                className={cn(inputClass, getFieldError("name") && errorInputClass)}
                placeholder="e.g., Wireless Mouse"
              />
              {getFieldError("name") && (
                <p className="text-xs text-red-400 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {getFieldError("name")}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label className="text-surface-300">SKU *</Label>
              <Input
                value={formData.sku}
                onChange={(e) =>
                  setFormData((d) => ({ ...d, sku: e.target.value.toUpperCase() }))
                }
                onBlur={() => handleBlur("sku")}
                className={cn(inputClass, getFieldError("sku") && errorInputClass)}
                placeholder="e.g., WM-001"
              />
              {getFieldError("sku") && (
                <p className="text-xs text-red-400 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {getFieldError("sku")}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-surface-300">Category</Label>
            <Select
              value={formData.category}
              onValueChange={(v) =>
                setFormData((d) => ({ ...d, category: v as ProductCategory }))
              }
            >
              <SelectTrigger className={inputClass}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-surface-900 border-white/[0.08]">
                {PRODUCT_CATEGORIES.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-surface-300">Selling Price *</Label>
              <Input
                type="number"
                step="0.01"
                min="0"
                value={formData.price || ""}
                onChange={(e) =>
                  setFormData((d) => ({ ...d, price: parseFloat(e.target.value) || 0 }))
                }
                onBlur={() => handleBlur("price")}
                className={cn(inputClass, getFieldError("price") && errorInputClass)}
              />
              {getFieldError("price") && (
                <p className="text-xs text-red-400 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {getFieldError("price")}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label className="text-surface-300">Cost Price *</Label>
              <Input
                type="number"
                step="0.01"
                min="0"
                value={formData.costPrice || ""}
                onChange={(e) =>
                  setFormData((d) => ({
                    ...d,
                    costPrice: parseFloat(e.target.value) || 0,
                  }))
                }
                onBlur={() => handleBlur("costPrice")}
                className={cn(inputClass, getFieldError("costPrice") && errorInputClass)}
              />
              {getFieldError("costPrice") && (
                <p className="text-xs text-red-400 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {getFieldError("costPrice")}
                </p>
              )}
            </div>
          </div>

          {/* Profit margin indicator */}
          {formData.price > 0 && formData.costPrice > 0 && (
            <div className="rounded-lg bg-white/[0.02] border border-white/[0.05] px-4 py-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-surface-400">Profit Margin</span>
                <span
                  className={cn(
                    "font-semibold",
                    ((formData.price - formData.costPrice) / formData.price) * 100 > 30
                      ? "text-accent-400"
                      : ((formData.price - formData.costPrice) / formData.price) * 100 > 15
                      ? "text-amber-400"
                      : "text-red-400"
                  )}
                >
                  {(((formData.price - formData.costPrice) / formData.price) * 100).toFixed(1)}%
                  {" "}(${(formData.price - formData.costPrice).toFixed(2)} per unit)
                </span>
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-surface-300">Quantity</Label>
              <Input
                type="number"
                min="0"
                value={formData.quantity || ""}
                onChange={(e) =>
                  setFormData((d) => ({
                    ...d,
                    quantity: parseInt(e.target.value, 10) || 0,
                  }))
                }
                onBlur={() => handleBlur("quantity")}
                className={cn(inputClass, getFieldError("quantity") && errorInputClass)}
              />
              {getFieldError("quantity") && (
                <p className="text-xs text-red-400 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {getFieldError("quantity")}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label className="text-surface-300">Low Stock Threshold</Label>
              <Input
                type="number"
                min="0"
                value={formData.lowStockThreshold || ""}
                onChange={(e) =>
                  setFormData((d) => ({
                    ...d,
                    lowStockThreshold: parseInt(e.target.value, 10) || 0,
                  }))
                }
                onBlur={() => handleBlur("lowStockThreshold")}
                className={cn(
                  inputClass,
                  getFieldError("lowStockThreshold") && errorInputClass
                )}
              />
              {getFieldError("lowStockThreshold") && (
                <p className="text-xs text-red-400 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {getFieldError("lowStockThreshold")}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-surface-300">Description</Label>
              <span className="text-xs text-surface-500">
                {formData.description.length}/500
              </span>
            </div>
            <textarea
              value={formData.description}
              onChange={(e) =>
                setFormData((d) => ({ ...d, description: e.target.value }))
              }
              onBlur={() => handleBlur("description")}
              rows={3}
              maxLength={500}
              className={cn(
                `w-full rounded-md px-3 py-2 text-sm resize-none border`,
                inputClass,
                getFieldError("description") && errorInputClass
              )}
              placeholder="Product description..."
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-white/[0.06]">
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
              className="bg-brand-600 hover:bg-brand-700 text-white"
            >
              {selectedProduct ? "Update Product" : "Add Product"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}