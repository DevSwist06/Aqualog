import * as Notifications from "expo-notifications";
import { addDays, format, parseISO, subDays } from "date-fns";
import { FilterComponent, WaterCycle } from "@/types/models";

function atNineAm(dateString: string) {
  const date = parseISO(dateString);
  date.setHours(9, 0, 0, 0);
  return date;
}

export async function rescheduleNotifications(
  filters: FilterComponent[],
  waterCycle: WaterCycle
) {
  await Notifications.cancelAllScheduledNotificationsAsync();

  for (const filter of filters) {
    const dueDate = format(
      addDays(parseISO(filter.lastReplacedDate), filter.intervalDays),
      "yyyy-MM-dd"
    );
    const earlyReminder = subDays(parseISO(dueDate), 3);

    if (earlyReminder > new Date()) {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: `${filter.name} coming up`,
          body: "Replacement is due in 3 days.",
        },
        trigger: atNineAm(format(earlyReminder, "yyyy-MM-dd")),
      });
    }

    if (parseISO(dueDate) > new Date()) {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: `${filter.name} is due`,
          body: "Maintenance day is here.",
        },
        trigger: atNineAm(dueDate),
      });
    }
  }

  if (waterCycle.lastChangeDate) {
    const nextWaterDate = addDays(parseISO(waterCycle.lastChangeDate), waterCycle.intervalDays);
    if (nextWaterDate > new Date()) {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: "Water change due",
          body: "Your next AquaLog cycle is ready.",
        },
        trigger: atNineAm(format(nextWaterDate, "yyyy-MM-dd")),
      });
    }
  }
}
