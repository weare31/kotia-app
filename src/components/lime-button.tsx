import React from "react";
import type { StyleProp, ViewStyle } from "react-native";
import { colors, radius, shadows } from "@/theme";
import { ArrowUpRightIcon, PlusIcon } from "./icons/kotia-icons";
import { KotiaText } from "./kotia-text";
import { PressableScale } from "./pressable-scale";

interface LimeButtonProps {
  label: string;
  onPress: () => void;
  icon?: "arrow" | "plus" | "none";
  size?: "sm" | "md" | "lg";
  glow?: boolean;
  fullWidth?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function LimeButton({
  label,
  onPress,
  icon = "arrow",
  size = "md",
  glow = false,
  fullWidth = false,
  disabled = false,
  style,
}: LimeButtonProps) {
  const height = size === "sm" ? 32 : size === "md" ? 36 : 48;
  const paddingHorizontal = size === "sm" ? 13 : size === "md" ? 16 : 20;

  return (
    <PressableScale
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      hitSlop={{ top: 6, bottom: 6, left: 4, right: 4 }}
      style={[
        {
          height,
          paddingHorizontal,
          borderRadius: radius.pill,
          backgroundColor: colors.brandLime,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: icon === "plus" ? 6 : 5,
          alignSelf: fullWidth ? "stretch" : "flex-start",
          boxShadow: glow ? shadows.fabGlow : undefined,
        },
        style,
      ]}
    >
      {icon === "plus" ? <PlusIcon size={size === "lg" ? 15 : 13} color={colors.textPrimary} /> : null}
      <KotiaText variant={size === "lg" ? "buttonLg" : "button"}>{label}</KotiaText>
      {icon === "arrow" ? <ArrowUpRightIcon size={size === "lg" ? 15 : 13} color={colors.textPrimary} /> : null}
    </PressableScale>
  );
}
