export interface SaleItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Sale {
  id: string;
  items: SaleItem[];
  subtotal: number;
  tax: number;
  total: number;
  customerName: string;
  createdAt: string;
}

export interface SaleFormData {
  productId: string;
  quantity: number;
  customerName: string;
}

export interface SalesState {
  sales: Sale[];
  isLoading: boolean;
  isFormOpen: boolean;
  setFormOpen: (open: boolean) => void;
  loadSales: () => void;
  recordSale: (data: SaleFormData) => boolean;
}