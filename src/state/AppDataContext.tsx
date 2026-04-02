import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { format } from "date-fns";
import { repository } from "@/data/repository";
import { buildDashboardBuckets } from "@/services/deadlineService";
import { rescheduleNotifications } from "@/services/notifScheduler";
import {
  AppEvent,
  AppSnapshot,
  FilterComponent,
  Fish,
  WaterCycle,
} from "@/types/models";

type AppDataContextValue = {
  snapshot: AppSnapshot | null;
  isLoading: boolean;
  refresh: () => Promise<void>;
  addFish: (input: Omit<Fish, "id">) => Promise<void>;
  addFilterComponent: (input: Omit<FilterComponent, "id">) => Promise<void>;
  markFilterComponentDone: (id: number) => Promise<void>;
  saveWaterCycle: (input: WaterCycle) => Promise<void>;
  logWaterChange: (volumePct?: number, notes?: string) => Promise<void>;
  addEvent: (input: Omit<AppEvent, "id">) => Promise<void>;
};

const AppDataContext = createContext<AppDataContextValue | null>(null);

async function loadSnapshot(): Promise<AppSnapshot> {
  const [fish, filterComponents, waterChanges, waterCycle, events] = await Promise.all([
    repository.getFish(),
    repository.getFilterComponents(),
    repository.getWaterChanges(),
    repository.getWaterCycle(),
    repository.getEvents(),
  ]);

  return {
    fish,
    filterComponents,
    waterChanges,
    waterCycle,
    events,
    dashboard: buildDashboardBuckets(filterComponents, waterCycle, events),
  };
}

export function AppDataProvider({ children }: { children: React.ReactNode }) {
  const [snapshot, setSnapshot] = useState<AppSnapshot | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refresh = async () => {
    setIsLoading(true);
    const next = await loadSnapshot();
    setSnapshot(next);
    setIsLoading(false);
  };

  useEffect(() => {
    void refresh();
  }, []);

  const value = useMemo<AppDataContextValue>(
    () => ({
      snapshot,
      isLoading,
      refresh,
      addFish: async (input) => {
        await repository.addFish(input);
        await refresh();
      },
      addFilterComponent: async (input) => {
        await repository.addFilterComponent(input);
        await refresh();
        const next = await loadSnapshot();
        await rescheduleNotifications(next.filterComponents, next.waterCycle);
      },
      markFilterComponentDone: async (id) => {
        const today = format(new Date(), "yyyy-MM-dd");
        await repository.markFilterComponentDone(id, today);
        await refresh();
        const next = await loadSnapshot();
        await rescheduleNotifications(next.filterComponents, next.waterCycle);
      },
      saveWaterCycle: async (input) => {
        await repository.upsertWaterCycle(input);
        await refresh();
        const next = await loadSnapshot();
        await rescheduleNotifications(next.filterComponents, next.waterCycle);
      },
      logWaterChange: async (volumePct, notes) => {
        await repository.addWaterChange({
          date: format(new Date(), "yyyy-MM-dd"),
          volumePct: volumePct ?? null,
          notes: notes ?? null,
        });
        await refresh();
        const next = await loadSnapshot();
        await rescheduleNotifications(next.filterComponents, next.waterCycle);
      },
      addEvent: async (input) => {
        await repository.addEvent(input);
        await refresh();
      },
    }),
    [snapshot, isLoading]
  );

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData() {
  const context = useContext(AppDataContext);
  if (!context) {
    throw new Error("useAppData must be used within AppDataProvider");
  }

  return context;
}
