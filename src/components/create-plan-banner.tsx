import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { View } from "react-native";
import { colors, radius, shadows } from "@/theme";
import { KotiaText } from "./kotia-text";
import { LimeButton } from "./lime-button";

interface CreatePlanBannerProps {
  title: string;
  subtitle: string;
  ctaLabel: string;
  onPress: () => void;
}

export function CreatePlanBanner({
  title,
  subtitle,
  ctaLabel,
  onPress,
}: CreatePlanBannerProps) {
  return (
    <LinearGradient
      colors={[colors.bannerGradStart, colors.bannerGradEnd]}
      start={{ x: 0, y: 0.5 }}
      end={{ x: 1, y: 0.5 }}
      style={{
        borderRadius: radius.card,
        borderCurve: "continuous",
        borderWidth: 1,
        borderColor: colors.borderLavender,
        paddingVertical: 14,
        paddingHorizontal: 15,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        boxShadow: shadows.rewardCard,
      }}
    >
      <View style={{ flex: 1, gap: 3 }}>
        <KotiaText variant="subSectionTitle">{title}</KotiaText>
        <KotiaText variant="meta" numberOfLines={2}>
          {subtitle}
        </KotiaText>
      </View>

      <LimeButton label={ctaLabel} icon="plus" size="md" onPress={onPress} />
    </LinearGradient>
  );
}
