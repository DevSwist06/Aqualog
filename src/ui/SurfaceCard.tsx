import React from "react";
import { StyleSheet, View, ViewProps } from "react-native";
import { theme } from "@/theme/theme";

export function SurfaceCard(props: ViewProps) {
  return <View {...props} style={[styles.card, props.style]} />;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surfaceContainerLowest,
    borderRadius: theme.radius.xl,
    padding: theme.spacing[5],
    gap: theme.spacing[4],
    ...theme.shadow.ambient,
  },
});
