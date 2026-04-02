import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import { theme } from "@/theme/theme";

export function SecondaryButton({
  label,
  onPress,
}: {
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={styles.button}>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: theme.spacing[5],
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.surfaceContainerHigh,
  },
  label: {
    fontFamily: theme.fonts.label,
    fontSize: 12,
    letterSpacing: 1,
    color: theme.colors.onSurface,
  },
});
