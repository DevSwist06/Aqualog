import React from "react";
import { StyleSheet, Text, TextProps } from "react-native";
import { theme } from "@/theme/theme";

export function DisplayText(props: TextProps) {
  return <Text {...props} style={[styles.display, props.style]} />;
}

export function HeadingText(props: TextProps) {
  return <Text {...props} style={[styles.heading, props.style]} />;
}

export function BodyText(props: TextProps) {
  return <Text {...props} style={[styles.body, props.style]} />;
}

export function LabelText(props: TextProps) {
  return <Text {...props} style={[styles.label, props.style]} />;
}

const styles = StyleSheet.create({
  display: {
    fontFamily: theme.fonts.display,
    fontSize: 34,
    lineHeight: 40,
    letterSpacing: -1,
    color: theme.colors.onSurface,
  },
  heading: {
    fontFamily: theme.fonts.heading,
    fontSize: 22,
    lineHeight: 28,
    color: theme.colors.onSurface,
  },
  body: {
    fontFamily: theme.fonts.body,
    fontSize: 15,
    lineHeight: 22,
    color: theme.colors.onSurface,
  },
  label: {
    fontFamily: theme.fonts.label,
    fontSize: 12,
    lineHeight: 16,
    textTransform: "uppercase",
    letterSpacing: 1.1,
    color: theme.colors.onSurfaceMuted,
  },
});
