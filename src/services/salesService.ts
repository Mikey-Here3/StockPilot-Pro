import type { Sale, SaleFormData, SaleItem } from "@/types/sales.types";
import { productService } from "./productService";

const STORAGE_KEY = "stockpilot_sales";
const TAX_RATE = 0.08;

function generateId(): string {
  return `sale_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

function getSales(): Sale[] {
  if (typeof window === "undefined") return [];
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    const mock = generateMockSales();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mock));
    return mock;
  }
  return JSON.parse(stored) as Sale[];
}

function saveSales(sales: Sale[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sales));
}

function generateMockSales(): Sale[] {
  const products = productService.getAll();
  const sales: Sale[] = [];
  const customerNames = [
    "John Smith", "Jane Doe", "Acme Corp", "TechStart LLC",
    "Maria Garcia", "Robert Chen", "Global Industries",
  ];

  for (let i = 0; i < 25; i++) {
    const product = products[Math.floor(Math.random() * products.length)]!;
    const qty = Math.floor(Math.random() * 5) + 1;
    const subtotal = product.price * qty;
    const tax = subtotal * TAX_RATE;

    const daysAgo = Math.floor(Math.random() * 90);
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);

    const item: SaleItem = {
      productId: product.id,
      productName: product.name,
      quantity: qty,
      unitPrice: product.price,
      total: product.price * qty,
    };

    sales.push({
      id: `sale_mock_${i}`,
      items: [item],
      subtotal,
      tax,
      total: subtotal + tax,
      customerName: customerNames[Math.floor(Math.random() * customerNames.length)]!,
      createdAt: date.toISOString(),
    });
  }

  return sales.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export const salesService = {
  getAll(): Sale[] {
    return getSales();
  },

  recordSale(data: SaleFormData): Sale {
    const product = productService.getById(data.productId);
    if (!product) throw new Error("Product not found");
    if (product.quantity < data.quantity) throw new Error("Insufficient stock");

    productService.updateQuantity(product.id, product.quantity - data.quantity);

    const subtotal = product.price * data.quantity;
    const tax = subtotal * TAX_RATE;

    const item: SaleItem = {
      productId: product.id,
      productName: product.name,
      quantity: data.quantity,
      unitPrice: product.price,
      total: subtotal,
    };

    const sale: Sale = {
      id: generateId(),
      items: [item],
      subtotal,
      tax,
      total: subtotal + tax,
      customerName: data.customerName,
      createdAt: new Date().toISOString(),
    };

    const sales = getSales();
    sales.unshift(sale);
    saveSales(sales);
    return sale;
  },
};