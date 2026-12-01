import React from "react";
import { ScrollView, View } from "react-native";
import { colors, radius, spacing } from "@/theme";
import { KotiaText } from "./kotia-text";
import { PressableScale } from "./pressable-scale";

interface FilterChipsProps {
  items: string[];
  selected: string;
  onSelect: (item: string) => void;
  wrap?: boolean;
  horizontalPadding?: number;
}

export function FilterChips({
  items,
  selected,
  onSelect,
  wrap = false,
  horizontalPadding = 0,
}: FilterChipsProps) {
  const renderChip = (item: string) => {
    const isActive = item === selected;
    return (
      <PressableScale
        key={item}
        onPress={() => onSelect(item)}
        haptic="selection"
        accessibilityRole="button"
        accessibilityState={{ selected: isActive }}
        accessibilityLabel={item}
        hitSlop={{ top: 6, bottom: 6, left: 2, right: 2 }}
        style={{
          height: 32,
          paddingHorizontal: 14,
          borderRadius: radius.pill,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: isActive ? colors.textPrimary : colors.surfaceWhite,
          borderWidth: isActive ? 0 : 1,
          borderColor: colors.borderSubtle,
        }}
      >
        <KotiaText variant={isActive ? "chipActive" : "chip"}>{item}</KotiaText>
      </PressableScale>
    );
  };

  if (wrap) {
    return (
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 7 }}>
        {items.map(renderChip)}
      </View>
    );
  }

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{
        gap: 7,
        paddingHorizontal: horizontalPadding,
        paddingVertical: 1,
      }}
    >
      {items.map(renderChip)}
    </ScrollView>
  );
}
