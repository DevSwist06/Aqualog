import React, { useEffect, useMemo, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { format } from "date-fns";
import { useAppData } from "@/state/AppDataContext";
import { EventType, WaterCycle } from "@/types/models";
import { theme } from "@/theme/theme";
import { Screen } from "@/ui/Screen";
import { BodyText, DisplayText, HeadingText, LabelText } from "@/ui/Typography";
import { GradientButton } from "@/ui/GradientButton";
import { SecondaryButton } from "@/ui/SecondaryButton";
import { SurfaceCard } from "@/ui/SurfaceCard";
import { ModalSheet } from "@/ui/ModalSheet";
import { Field } from "@/ui/Field";

function SetupSection({
  eyebrow,
  title,
  actionLabel,
  onAction,
  children,
}: {
  eyebrow: string;
  title: string;
  actionLabel: string;
  onAction: () => void;
  children: React.ReactNode;
}) {
  return (
    <SurfaceCard>
      <View style={styles.sectionHeader}>
        <View style={styles.sectionHeaderCopy}>
          <LabelText>{eyebrow}</LabelText>
          <HeadingText>{title}</HeadingText>
        </View>
        <Pressable style={styles.ghostAction} onPress={onAction}>
          <LabelText style={styles.ghostActionText}>{actionLabel}</LabelText>
        </Pressable>
      </View>
      {children}
    </SurfaceCard>
  );
}

export function SetupScreen() {
  const { snapshot, isLoading, addFish, addFilterComponent, addEvent, saveWaterCycle } = useAppData();
  const [sheet, setSheet] = useState<"fish" | "filter" | "event" | null>(null);

  const [fishName, setFishName] = useState("");
  const [fishSpecies, setFishSpecies] = useState("");
  const [fishNotes, setFishNotes] = useState("");

  const [filterName, setFilterName] = useState("");
  const [filterInterval, setFilterInterval] = useState("30");
  const [filterLastDate, setFilterLastDate] = useState(format(new Date(), "yyyy-MM-dd"));

  const [cycleInterval, setCycleInterval] = useState("7");
  const [cycleLastDate, setCycleLastDate] = useState(format(new Date(), "yyyy-MM-dd"));

  const [eventName, setEventName] = useState("");
  const [eventType, setEventType] = useState<EventType>("observation");
  const [eventStart, setEventStart] = useState(format(new Date(), "yyyy-MM-dd"));
  const [eventEnd, setEventEnd] = useState("");
  const [eventNotes, setEventNotes] = useState("");

  useEffect(() => {
    if (snapshot) {
      setCycleInterval(String(snapshot.waterCycle.intervalDays));
      setCycleLastDate(snapshot.waterCycle.lastChangeDate ?? format(new Date(), "yyyy-MM-dd"));
    }
  }, [snapshot]);

  const waterCycleDraft = useMemo<WaterCycle>(() => ({
    intervalDays: Number(cycleInterval) || 7,
    lastChangeDate: cycleLastDate || null,
  }), [cycleInterval, cycleLastDate]);

  if (isLoading || !snapshot) {
    return (
      <Screen>
        <BodyText>Loading setup...</BodyText>
      </Screen>
    );
  }

  return (
    <Screen>
      <View style={styles.hero}>
        <LabelText>Setup</LabelText>
        <DisplayText>Compose the living record behind every reminder.</DisplayText>
      </View>

      <SetupSection eyebrow="Residents" title="Fish" actionLabel="Add Fish" onAction={() => setSheet("fish")}>
        {snapshot.fish.length ? snapshot.fish.map((fish) => (
          <View key={fish.id} style={styles.rowCard}>
            <BodyText style={styles.rowTitle}>{fish.name}</BodyText>
            <BodyText style={styles.rowMeta}>{fish.species} • Added {fish.addedDate}</BodyText>
          </View>
        )) : <BodyText style={styles.emptyText}>No fish added yet.</BodyText>}
      </SetupSection>

      <SetupSection eyebrow="Filtration" title="Filter Components" actionLabel="Add Component" onAction={() => setSheet("filter")}>
        {snapshot.filterComponents.length ? snapshot.filterComponents.map((component) => (
          <View key={component.id} style={styles.rowCard}>
            <BodyText style={styles.rowTitle}>{component.name}</BodyText>
            <BodyText style={styles.rowMeta}>
              {component.intervalDays} day interval • Replaced {component.lastReplacedDate}
            </BodyText>
          </View>
        )) : <BodyText style={styles.emptyText}>No filter components configured.</BodyText>}
      </SetupSection>

      <SetupSection eyebrow="Cycle" title="Water Change Rhythm" actionLabel="Save Cycle" onAction={() => void saveWaterCycle(waterCycleDraft)}>
        <Field
          label="Every N days"
          value={cycleInterval}
          onChangeText={setCycleInterval}
          keyboardType="numeric"
          placeholder="7"
        />
        <Field
          label="Last change date"
          value={cycleLastDate}
          onChangeText={setCycleLastDate}
          placeholder="YYYY-MM-DD"
        />
      </SetupSection>

      <SetupSection eyebrow="Care Log" title="Events" actionLabel="Add Event" onAction={() => setSheet("event")}>
        {snapshot.events.length ? snapshot.events.map((event) => (
          <View key={event.id} style={styles.rowCard}>
            <BodyText style={styles.rowTitle}>{event.name}</BodyText>
            <BodyText style={styles.rowMeta}>
              {event.type} • {event.startDate}{event.endDate ? ` to ${event.endDate}` : ""}
            </BodyText>
          </View>
        )) : <BodyText style={styles.emptyText}>No events logged yet.</BodyText>}
      </SetupSection>

      <ModalSheet visible={sheet === "fish"} onClose={() => setSheet(null)}>
        <LabelText>New fish</LabelText>
        <HeadingText>Add a resident</HeadingText>
        <Field label="Name" value={fishName} onChangeText={setFishName} placeholder="Blue" />
        <Field label="Species" value={fishSpecies} onChangeText={setFishSpecies} placeholder="Betta splendens" />
        <Field label="Notes" value={fishNotes} onChangeText={setFishNotes} multiline placeholder="Temperament, feeding, quirks..." />
        <View style={styles.sheetActions}>
          <SecondaryButton label="Cancel" onPress={() => setSheet(null)} />
          <GradientButton
            label="Save Fish"
            onPress={() => {
              if (!fishName.trim() || !fishSpecies.trim()) {
                return;
              }
              void addFish({
                name: fishName.trim(),
                species: fishSpecies.trim(),
                addedDate: format(new Date(), "yyyy-MM-dd"),
                notes: fishNotes.trim() || null,
              });
              setFishName("");
              setFishSpecies("");
              setFishNotes("");
              setSheet(null);
            }}
          />
        </View>
      </ModalSheet>

      <ModalSheet visible={sheet === "filter"} onClose={() => setSheet(null)}>
        <LabelText>Filter component</LabelText>
        <HeadingText>Add service item</HeadingText>
        <Field label="Name" value={filterName} onChangeText={setFilterName} placeholder="Carbon cartridge" />
        <Field label="Lifespan in days" value={filterInterval} onChangeText={setFilterInterval} keyboardType="numeric" placeholder="30" />
        <Field label="Last replaced date" value={filterLastDate} onChangeText={setFilterLastDate} placeholder="YYYY-MM-DD" />
        <View style={styles.sheetActions}>
          <SecondaryButton label="Cancel" onPress={() => setSheet(null)} />
          <GradientButton
            label="Save Component"
            onPress={() => {
              if (!filterName.trim() || !filterLastDate.trim()) {
                return;
              }
              void addFilterComponent({
                name: filterName.trim(),
                intervalDays: Number(filterInterval) || 30,
                lastReplacedDate: filterLastDate.trim(),
              });
              setFilterName("");
              setFilterInterval("30");
              setFilterLastDate(format(new Date(), "yyyy-MM-dd"));
              setSheet(null);
            }}
          />
        </View>
      </ModalSheet>

      <ModalSheet visible={sheet === "event"} onClose={() => setSheet(null)}>
        <LabelText>New event</LabelText>
        <HeadingText>Capture an observation window</HeadingText>
        <Field label="Name" value={eventName} onChangeText={setEventName} placeholder="Fin treatment" />
        <Field label="Type: disease, treatment, observation" value={eventType} onChangeText={(text) => setEventType((text as EventType) || "observation")} placeholder="observation" />
        <Field label="Start date" value={eventStart} onChangeText={setEventStart} placeholder="YYYY-MM-DD" />
        <Field label="End date (optional)" value={eventEnd} onChangeText={setEventEnd} placeholder="YYYY-MM-DD" />
        <Field label="Notes" value={eventNotes} onChangeText={setEventNotes} multiline placeholder="Symptoms, dosage, impressions..." />
        <View style={styles.sheetActions}>
          <SecondaryButton label="Cancel" onPress={() => setSheet(null)} />
          <GradientButton
            label="Save Event"
            onPress={() => {
              if (!eventName.trim() || !eventStart.trim()) {
                return;
              }
              void addEvent({
                name: eventName.trim(),
                type: eventType,
                startDate: eventStart.trim(),
                endDate: eventEnd.trim() || null,
                notes: eventNotes.trim() || null,
              });
              setEventName("");
              setEventType("observation");
              setEventStart(format(new Date(), "yyyy-MM-dd"));
              setEventEnd("");
              setEventNotes("");
              setSheet(null);
            }}
          />
        </View>
      </ModalSheet>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    gap: 10,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: theme.spacing[4],
  },
  sectionHeaderCopy: {
    flex: 1,
    gap: 4,
  },
  ghostAction: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.surfaceContainerLow,
  },
  ghostActionText: {
    color: theme.colors.primary,
  },
  rowCard: {
    gap: 6,
    padding: theme.spacing[4],
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.surfaceContainerLow,
  },
  rowTitle: {
    fontFamily: theme.fonts.bodyMedium,
  },
  rowMeta: {
    color: theme.colors.onSurfaceMuted,
  },
  emptyText: {
    color: theme.colors.onSurfaceMuted,
  },
  sheetActions: {
    flexDirection: "row",
    gap: theme.spacing[3],
  },
});
