import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { theme } from "@/theme/theme";

export function GradientButton({
  label,
  onPress,
}: {
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={styles.wrapper}>
      <LinearGradient colors={[theme.colors.primary, theme.colors.primaryContainer]} style={styles.button}>
        <Text style={styles.label}>{label}</Text>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: theme.radius.full,
    overflow: "hidden",
  },
  button: {
    minHeight: 54,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: theme.radius.full,
    paddingHorizontal: theme.spacing[6],
  },
  label: {
    fontFamily: theme.fonts.label,
    fontSize: 13,
    letterSpacing: 1,
    color: theme.colors.onPrimary,
  },
});
