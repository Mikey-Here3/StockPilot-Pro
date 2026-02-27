import type { ProductCategory } from "@/types/product.types";

export const PRODUCT_CATEGORIES: { value: ProductCategory; label: string }[] = [
  { value: "electronics", label: "Electronics" },
  { value: "clothing", label: "Clothing" },
  { value: "food", label: "Food & Beverages" },
  { value: "furniture", label: "Furniture" },
  { value: "tools", label: "Tools & Hardware" },
  { value: "medical", label: "Medical Supplies" },
  { value: "automotive", label: "Automotive" },
  { value: "office", label: "Office Supplies" },
];

export const CATEGORY_COLORS: Record<ProductCategory, string> = {
  electronics: "#338dff",
  clothing: "#a855f7",
  food: "#16b381",
  furniture: "#f59e0b",
  tools: "#ef4444",
  medical: "#ec4899",
  automotive: "#06b6d4",
  office: "#8b5cf6",
};