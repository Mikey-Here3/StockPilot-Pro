export type ActivityAction =
  | "product_created"
  | "product_updated"
  | "product_deleted"
  | "stock_adjusted"
  | "sale_recorded"
  | "settings_updated"
  | "login"
  | "logout";

export interface ActivityEntry {
  id: string;
  action: ActivityAction;
  description: string;
  entityId: string | null;
  entityName: string | null;
  metadata: Record<string, string | number>;
  createdAt: string;
}

export interface ActivityState {
  entries: ActivityEntry[];
  loadEntries: () => void;
  addEntry: (
    action: ActivityAction,
    description: string,
    entityId?: string | null,
    entityName?: string | null,
    metadata?: Record<string, string | number>
  ) => void;
  clearEntries: () => void;
}