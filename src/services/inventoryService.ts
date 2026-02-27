import type { StockAdjustment, StockAdjustmentFormData } from "@/types/inventory.types";
import { productService } from "./productService";

const STORAGE_KEY = "stockpilot_adjustments";

function generateId(): string {
  return `adj_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

function getAdjustments(): StockAdjustment[] {
  if (typeof window === "undefined") return [];
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? (JSON.parse(stored) as StockAdjustment[]) : [];
}

function saveAdjustments(adjustments: StockAdjustment[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(adjustments));
}

export const inventoryService = {
  getAdjustments(): StockAdjustment[] {
    return getAdjustments();
  },

  addAdjustment(data: StockAdjustmentFormData): StockAdjustment {
    const product = productService.getById(data.productId);
    if (!product) throw new Error("Product not found");

    const previousQuantity = product.quantity;
    let newQuantity: number;

    switch (data.type) {
      case "add":
        newQuantity = previousQuantity + data.quantity;
        break;
      case "remove":
        newQuantity = Math.max(0, previousQuantity - data.quantity);
        break;
      case "set":
        newQuantity = data.quantity;
        break;
    }

    productService.updateQuantity(data.productId, newQuantity);

    const adjustment: StockAdjustment = {
      id: generateId(),
      productId: data.productId,
      productName: product.name,
      type: data.type,
      quantity: data.quantity,
      previousQuantity,
      newQuantity,
      reason: data.reason,
      notes: data.notes,
      createdAt: new Date().toISOString(),
    };

    const adjustments = getAdjustments();
    adjustments.unshift(adjustment);
    saveAdjustments(adjustments);
    return adjustment;
  },
};