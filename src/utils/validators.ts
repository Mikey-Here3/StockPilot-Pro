import type { ProductFormData } from "@/types/product.types";
import type { SaleFormData } from "@/types/sales.types";
import type { StockAdjustmentFormData } from "@/types/inventory.types";

export interface ValidationError {
  field: string;
  message: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}

export function validateProductForm(data: ProductFormData): ValidationResult {
  const errors: ValidationError[] = [];

  if (!data.name.trim()) {
    errors.push({ field: "name", message: "Product name is required" });
  } else if (data.name.trim().length < 2) {
    errors.push({ field: "name", message: "Product name must be at least 2 characters" });
  } else if (data.name.trim().length > 120) {
    errors.push({ field: "name", message: "Product name must be less than 120 characters" });
  }

  if (!data.sku.trim()) {
    errors.push({ field: "sku", message: "SKU is required" });
  } else if (!/^[A-Za-z0-9\-_]+$/.test(data.sku.trim())) {
    errors.push({
      field: "sku",
      message: "SKU must contain only letters, numbers, hyphens, and underscores",
    });
  }

  if (data.price <= 0) {
    errors.push({ field: "price", message: "Selling price must be greater than zero" });
  } else if (data.price > 999999.99) {
    errors.push({ field: "price", message: "Selling price exceeds maximum allowed value" });
  }

  if (data.costPrice < 0) {
    errors.push({ field: "costPrice", message: "Cost price cannot be negative" });
  } else if (data.costPrice >= data.price) {
    errors.push({
      field: "costPrice",
      message: "Cost price should be less than selling price",
    });
  }

  if (data.quantity < 0) {
    errors.push({ field: "quantity", message: "Quantity cannot be negative" });
  } else if (!Number.isInteger(data.quantity)) {
    errors.push({ field: "quantity", message: "Quantity must be a whole number" });
  }

  if (data.lowStockThreshold < 0) {
    errors.push({
      field: "lowStockThreshold",
      message: "Low stock threshold cannot be negative",
    });
  } else if (data.lowStockThreshold > data.quantity && data.quantity > 0) {
    errors.push({
      field: "lowStockThreshold",
      message: "Threshold is higher than current quantity — product will immediately be flagged",
    });
  }

  if (data.description && data.description.length > 500) {
    errors.push({
      field: "description",
      message: "Description must be less than 500 characters",
    });
  }

  return { isValid: errors.length === 0, errors };
}

export function validateSaleForm(
  data: SaleFormData,
  availableQuantity: number
): ValidationResult {
  const errors: ValidationError[] = [];

  if (!data.customerName.trim()) {
    errors.push({ field: "customerName", message: "Customer name is required" });
  } else if (data.customerName.trim().length < 2) {
    errors.push({
      field: "customerName",
      message: "Customer name must be at least 2 characters",
    });
  }

  if (!data.productId) {
    errors.push({ field: "productId", message: "Please select a product" });
  }

  if (data.quantity <= 0) {
    errors.push({ field: "quantity", message: "Quantity must be at least 1" });
  } else if (!Number.isInteger(data.quantity)) {
    errors.push({ field: "quantity", message: "Quantity must be a whole number" });
  } else if (data.quantity > availableQuantity) {
    errors.push({
      field: "quantity",
      message: `Insufficient stock. Only ${availableQuantity} units available.`,
    });
  }

  return { isValid: errors.length === 0, errors };
}

export function validateStockAdjustment(
  data: StockAdjustmentFormData,
  currentQuantity: number
): ValidationResult {
  const errors: ValidationError[] = [];

  if (!data.productId) {
    errors.push({ field: "productId", message: "Please select a product" });
  }

  if (data.quantity <= 0) {
    errors.push({ field: "quantity", message: "Adjustment quantity must be greater than zero" });
  } else if (!Number.isInteger(data.quantity)) {
    errors.push({ field: "quantity", message: "Quantity must be a whole number" });
  }

  if (data.type === "remove" && data.quantity > currentQuantity) {
    errors.push({
      field: "quantity",
      message: `Cannot remove ${data.quantity} units. Only ${currentQuantity} in stock.`,
    });
  }

  if (!data.reason) {
    errors.push({ field: "reason", message: "Please select a reason for this adjustment" });
  }

  return { isValid: errors.length === 0, errors };
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validatePhone(phone: string): boolean {
  return /^[\d\s\-+()]{7,20}$/.test(phone);
}

export function sanitizeInput(value: string): string {
  return value.replace(/<[^>]*>/g, "").trim();
}