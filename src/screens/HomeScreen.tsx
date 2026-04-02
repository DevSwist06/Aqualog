import React, { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { format, parseISO } from "date-fns";
import { useAppData } from "@/state/AppDataContext";
import { theme } from "@/theme/theme";
import { DashboardDeadline } from "@/types/models";
import { Screen } from "@/ui/Screen";
import { BodyText, DisplayText, HeadingText, LabelText } from "@/ui/Typography";
import { GradientButton } from "@/ui/GradientButton";
import { ModalSheet } from "@/ui/ModalSheet";
import { SecondaryButton } from "@/ui/SecondaryButton";
import { SurfaceCard } from "@/ui/SurfaceCard";
import { Field } from "@/ui/Field";
import { StatusChip } from "@/ui/StatusChip";

function BucketCard({
  title,
  tone,
  items,
  onCompleteFilter,
}: {
  title: string;
  tone: "overdue" | "warning" | "healthy";
  items: DashboardDeadline[];
  onCompleteFilter: (id: number) => void;
}) {
  if (!items.length) {
    return null;
  }

  return (
    <SurfaceCard>
      <View style={styles.bucketHeader}>
        <HeadingText>{title}</HeadingText>
        <StatusChip
          label={`${items.length} item${items.length > 1 ? "s" : ""}`}
          tone={tone}
        />
      </View>
      {items.map((item) => {
        const filterId = item.type === "filter" ? Number(item.id.split("-")[1]) : null;
        return (
          <View key={item.id} style={styles.deadlineRow}>
            <View style={styles.deadlineText}>
              <BodyText style={styles.deadlineTitle}>{item.title}</BodyText>
              <BodyText style={styles.deadlineSubtitle}>
                {item.subtitle} • {format(parseISO(item.dueDate), "MMM d")}
              </BodyText>
            </View>
            {filterId ? (
              <Pressable
                style={styles.inlineAction}
                onPress={() => onCompleteFilter(filterId)}
              >
                <LabelText style={styles.inlineActionText}>Mark done</LabelText>
              </Pressable>
            ) : null}
          </View>
        );
      })}
    </SurfaceCard>
  );
}

export function HomeScreen() {
  const { snapshot, isLoading, logWaterChange, markFilterComponentDone } = useAppData();
  const [logModalOpen, setLogModalOpen] = useState(false);
  const [volumePct, setVolumePct] = useState("25");
  const [notes, setNotes] = useState("");

  if (isLoading || !snapshot) {
    return (
      <Screen>
        <BodyText>Loading your aquarium ritual...</BodyText>
      </Screen>
    );
  }

  return (
    <Screen>
      <View style={styles.hero}>
        <LabelText>Submerged Gallery</LabelText>
        <DisplayText>A calm ledger for the living tank.</DisplayText>
        <BodyText style={styles.heroCopy}>
          Track replacements, cycle reminders, and active care windows in one quiet view.
        </BodyText>
      </View>

      <SurfaceCard>
        <View style={styles.bucketHeader}>
          <View>
            <LabelText>Today</LabelText>
            <HeadingText>{format(new Date(), "EEEE, MMMM d")}</HeadingText>
          </View>
          <StatusChip label="Cycle live" tone="healthy" />
        </View>
        <GradientButton label="Log Water Change" onPress={() => setLogModalOpen(true)} />
      </SurfaceCard>

      <BucketCard
        title="Overdue"
        tone="overdue"
        items={snapshot.dashboard.overdue}
        onCompleteFilter={(id) => void markFilterComponentDone(id)}
      />
      <BucketCard
        title="Due Today Or Tomorrow"
        tone="warning"
        items={snapshot.dashboard.dueSoon}
        onCompleteFilter={(id) => void markFilterComponentDone(id)}
      />
      <BucketCard
        title="Coming Up In 7 Days"
        tone="healthy"
        items={snapshot.dashboard.upcoming}
        onCompleteFilter={(id) => void markFilterComponentDone(id)}
      />

      <SurfaceCard>
        <LabelText>Active Snapshot</LabelText>
        <View style={styles.statsGrid}>
          <View style={styles.statTile}>
            <HeadingText>{snapshot.fish.length}</HeadingText>
            <BodyText>Fish entries</BodyText>
          </View>
          <View style={styles.statTile}>
            <HeadingText>{snapshot.filterComponents.length}</HeadingText>
            <BodyText>Filter components</BodyText>
          </View>
          <View style={styles.statTile}>
            <HeadingText>{snapshot.events.length}</HeadingText>
            <BodyText>Event records</BodyText>
          </View>
        </View>
      </SurfaceCard>

      <ModalSheet visible={logModalOpen} onClose={() => setLogModalOpen(false)}>
        <LabelText>Water Change</LabelText>
        <HeadingText>Log today’s refresh</HeadingText>
        <Field
          label="Volume percentage"
          value={volumePct}
          onChangeText={setVolumePct}
          keyboardType="numeric"
          placeholder="25"
        />
        <Field
          label="Notes"
          value={notes}
          onChangeText={setNotes}
          multiline
          placeholder="Anything notable from the change?"
        />
        <View style={styles.sheetActions}>
          <SecondaryButton label="Cancel" onPress={() => setLogModalOpen(false)} />
          <GradientButton
            label="Save Change"
            onPress={() => {
              void logWaterChange(Number(volumePct) || undefined, notes || undefined);
              setLogModalOpen(false);
              setNotes("");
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
  heroCopy: {
    color: theme.colors.onSurfaceMuted,
    maxWidth: "90%",
  },
  bucketHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: theme.spacing[4],
  },
  deadlineRow: {
    gap: 12,
    paddingTop: 8,
  },
  deadlineText: {
    gap: 4,
  },
  deadlineTitle: {
    fontFamily: theme.fonts.bodyMedium,
  },
  deadlineSubtitle: {
    color: theme.colors.onSurfaceMuted,
  },
  inlineAction: {
    alignSelf: "flex-start",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.surfaceContainerLow,
  },
  inlineActionText: {
    color: theme.colors.primary,
  },
  statsGrid: {
    gap: theme.spacing[4],
  },
  statTile: {
    backgroundColor: theme.colors.surfaceContainerLow,
    borderRadius: theme.radius.lg,
    padding: theme.spacing[4],
    gap: 6,
  },
  sheetActions: {
    flexDirection: "row",
    gap: theme.spacing[3],
  },
});
