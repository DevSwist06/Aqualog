import { getDatabase } from "@/data/db";
import {
  AppEvent,
  EventType,
  FilterComponent,
  Fish,
  WaterChange,
  WaterCycle,
} from "@/types/models";

function mapFish(row: any): Fish {
  return {
    id: row.id,
    name: row.name,
    species: row.species,
    addedDate: row.added_date,
    notes: row.notes,
  };
}

function mapFilter(row: any): FilterComponent {
  return {
    id: row.id,
    name: row.name,
    intervalDays: row.interval_days,
    lastReplacedDate: row.last_replaced_date,
  };
}

function mapWaterChange(row: any): WaterChange {
  return {
    id: row.id,
    date: row.date,
    volumePct: row.volume_pct,
    notes: row.notes,
  };
}

function mapEvent(row: any): AppEvent {
  return {
    id: row.id,
    name: row.name,
    type: row.type as EventType,
    startDate: row.start_date,
    endDate: row.end_date,
    notes: row.notes,
  };
}

export const repository = {
  async getFish() {
    const db = await getDatabase();
    const rows = await db.getAllAsync("SELECT * FROM fish ORDER BY added_date DESC;");
    return rows.map(mapFish);
  },

  async addFish(input: Omit<Fish, "id">) {
    const db = await getDatabase();
    await db.runAsync(
      "INSERT INTO fish (name, species, added_date, notes) VALUES (?, ?, ?, ?);",
      [input.name, input.species, input.addedDate, input.notes ?? null]
    );
  },

  async getFilterComponents() {
    const db = await getDatabase();
    const rows = await db.getAllAsync(
      "SELECT * FROM filter_components ORDER BY name COLLATE NOCASE ASC;"
    );
    return rows.map(mapFilter);
  },

  async addFilterComponent(input: Omit<FilterComponent, "id">) {
    const db = await getDatabase();
    await db.runAsync(
      "INSERT INTO filter_components (name, interval_days, last_replaced_date) VALUES (?, ?, ?);",
      [input.name, input.intervalDays, input.lastReplacedDate]
    );
  },

  async markFilterComponentDone(id: number, date: string) {
    const db = await getDatabase();
    await db.runAsync(
      "UPDATE filter_components SET last_replaced_date = ? WHERE id = ?;",
      [date, id]
    );
  },

  async getWaterChanges() {
    const db = await getDatabase();
    const rows = await db.getAllAsync("SELECT * FROM water_changes ORDER BY date DESC;");
    return rows.map(mapWaterChange);
  },

  async addWaterChange(input: Omit<WaterChange, "id">) {
    const db = await getDatabase();
    await db.runAsync(
      "INSERT INTO water_changes (date, volume_pct, notes) VALUES (?, ?, ?);",
      [input.date, input.volumePct ?? null, input.notes ?? null]
    );
    await db.runAsync(
      "UPDATE water_cycle SET last_change_date = ? WHERE singleton_id = 1;",
      [input.date]
    );
  },

  async getWaterCycle() {
    const db = await getDatabase();
    const row = await db.getFirstAsync<{
      interval_days: number;
      last_change_date: string | null;
    }>("SELECT interval_days, last_change_date FROM water_cycle WHERE singleton_id = 1;");

    return {
      intervalDays: row?.interval_days ?? 7,
      lastChangeDate: row?.last_change_date ?? null,
    } satisfies WaterCycle;
  },

  async upsertWaterCycle(input: WaterCycle) {
    const db = await getDatabase();
    await db.runAsync(
      `
        INSERT INTO water_cycle (singleton_id, interval_days, last_change_date)
        VALUES (1, ?, ?)
        ON CONFLICT(singleton_id) DO UPDATE SET
          interval_days = excluded.interval_days,
          last_change_date = excluded.last_change_date;
      `,
      [input.intervalDays, input.lastChangeDate]
    );
  },

  async getEvents() {
    const db = await getDatabase();
    const rows = await db.getAllAsync(
      "SELECT * FROM events ORDER BY start_date DESC, id DESC;"
    );
    return rows.map(mapEvent);
  },

  async addEvent(input: Omit<AppEvent, "id">) {
    const db = await getDatabase();
    await db.runAsync(
      "INSERT INTO events (name, type, start_date, end_date, notes) VALUES (?, ?, ?, ?, ?);",
      [input.name, input.type, input.startDate, input.endDate ?? null, input.notes ?? null]
    );
  },
};
