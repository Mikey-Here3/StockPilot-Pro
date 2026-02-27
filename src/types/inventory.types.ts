export type AdjustmentType = "add" | "remove" | "set";
export type AdjustmentReason =
  | "purchase_order"
  | "return"
  | "damage"
  | "correction"
  | "theft"
  | "sale"
  | "other";

export interface StockAdjustment {
  id: string;
  productId: string;
  productName: string;
  type: AdjustmentType;
  quantity: number;
  previousQuantity: number;
  newQuantity: number;
  reason: AdjustmentReason;
  notes: string;
  createdAt: string;
}

export interface StockAdjustmentFormData {
  productId: string;
  type: AdjustmentType;
  quantity: number;
  reason: AdjustmentReason;
  notes: string;
}

export interface ThresholdAlert {
  productId: string;
  productName: string;
  currentQuantity: number;
  threshold: number;
  status: "low_stock" | "out_of_stock";
}

export interface InventoryState {
  adjustments: StockAdjustment[];
  alerts: ThresholdAlert[];
  isLoading: boolean;
  loadAdjustments: () => void;
  loadAlerts: () => void;
  addAdjustment: (data: StockAdjustmentFormData) => void;
}