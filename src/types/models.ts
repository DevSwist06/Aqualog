export type EventType = "disease" | "treatment" | "observation";

export type Fish = {
  id: number;
  name: string;
  species: string;
  addedDate: string;
  notes: string | null;
};

export type FilterComponent = {
  id: number;
  name: string;
  intervalDays: number;
  lastReplacedDate: string;
};

export type WaterChange = {
  id: number;
  date: string;
  volumePct: number | null;
  notes: string | null;
};

export type WaterCycle = {
  intervalDays: number;
  lastChangeDate: string | null;
};

export type AppEvent = {
  id: number;
  name: string;
  type: EventType;
  startDate: string;
  endDate: string | null;
  notes: string | null;
};

export type DashboardDeadline = {
  id: string;
  title: string;
  subtitle: string;
  type: "filter" | "water" | "event";
  dueDate: string;
  daysUntil: number;
};

export type DashboardBuckets = {
  overdue: DashboardDeadline[];
  dueSoon: DashboardDeadline[];
  upcoming: DashboardDeadline[];
};

export type AppSnapshot = {
  fish: Fish[];
  filterComponents: FilterComponent[];
  waterChanges: WaterChange[];
  waterCycle: WaterCycle;
  events: AppEvent[];
  dashboard: DashboardBuckets;
};
