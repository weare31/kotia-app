import { Image } from "expo-image";
import React from "react";
import { View } from "react-native";
import { IMAGE_ASSETS } from "@/data/assets";
import { colors, radius, shadows } from "@/theme";
import type { Place } from "@/types/models";
import { BookmarkIcon, StarIcon } from "./icons/kotia-icons";
import { KotiaText } from "./kotia-text";
import { PressableScale } from "./pressable-scale";
import { TONE_STYLES } from "./tone-styles";

interface PlaceGuideRowProps {
  place: Place;
  onPress: () => void;
  onToggleSave: () => void;
}

export function PlaceGuideRow({ place, onPress, onToggleSave }: PlaceGuideRowProps) {
  const tagTone = TONE_STYLES[place.categoryTone];

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        padding: 10,
        borderRadius: radius.cardMd,
        borderCurve: "continuous",
        backgroundColor: colors.surfaceWhite,
        borderWidth: 1,
        borderColor: colors.borderSubtle,
        boxShadow: shadows.rewardCard,
      }}
    >
      <PressableScale
        onPress={onPress}
        scaleTo={0.985}
        accessibilityRole="button"
        accessibilityLabel={`${place.name}, ${place.district}, ${place.rating} puan`}
        style={{
          flex: 1,
          flexDirection: "row",
          alignItems: "center",
          gap: 12,
        }}
      >
        <View
          style={{
            width: 62,
            height: 62,
            borderRadius: radius.md,
            borderCurve: "continuous",
            overflow: "hidden",
            backgroundColor: colors.surfacePill,
          }}
        >
          <Image
            source={IMAGE_ASSETS[place.photo]}
            style={{ width: 62, height: 62 }}
            contentFit="cover"
          />
        </View>

        <View style={{ flex: 1, gap: 4 }}>
          <KotiaText variant="itemTitle" numberOfLines={1}>
            {place.name}
          </KotiaText>

          <KotiaText variant="meta" numberOfLines={1}>
            {place.district} · {place.distance}
          </KotiaText>

          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 3 }}>
              <StarIcon size={12} color={colors.accentAmber} />
              <KotiaText variant="badge" style={{ fontSize: 11.5, fontVariant: ["tabular-nums"] }}>
                {place.rating}
              </KotiaText>
            </View>

            <View
              style={{
                paddingHorizontal: 8,
                paddingVertical: 2.5,
                borderRadius: radius.pill,
                backgroundColor: tagTone.bg,
              }}
            >
              <KotiaText variant="badge" style={{ fontSize: 10, color: tagTone.fg }}>
                {place.tag}
              </KotiaText>
            </View>
          </View>
        </View>
      </PressableScale>

      <PressableScale
        onPress={onToggleSave}
        haptic="selection"
        accessibilityRole="button"
        accessibilityLabel={place.isSaved ? `${place.name} kayıtlardan çıkar` : `${place.name} kaydet`}
        accessibilityState={{ selected: place.isSaved }}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        style={{
          width: 34,
          height: 34,
          borderRadius: radius.pill,
          backgroundColor: place.isSaved ? colors.surfaceTintTeal : colors.surfacePill,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <BookmarkIcon
          size={16}
          color={place.isSaved ? colors.textTealDark : colors.textPrimary}
          filled={place.isSaved}
        />
      </PressableScale>
    </View>
  );
}
