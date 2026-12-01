import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { View } from "react-native";
import { IMAGE_ASSETS } from "@/data/assets";
import { colors, radius } from "@/theme";
import type { Place } from "@/types/models";
import { KotiaText } from "./kotia-text";
import { PressableScale } from "./pressable-scale";

interface CityDiscoveryCardProps {
  place: Place;
  onPress: () => void;
}

export function CityDiscoveryCard({ place, onPress }: CityDiscoveryCardProps) {
  return (
    <PressableScale
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={place.shortTitle}
      style={{
        flex: 1,
        height: 114,
        borderRadius: radius.cardSm,
        borderCurve: "continuous",
        overflow: "hidden",
        backgroundColor: colors.surfacePill,
        position: "relative",
      }}
    >
      <Image
        source={IMAGE_ASSETS[place.photo]}
        style={{ width: "100%", height: "100%" }}
        contentFit="cover"
      />
      <LinearGradient
        colors={[colors.scrimTransparent, colors.scrimMid, colors.scrimDark]}
        locations={[0, 0.55, 1]}
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 66,
          justifyContent: "flex-end",
          paddingHorizontal: 12,
          paddingBottom: 10,
        }}
      >
        <KotiaText variant="cardTitle" numberOfLines={1}>
          {place.shortTitle}
        </KotiaText>
      </LinearGradient>
    </PressableScale>
  );
}
