import { create } from "zustand";
import type { InventoryState } from "@/types/inventory.types";
import { inventoryService } from "@/services/inventoryService";
import { productService } from "@/services/productService";

function computeAlerts() {
  const products = productService.getAll();
  return products
    .filter((p) => p.status === "low_stock" || p.status === "out_of_stock")
    .map((p) => ({
      productId: p.id,
      productName: p.name,
      currentQuantity: p.quantity,
      threshold: p.lowStockThreshold,
      status: p.status as "low_stock" | "out_of_stock",
    }));
}

export const useInventoryStore = create<InventoryState>((set) => ({
  adjustments: [],
  alerts: [],
  isLoading: false,

  loadAdjustments: () => {
    set({ isLoading: true });
    const adjustments = inventoryService.getAdjustments();
    set({ adjustments, isLoading: false });
  },

  loadAlerts: () => {
    const alerts = computeAlerts();
    set({ alerts });
  },

  addAdjustment: (data) => {
    inventoryService.addAdjustment(data);
    const adjustments = inventoryService.getAdjustments();
    const alerts = computeAlerts();
    set({ adjustments, alerts });
  },
}));