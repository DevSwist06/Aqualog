import React, { useMemo, useState } from "react";
import { StyleSheet, View } from "react-native";
import { Calendar } from "react-native-calendars";
import { addDays, differenceInCalendarDays, format, parseISO } from "date-fns";
import { useAppData } from "@/state/AppDataContext";
import { buildDayAgenda, buildMarkedDates } from "@/services/calendarBuilder";
import { theme } from "@/theme/theme";
import { Screen } from "@/ui/Screen";
import { BodyText, DisplayText, HeadingText, LabelText } from "@/ui/Typography";
import { ModalSheet } from "@/ui/ModalSheet";
import { SurfaceCard } from "@/ui/SurfaceCard";

export function CalendarScreen() {
  const { snapshot, isLoading } = useAppData();
  const [selectedDate, setSelectedDate] = useState(format(new Date(), "yyyy-MM-dd"));
  const [agendaOpen, setAgendaOpen] = useState(false);

  const markedDates = useMemo(() => {
    if (!snapshot) {
      return {};
    }

    return buildMarkedDates(
      parseISO(`${selectedDate}T00:00:00`),
      snapshot.waterChanges,
      snapshot.filterComponents,
      snapshot.waterCycle,
      snapshot.events,
      selectedDate
    );
  }, [selectedDate, snapshot]);

  const agenda = useMemo(() => {
    if (!snapshot) {
      return [];
    }
    return buildDayAgenda(
      selectedDate,
      snapshot.waterChanges,
      snapshot.filterComponents,
      snapshot.events
    );
  }, [selectedDate, snapshot]);

  if (isLoading || !snapshot) {
    return (
      <Screen>
        <BodyText>Preparing the calendar...</BodyText>
      </Screen>
    );
  }

  return (
    <Screen>
      <View style={styles.hero}>
        <LabelText>Calendar</LabelText>
        <DisplayText>The month at a glance.</DisplayText>
      </View>

      <SurfaceCard>
        <Calendar
          current={selectedDate}
          markingType="multi-dot"
          markedDates={markedDates}
          onDayPress={(day) => {
            setSelectedDate(day.dateString);
            setAgendaOpen(true);
          }}
          theme={{
            calendarBackground: theme.colors.surfaceContainerLowest,
            textSectionTitleColor: theme.colors.onSurfaceMuted,
            dayTextColor: theme.colors.onSurface,
            monthTextColor: theme.colors.onSurface,
            textDisabledColor: "#a8b8b9",
            arrowColor: theme.colors.primary,
            todayTextColor: theme.colors.primaryContainer,
            selectedDayBackgroundColor: theme.colors.primarySoft,
            selectedDayTextColor: theme.colors.onSurface,
            textMonthFontFamily: theme.fonts.heading,
            textDayFontFamily: theme.fonts.bodyMedium,
            textDayHeaderFontFamily: theme.fonts.label,
          }}
          style={styles.calendar}
        />
      </SurfaceCard>

      <SurfaceCard>
        <View style={styles.bucketHeader}>
          <View>
            <LabelText>Timeline</LabelText>
            <HeadingText>Filter lifespan bars</HeadingText>
          </View>
        </View>
        {snapshot.filterComponents.map((filter) => {
          const total = filter.intervalDays;
          const elapsed = differenceInCalendarDays(new Date(), parseISO(filter.lastReplacedDate));
          const progress = Math.max(0, Math.min(1, elapsed / total));
          const dueDate = addDays(parseISO(filter.lastReplacedDate), filter.intervalDays);
          const barColor =
            progress >= 1 ? theme.colors.error : progress > 0.7 ? theme.colors.amber : theme.colors.tertiary;

          return (
            <View key={filter.id} style={styles.timelineItem}>
              <View style={styles.timelineHeader}>
                <BodyText style={styles.timelineName}>{filter.name}</BodyText>
                <BodyText style={styles.timelineMeta}>{format(dueDate, "MMM d")}</BodyText>
              </View>
              <View style={styles.timelineTrack}>
                <View style={[styles.timelineFill, { width: `${progress * 100}%`, backgroundColor: barColor }]} />
              </View>
            </View>
          );
        })}
      </SurfaceCard>

      <ModalSheet visible={agendaOpen} onClose={() => setAgendaOpen(false)}>
        <LabelText>{selectedDate}</LabelText>
        <HeadingText>What’s happening this day</HeadingText>
        {agenda.length ? (
          agenda.map((item) => (
            <View key={item.id} style={styles.agendaRow}>
              <BodyText style={styles.timelineName}>{item.title}</BodyText>
              <BodyText style={styles.timelineMeta}>{item.detail}</BodyText>
            </View>
          ))
        ) : (
          <BodyText style={styles.timelineMeta}>Nothing scheduled for this date.</BodyText>
        )}
      </ModalSheet>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    gap: 10,
  },
  calendar: {
    borderRadius: theme.radius.lg,
  },
  bucketHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  timelineItem: {
    gap: 10,
  },
  timelineHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  timelineName: {
    fontFamily: theme.fonts.bodyMedium,
  },
  timelineMeta: {
    color: theme.colors.onSurfaceMuted,
  },
  timelineTrack: {
    height: 16,
    backgroundColor: theme.colors.surfaceContainerLow,
    borderRadius: theme.radius.full,
    overflow: "hidden",
  },
  timelineFill: {
    height: "100%",
    borderRadius: theme.radius.full,
  },
  agendaRow: {
    backgroundColor: theme.colors.surfaceContainerLow,
    borderRadius: theme.radius.lg,
    padding: theme.spacing[4],
    gap: 6,
  },
});
