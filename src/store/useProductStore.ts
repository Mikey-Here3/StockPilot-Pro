import { create } from "zustand";
import type { ProductState, Product } from "@/types/product.types";
import { productService } from "@/services/productService";

export const useProductStore = create<ProductState>((set, get) => ({
  products: [],
  filters: {
    search: "",
    category: "all",
    status: "all",
    sortField: "createdAt",
    sortDirection: "desc",
  },
  currentPage: 1,
  pageSize: 8,
  selectedProduct: null,
  isFormOpen: false,
  isLoading: false,

  setFilters: (newFilters) =>
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
      currentPage: 1,
    })),

  setCurrentPage: (page) => set({ currentPage: page }),

  setSelectedProduct: (product) => set({ selectedProduct: product }),

  setFormOpen: (open) =>
    set({ isFormOpen: open, selectedProduct: open ? get().selectedProduct : null }),

  loadProducts: () => {
    set({ isLoading: true });
    const products = productService.getAll();
    set({ products, isLoading: false });
  },

  addProduct: (data) => {
    productService.create(data);
    get().loadProducts();
  },

  updateProduct: (id, data) => {
    productService.update(id, data);
    get().loadProducts();
  },

  deleteProduct: (id) => {
    productService.delete(id);
    get().loadProducts();
  },

  getFilteredProducts: () => {
    const { products, filters } = get();
    let filtered = [...products];

    if (filters.search) {
      const query = filters.search.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.sku.toLowerCase().includes(query)
      );
    }

    if (filters.category !== "all") {
      filtered = filtered.filter((p) => p.category === filters.category);
    }

    if (filters.status !== "all") {
      filtered = filtered.filter((p) => p.status === filters.status);
    }

    filtered.sort((a, b) => {
      const field = filters.sortField;
      const dir = filters.sortDirection === "asc" ? 1 : -1;

      if (field === "name") return a.name.localeCompare(b.name) * dir;
      if (field === "price") return (a.price - b.price) * dir;
      if (field === "quantity") return (a.quantity - b.quantity) * dir;
      return (
        (new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()) * dir
      );
    });

    return filtered;
  },

  getPaginatedProducts: () => {
    const { currentPage, pageSize } = get();
    const filtered = get().getFilteredProducts();
    const start = (currentPage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  },

  getTotalPages: () => {
    const { pageSize } = get();
    const filtered = get().getFilteredProducts();
    return Math.ceil(filtered.length / pageSize);
  },
}));