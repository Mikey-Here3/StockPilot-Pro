import { create } from "zustand";
import type { ActivityState } from "@/types/activity.types";
import { activityService } from "@/services/activityService";

export const useActivityStore = create<ActivityState>((set) => ({
  entries: [],

  loadEntries: () => {
    const entries = activityService.getAll();
    set({ entries });
  },

  addEntry: (action, description, entityId = null, entityName = null, metadata = {}) => {
    activityService.add(action, description, entityId, entityName, metadata);
    const entries = activityService.getAll();
    set({ entries });
  },

  clearEntries: () => {
    activityService.clear();
    set({ entries: [] });
  },
}));