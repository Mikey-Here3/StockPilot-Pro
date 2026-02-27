import { create } from "zustand";
import type { SalesState } from "@/types/sales.types";
import { salesService } from "@/services/salesService";

export const useSalesStore = create<SalesState>((set, get) => ({
  sales: [],
  isLoading: false,
  isFormOpen: false,

  setFormOpen: (open) => set({ isFormOpen: open }),

  loadSales: () => {
    set({ isLoading: true });
    const sales = salesService.getAll();
    set({ sales, isLoading: false });
  },

  recordSale: (data) => {
    try {
      salesService.recordSale(data);
      get().loadSales();
      return true;
    } catch {
      return false;
    }
  },
}));