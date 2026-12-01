import { Image } from "expo-image";
import React from "react";
import { View } from "react-native";
import { IMAGE_ASSETS } from "@/data/assets";
import { colors, radius, shadows } from "@/theme";
import type { Club } from "@/types/models";
import { ArrowUpRightIcon } from "./icons/kotia-icons";
import { KotiaText } from "./kotia-text";
import { PressableScale } from "./pressable-scale";
import { TONE_STYLES } from "./tone-styles";

interface ClubCardProps {
  club: Club;
  onPress: () => void;
}

export function ClubCard({ club, onPress }: ClubCardProps) {
  const tagStyle = TONE_STYLES[club.categoryTone];

  return (
    <PressableScale
      onPress={onPress}
      scaleTo={0.98}
      accessibilityRole="button"
      accessibilityLabel={`${club.name}, ${club.memberCount} üye`}
      style={{
        flex: 1,
        backgroundColor: colors.surfaceWhite,
        borderRadius: radius.card,
        borderCurve: "continuous",
        borderWidth: 1,
        borderColor: colors.borderSubtle,
        paddingTop: 8,
        paddingBottom: 11,
        paddingHorizontal: 8,
        gap: 9,
        boxShadow: shadows.rewardCard,
      }}
    >
      {/* Cover Photo + Member Count Badge */}
      <View
        style={{
          height: 86,
          borderRadius: radius.md,
          borderCurve: "continuous",
          overflow: "hidden",
          position: "relative",
          backgroundColor: colors.surfacePill,
        }}
      >
        <Image
          source={IMAGE_ASSETS[club.photo]}
          style={{ width: "100%", height: "100%" }}
          contentFit="cover"
        />
        <View
          style={{
            position: "absolute",
            top: 7,
            right: 7,
            paddingHorizontal: 8,
            paddingVertical: 3,
            borderRadius: radius.pill,
            backgroundColor: colors.surfaceOverlayDark,
          }}
        >
          <KotiaText variant="badge" style={{ fontSize: 10, color: colors.textOnDark }}>
            {club.memberCount} üye
          </KotiaText>
        </View>
      </View>

      {/* Body Info */}
      <View style={{ paddingHorizontal: 4, gap: 6 }}>
        <View
          style={{
            alignSelf: "flex-start",
            paddingHorizontal: 7,
            paddingVertical: 2.5,
            borderRadius: radius.pill,
            backgroundColor: tagStyle.bg,
          }}
        >
          <KotiaText variant="badge" style={{ fontSize: 10, color: tagStyle.fg }}>
            {club.category}
          </KotiaText>
        </View>

        <KotiaText variant="itemTitle" numberOfLines={1}>
          {club.shortName}
        </KotiaText>

        {/* Bottom Member Stack + Arrow */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            {club.memberAvatars.slice(0, 2).map((key, idx) => (
              <View
                key={`${club.id}-${key}-${idx}`}
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: radius.pill,
                  borderWidth: 1.8,
                  borderColor: colors.surfaceWhite,
                  overflow: "hidden",
                  marginLeft: idx === 0 ? 0 : -6,
                  zIndex: 2 - idx,
                }}
              >
                <Image
                  source={IMAGE_ASSETS[key]}
                  style={{ width: 20, height: 20 }}
                  contentFit="cover"
                />
              </View>
            ))}
          </View>

          <View
            style={{
              width: 24,
              height: 24,
              borderRadius: radius.pill,
              backgroundColor: colors.surfacePill,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ArrowUpRightIcon size={12} color={colors.textPrimary} />
          </View>
        </View>
      </View>
    </PressableScale>
  );
}
