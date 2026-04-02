import {
  addDays,
  differenceInCalendarDays,
  format,
  isWithinInterval,
  parseISO,
  startOfDay,
} from "date-fns";
import { AppEvent, DashboardBuckets, DashboardDeadline, FilterComponent, WaterCycle } from "@/types/models";

function buildFilterDeadlines(filters: FilterComponent[]): DashboardDeadline[] {
  const today = startOfDay(new Date());

  return filters.map((filter) => {
    const dueDate = addDays(parseISO(filter.lastReplacedDate), filter.intervalDays);
    const daysUntil = differenceInCalendarDays(dueDate, today);

    return {
      id: `filter-${filter.id}`,
      title: filter.name,
      subtitle: `Replace every ${filter.intervalDays} days`,
      type: "filter",
      dueDate: format(dueDate, "yyyy-MM-dd"),
      daysUntil,
    };
  });
}

function buildWaterDeadline(waterCycle: WaterCycle): DashboardDeadline[] {
  if (!waterCycle.lastChangeDate) {
    return [
      {
        id: "water-cycle-empty",
        title: "First water change",
        subtitle: `Set your cycle to every ${waterCycle.intervalDays} days`,
        type: "water",
        dueDate: format(new Date(), "yyyy-MM-dd"),
        daysUntil: 0,
      },
    ];
  }

  const today = startOfDay(new Date());
  const dueDate = addDays(parseISO(waterCycle.lastChangeDate), waterCycle.intervalDays);

  return [
    {
      id: "water-cycle",
      title: "Water change",
      subtitle: `Next cycle after ${waterCycle.intervalDays} days`,
      type: "water",
      dueDate: format(dueDate, "yyyy-MM-dd"),
      daysUntil: differenceInCalendarDays(dueDate, today),
    },
  ];
}

function buildActiveEvents(events: AppEvent[]): DashboardDeadline[] {
  const today = startOfDay(new Date());

  return events
    .filter((event) => {
      const start = parseISO(event.startDate);
      const end = parseISO(event.endDate ?? event.startDate);
      return isWithinInterval(today, { start, end });
    })
    .map((event) => ({
      id: `event-${event.id}`,
      title: event.name,
      subtitle: `${event.type} in progress`,
      type: "event" as const,
      dueDate: event.endDate ?? event.startDate,
      daysUntil: 0,
    }));
}

export function buildDashboardBuckets(
  filters: FilterComponent[],
  waterCycle: WaterCycle,
  events: AppEvent[]
): DashboardBuckets {
  const deadlines = [
    ...buildFilterDeadlines(filters),
    ...buildWaterDeadline(waterCycle),
    ...buildActiveEvents(events),
  ].sort((a, b) => a.daysUntil - b.daysUntil);

  return deadlines.reduce<DashboardBuckets>(
    (buckets, item) => {
      if (item.daysUntil < 0) {
        buckets.overdue.push(item);
      } else if (item.daysUntil <= 1) {
        buckets.dueSoon.push(item);
      } else if (item.daysUntil <= 7) {
        buckets.upcoming.push(item);
      }

      return buckets;
    },
    { overdue: [], dueSoon: [], upcoming: [] }
  );
}
