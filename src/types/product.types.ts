export type ProductCategory =
  | "electronics"
  | "clothing"
  | "food"
  | "furniture"
  | "tools"
  | "medical"
  | "automotive"
  | "office";

export type ProductStatus = "in_stock" | "low_stock" | "out_of_stock";

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: ProductCategory;
  price: number;
  costPrice: number;
  quantity: number;
  lowStockThreshold: number;
  status: ProductStatus;
  description: string;
  imageUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ProductFormData {
  name: string;
  sku: string;
  category: ProductCategory;
  price: number;
  costPrice: number;
  quantity: number;
  lowStockThreshold: number;
  description: string;
}

export type ProductSortField = "name" | "price" | "quantity" | "createdAt";
export type SortDirection = "asc" | "desc";

export interface ProductFilters {
  search: string;
  category: ProductCategory | "all";
  status: ProductStatus | "all";
  sortField: ProductSortField;
  sortDirection: SortDirection;
}

export interface ProductState {
  products: Product[];
  filters: ProductFilters;
  currentPage: number;
  pageSize: number;
  selectedProduct: Product | null;
  isFormOpen: boolean;
  isLoading: boolean;
  setFilters: (filters: Partial<ProductFilters>) => void;
  setCurrentPage: (page: number) => void;
  setSelectedProduct: (product: Product | null) => void;
  setFormOpen: (open: boolean) => void;
  loadProducts: () => void;
  addProduct: (data: ProductFormData) => void;
  updateProduct: (id: string, data: ProductFormData) => void;
  deleteProduct: (id: string) => void;
  getFilteredProducts: () => Product[];
  getPaginatedProducts: () => Product[];
  getTotalPages: () => number;
}