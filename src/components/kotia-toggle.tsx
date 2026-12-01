import * as Haptics from "expo-haptics";
import React from "react";
import { Pressable, View } from "react-native";
import { colors, radius } from "@/theme";

interface KotiaToggleProps {
  value: boolean;
  onValueChange: () => void;
  accessibilityLabel: string;
}

export function KotiaToggle({ value, onValueChange, accessibilityLabel }: KotiaToggleProps) {
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      aria-checked={value}
      accessibilityLabel={accessibilityLabel}
      hitSlop={{ top: 10, bottom: 10, left: 8, right: 8 }}
      onPress={() => {
        if (process.env.EXPO_OS === "ios") {
          void Haptics.selectionAsync();
        }
        onValueChange();
      }}
      style={{
        width: 46,
        height: 28,
        borderRadius: radius.pill,
        backgroundColor: value ? colors.brandTeal : colors.toggleOff,
        padding: 3,
        justifyContent: "center",
        alignItems: value ? "flex-end" : "flex-start",
      }}
    >
      <View
        style={{
          width: 22,
          height: 22,
          borderRadius: radius.pill,
          backgroundColor: colors.surfaceWhite,
        }}
      />
    </Pressable>
  );
}
