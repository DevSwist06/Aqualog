import React from "react";
import { StyleSheet, TextInput, TextInputProps, View } from "react-native";
import { LabelText } from "@/ui/Typography";
import { theme } from "@/theme/theme";

export function Field({
  label,
  multiline,
  ...props
}: TextInputProps & { label: string }) {
  return (
    <View style={styles.group}>
      <LabelText>{label}</LabelText>
      <TextInput
        {...props}
        multiline={multiline}
        placeholderTextColor={theme.colors.onSurfaceMuted}
        style={[styles.input, multiline ? styles.multiline : null, props.style]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  group: {
    gap: 10,
  },
  input: {
    minHeight: 52,
    borderRadius: theme.radius.sm,
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: theme.colors.surfaceContainerHigh,
    color: theme.colors.onSurface,
    fontFamily: theme.fonts.body,
    fontSize: 15,
  },
  multiline: {
    minHeight: 108,
    textAlignVertical: "top",
  },
});
