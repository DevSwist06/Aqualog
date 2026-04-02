import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { theme } from "@/theme/theme";

export function StatusChip({
  label,
  tone,
}: {
  label: string;
  tone: "healthy" | "warning" | "overdue";
}) {
  const toneStyle =
    tone === "healthy"
      ? styles.healthy
      : tone === "warning"
        ? styles.warning
        : styles.overdue;

  return (
    <View style={[styles.base, toneStyle]}>
      <Text style={[styles.text, tone === "overdue" ? styles.overdueText : null]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: theme.radius.sm,
  },
  healthy: {
    backgroundColor: theme.colors.tertiaryContainer,
  },
  warning: {
    backgroundColor: theme.colors.amberContainer,
  },
  overdue: {
    backgroundColor: theme.colors.errorContainer,
  },
  text: {
    fontFamily: theme.fonts.label,
    fontSize: 11,
    color: theme.colors.onTertiaryContainer,
    letterSpacing: 0.8,
  },
  overdueText: {
    color: theme.colors.onErrorContainer,
  },
});
