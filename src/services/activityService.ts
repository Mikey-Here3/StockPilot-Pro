import type { ActivityEntry, ActivityAction } from "@/types/activity.types";

const STORAGE_KEY = "stockpilot_activity";
const MAX_ENTRIES = 100;

function generateId(): string {
  return `act_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

function getEntries(): ActivityEntry[] {
  if (typeof window === "undefined") return [];
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? (JSON.parse(stored) as ActivityEntry[]) : [];
}

function saveEntries(entries: ActivityEntry[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries.slice(0, MAX_ENTRIES)));
}

export const activityService = {
  getAll(): ActivityEntry[] {
    return getEntries();
  },

  add(
    action: ActivityAction,
    description: string,
    entityId: string | null = null,
    entityName: string | null = null,
    metadata: Record<string, string | number> = {}
  ): ActivityEntry {
    const entry: ActivityEntry = {
      id: generateId(),
      action,
      description,
      entityId,
      entityName,
      metadata,
      createdAt: new Date().toISOString(),
    };

    const entries = getEntries();
    entries.unshift(entry);
    saveEntries(entries);
    return entry;
  },

  clear(): void {
    localStorage.removeItem(STORAGE_KEY);
  },
};