import React from "react";
import type { StyleProp, ViewStyle } from "react-native";
import { colors, radius, shadows } from "@/theme";
import { PressableScale } from "./pressable-scale";

interface CircleIconButtonProps {
  onPress: () => void;
  accessibilityLabel: string;
  size?: number;
  variant?: "pill" | "frosted" | "lime";
  elevated?: boolean;
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
}

export function CircleIconButton({
  onPress,
  accessibilityLabel,
  size = 36,
  variant = "pill",
  elevated = false,
  style,
  children,
}: CircleIconButtonProps) {
  const backgroundColor =
    variant === "frosted"
      ? colors.surfaceOverlayLight
      : variant === "lime"
        ? colors.brandLime
        : colors.surfacePill;

  return (
    <PressableScale
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      style={[
        {
          width: size,
          height: size,
          borderRadius: radius.pill,
          backgroundColor,
          alignItems: "center",
          justifyContent: "center",
          boxShadow: elevated ? shadows.milestoneBadge : undefined,
        },
        style,
      ]}
    >
      {children}
    </PressableScale>
  );
}
