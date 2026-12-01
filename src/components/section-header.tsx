import React from "react";
import { View } from "react-native";
import { colors, spacing } from "@/theme";
import { BrushAccent, ChevronRightIcon } from "./icons/kotia-icons";
import { KotiaText } from "./kotia-text";
import { PressableScale } from "./pressable-scale";

interface SectionHeaderProps {
  title: string;
  brushColor: string;
  brushWidth?: number;
  actionLabel?: string;
  onActionPress?: () => void;
}

export function SectionHeader({
  title,
  brushColor,
  brushWidth = 54,
  actionLabel,
  onActionPress,
}: SectionHeaderProps) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <View style={{ gap: spacing.xxs }}>
        <KotiaText variant="sectionTitle">{title}</KotiaText>
        <BrushAccent color={brushColor} width={brushWidth} />
      </View>

      {actionLabel && onActionPress ? (
        <PressableScale
          onPress={onActionPress}
          haptic="selection"
          accessibilityRole="button"
          accessibilityLabel={actionLabel}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 3,
          }}
        >
          <KotiaText variant="actionLink">{actionLabel}</KotiaText>
          <ChevronRightIcon size={12} color={colors.textSecondary} />
        </PressableScale>
      ) : null}
    </View>
  );
}
