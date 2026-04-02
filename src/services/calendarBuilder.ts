import {
  addDays,
  eachDayOfInterval,
  endOfMonth,
  format,
  max,
  min,
  parseISO,
  startOfMonth,
} from "date-fns";
import {
  AppEvent,
  FilterComponent,
  WaterChange,
  WaterCycle,
} from "@/types/models";
import { theme } from "@/theme/theme";

export type CalendarDot = {
  key: string;
  color: string;
};

export type MarkedDates = Record<
  string,
  {
    dots: CalendarDot[];
    selected?: boolean;
    selectedColor?: string;
  }
>;

function pushDot(marked: MarkedDates, date: string, dot: CalendarDot) {
  const current = marked[date] ?? { dots: [] };
  current.dots = [...current.dots, dot];
  marked[date] = current;
}

export function buildMarkedDates(
  month: Date,
  waterChanges: WaterChange[],
  filters: FilterComponent[],
  waterCycle: WaterCycle,
  events: AppEvent[],
  selectedDate?: string
) {
  const marked: MarkedDates = {};
  const monthStart = startOfMonth(month);
  const monthEnd = endOfMonth(month);

  waterChanges.forEach((change) => {
    pushDot(marked, change.date, { key: `wc-${change.id}`, color: theme.colors.primary });
  });

  filters.forEach((filter) => {
    const dueDate = format(
      addDays(parseISO(filter.lastReplacedDate), filter.intervalDays),
      "yyyy-MM-dd"
    );
    pushDot(marked, dueDate, { key: `fd-${filter.id}`, color: theme.colors.amber });
  });

  if (waterCycle.lastChangeDate) {
    const nextWaterDate = format(
      addDays(parseISO(waterCycle.lastChangeDate), waterCycle.intervalDays),
      "yyyy-MM-dd"
    );
    pushDot(marked, nextWaterDate, { key: "wc-next", color: theme.colors.teal });
  }

  events.forEach((event) => {
    const start = parseISO(event.startDate);
    const end = parseISO(event.endDate ?? event.startDate);
    const visibleStart = max([start, monthStart]);
    const visibleEnd = min([end, monthEnd]);

    if (visibleStart <= visibleEnd) {
      eachDayOfInterval({ start: visibleStart, end: visibleEnd }).forEach((day) => {
        pushDot(marked, format(day, "yyyy-MM-dd"), {
          key: `ev-${event.id}-${format(day, "yyyy-MM-dd")}`,
          color: theme.colors.error,
        });
      });
    }
  });

  if (selectedDate) {
    marked[selectedDate] = {
      ...(marked[selectedDate] ?? { dots: [] }),
      selected: true,
      selectedColor: theme.colors.primarySoft,
    };
  }

  return marked;
}

export function buildDayAgenda(
  date: string,
  waterChanges: WaterChange[],
  filters: FilterComponent[],
  events: AppEvent[]
) {
  const items: { id: string; title: string; detail: string; tone: "water" | "filter" | "event" }[] = [];

  waterChanges
    .filter((change) => change.date === date)
    .forEach((change) => {
      items.push({
        id: `water-${change.id}`,
        title: "Water change completed",
        detail: change.volumePct ? `${change.volumePct}% refreshed` : "Logged change",
        tone: "water",
      });
    });

  filters.forEach((filter) => {
    const dueDate = format(
      addDays(parseISO(filter.lastReplacedDate), filter.intervalDays),
      "yyyy-MM-dd"
    );
    if (dueDate === date) {
      items.push({
        id: `filter-${filter.id}`,
        title: `${filter.name} due`,
        detail: `Replacement interval: ${filter.intervalDays} days`,
        tone: "filter",
      });
    }
  });

  events.forEach((event) => {
    const start = event.startDate;
    const end = event.endDate ?? event.startDate;
    if (date >= start && date <= end) {
      items.push({
        id: `event-${event.id}`,
        title: event.name,
        detail: `${event.type} window`,
        tone: "event",
      });
    }
  });

  return items;
}
