import type { Product, ProductFormData, ProductCategory } from "@/types/product.types";

function generateId(): string {
  return `prod_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

function deriveStatus(quantity: number, threshold: number): Product["status"] {
  if (quantity === 0) return "out_of_stock";
  if (quantity <= threshold) return "low_stock";
  return "in_stock";
}

const MOCK_PRODUCTS: Product[] = [
  {
    id: "prod_001",
    name: "Wireless Noise-Cancelling Headphones",
    sku: "WNC-HP-001",
    category: "electronics",
    price: 299.99,
    costPrice: 149.99,
    quantity: 45,
    lowStockThreshold: 10,
    status: "in_stock",
    description: "Premium wireless headphones with active noise cancellation and 30-hour battery life.",
    imageUrl: null,
    createdAt: "2025-01-15T10:00:00Z",
    updatedAt: "2025-01-15T10:00:00Z",
  },
  {
    id: "prod_002",
    name: "Ergonomic Office Chair",
    sku: "ERG-CH-002",
    category: "furniture",
    price: 549.00,
    costPrice: 280.00,
    quantity: 8,
    lowStockThreshold: 5,
    status: "low_stock",
    description: "Adjustable lumbar support, mesh back, and premium cushioning.",
    imageUrl: null,
    createdAt: "2025-01-12T09:00:00Z",
    updatedAt: "2025-02-01T14:30:00Z",
  },
  {
    id: "prod_003",
    name: "Organic Green Tea (100-pack)",
    sku: "OGT-100-003",
    category: "food",
    price: 24.99,
    costPrice: 8.50,
    quantity: 200,
    lowStockThreshold: 50,
    status: "in_stock",
    description: "Certified organic green tea sourced from Japanese highlands.",
    imageUrl: null,
    createdAt: "2025-01-10T08:00:00Z",
    updatedAt: "2025-01-10T08:00:00Z",
  },
  {
    id: "prod_004",
    name: "Cordless Power Drill",
    sku: "CPD-20V-004",
    category: "tools",
    price: 189.99,
    costPrice: 95.00,
    quantity: 0,
    lowStockThreshold: 5,
    status: "out_of_stock",
    description: "20V lithium-ion cordless drill with two-speed gearbox.",
    imageUrl: null,
    createdAt: "2025-01-08T11:00:00Z",
    updatedAt: "2025-02-10T16:00:00Z",
  },
  {
    id: "prod_005",
    name: "Premium Cotton T-Shirt",
    sku: "PCT-TS-005",
    category: "clothing",
    price: 39.99,
    costPrice: 12.00,
    quantity: 150,
    lowStockThreshold: 30,
    status: "in_stock",
    description: "100% organic cotton, pre-shrunk, available in 8 colors.",
    imageUrl: null,
    createdAt: "2025-01-05T07:00:00Z",
    updatedAt: "2025-01-05T07:00:00Z",
  },
  {
    id: "prod_006",
    name: "Stainless Steel First Aid Kit",
    sku: "SSF-AK-006",
    category: "medical",
    price: 79.99,
    costPrice: 35.00,
    quantity: 60,
    lowStockThreshold: 15,
    status: "in_stock",
    description: "Complete 150-piece first aid kit in a durable stainless steel case.",
    imageUrl: null,
    createdAt: "2025-01-03T13:00:00Z",
    updatedAt: "2025-01-03T13:00:00Z",
  },
  {
    id: "prod_007",
    name: "Car Dash Camera 4K",
    sku: "CDC-4K-007",
    category: "automotive",
    price: 159.99,
    costPrice: 72.00,
    quantity: 3,
    lowStockThreshold: 10,
    status: "low_stock",
    description: "4K UHD dash cam with night vision, GPS, and WiFi connectivity.",
    imageUrl: null,
    createdAt: "2024-12-28T10:00:00Z",
    updatedAt: "2025-02-05T09:00:00Z",
  },
  {
    id: "prod_008",
    name: "Standing Desk Converter",
    sku: "SDC-32-008",
    category: "office",
    price: 349.99,
    costPrice: 175.00,
    quantity: 22,
    lowStockThreshold: 5,
    status: "in_stock",
    description: '32" adjustable standing desk converter with dual monitor support.',
    imageUrl: null,
    createdAt: "2024-12-25T08:00:00Z",
    updatedAt: "2024-12-25T08:00:00Z",
  },
  {
    id: "prod_009",
    name: "Bluetooth Mechanical Keyboard",
    sku: "BMK-TK-009",
    category: "electronics",
    price: 129.99,
    costPrice: 55.00,
    quantity: 75,
    lowStockThreshold: 15,
    status: "in_stock",
    description: "TKL mechanical keyboard with Cherry MX switches and RGB backlight.",
    imageUrl: null,
    createdAt: "2024-12-20T10:00:00Z",
    updatedAt: "2024-12-20T10:00:00Z",
  },
  {
    id: "prod_010",
    name: "Leather Executive Briefcase",
    sku: "LEB-BC-010",
    category: "clothing",
    price: 219.99,
    costPrice: 90.00,
    quantity: 12,
    lowStockThreshold: 5,
    status: "in_stock",
    description: "Full-grain leather briefcase with laptop compartment and brass hardware.",
    imageUrl: null,
    createdAt: "2024-12-18T09:00:00Z",
    updatedAt: "2024-12-18T09:00:00Z",
  },
];

const STORAGE_KEY = "stockpilot_products";

function getProducts(): Product[] {
  if (typeof window === "undefined") return MOCK_PRODUCTS;
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(MOCK_PRODUCTS));
    return MOCK_PRODUCTS;
  }
  return JSON.parse(stored) as Product[];
}

function saveProducts(products: Product[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

export const productService = {
  getAll(): Product[] {
    return getProducts();
  },

  getById(id: string): Product | undefined {
    return getProducts().find((p) => p.id === id);
  },

  create(data: ProductFormData): Product {
    const products = getProducts();
    const now = new Date().toISOString();
    const newProduct: Product = {
      id: generateId(),
      ...data,
      status: deriveStatus(data.quantity, data.lowStockThreshold),
      imageUrl: null,
      createdAt: now,
      updatedAt: now,
    };
    products.unshift(newProduct);
    saveProducts(products);
    return newProduct;
  },

  update(id: string, data: ProductFormData): Product {
    const products = getProducts();
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) throw new Error(`Product ${id} not found`);

    const updated: Product = {
      ...products[index]!,
      ...data,
      status: deriveStatus(data.quantity, data.lowStockThreshold),
      updatedAt: new Date().toISOString(),
    };
    products[index] = updated;
    saveProducts(products);
    return updated;
  },

  delete(id: string): void {
    const products = getProducts().filter((p) => p.id !== id);
    saveProducts(products);
  },

  updateQuantity(id: string, newQuantity: number): Product {
    const products = getProducts();
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) throw new Error(`Product ${id} not found`);

    const product = products[index]!;
    const updated: Product = {
      ...product,
      quantity: Math.max(0, newQuantity),
      status: deriveStatus(Math.max(0, newQuantity), product.lowStockThreshold),
      updatedAt: new Date().toISOString(),
    };
    products[index] = updated;
    saveProducts(products);
    return updated;
  },
};