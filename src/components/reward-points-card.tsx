import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { View } from "react-native";
import { IMAGE_ASSETS } from "@/data/assets";
import { MILESTONE_TIERS } from "@/data/kutahya-seed";
import { computeRewardProgress } from "@/store/kotia-reducer";
import { colors, radius, shadows, spacing } from "@/theme";
import { CrownIcon } from "./icons/kotia-icons";
import { KotiaText } from "./kotia-text";
import { PressableScale } from "./pressable-scale";

interface RewardPointsCardProps {
  points: number;
  subtitle?: string;
  onPress?: () => void;
}

export function RewardPointsCard({
  points,
  subtitle = "Ödül puanı",
  onPress,
}: RewardPointsCardProps) {
  const { activeTierIndex, fillFraction } = computeRewardProgress(points);

  const cardContent = (
    <View
      style={{
        backgroundColor: colors.surfaceWhite,
        borderRadius: radius.card,
        borderCurve: "continuous",
        borderWidth: 1,
        borderColor: colors.borderSubtle,
        paddingTop: 14,
        paddingBottom: 14,
        paddingHorizontal: spacing.gutter,
        gap: 10,
        boxShadow: shadows.rewardCard,
      }}
    >
      {/* Top Row: Score + Gift Box */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <View style={{ gap: 2 }}>
          <KotiaText variant="rewardScore" selectable>
            {points}
          </KotiaText>
          <KotiaText variant="bodyBold">{subtitle}</KotiaText>
        </View>

        <View
          style={{
            width: 56,
            height: 54,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Image
            source={IMAGE_ASSETS["reward-gift-box"]}
            style={{ width: 54, height: 54 }}
            contentFit="contain"
          />
        </View>
      </View>

      {/* Bottom Milestone Track + Labels */}
      <View style={{ gap: 6 }}>
        <View style={{ height: 26, justifyContent: "center", position: "relative" }}>
          {/* Soft Lavender-Blush Track Rail */}
          <View
            style={{
              height: 18,
              borderRadius: radius.pill,
              backgroundColor: colors.rewardTrackBg,
              overflow: "hidden",
              justifyContent: "center",
              paddingHorizontal: 2,
            }}
          >
            {/* Dynamic Magenta-Violet Active Fill */}
            <LinearGradient
              colors={[colors.rewardBarStart, colors.rewardBarEnd]}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
              style={{
                width: `${Math.round(fillFraction * 100)}%`,
                height: 14,
                borderRadius: radius.pill,
              }}
            />
          </View>

          {/* 7 Aligned Milestone Markers */}
          <View
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 0,
              bottom: 0,
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            {MILESTONE_TIERS.map((tier, idx) => {
              const isCurrent = idx === activeTierIndex;
              const isReached = idx < activeTierIndex;
              return (
                <View
                  key={tier}
                  style={{
                    flex: 1,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {isCurrent ? (
                    <View
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: radius.pill,
                        backgroundColor: colors.surfaceWhite,
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: shadows.milestoneBadge,
                      }}
                    >
                      <CrownIcon size={13} color={colors.rewardCrown} />
                    </View>
                  ) : (
                    <View
                      style={{
                        width: isReached ? 7 : 6,
                        height: isReached ? 7 : 6,
                        borderRadius: radius.pill,
                        backgroundColor: isReached ? colors.surfaceWhite : colors.rewardDotMuted,
                      }}
                    />
                  )}
                </View>
              );
            })}
          </View>
        </View>

        {/* 7 Aligned Milestone Labels */}
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          {MILESTONE_TIERS.map((tier, idx) => {
            const isHighlighted = idx <= activeTierIndex;
            return (
              <View key={tier} style={{ flex: 1, alignItems: "center" }}>
                <KotiaText variant={isHighlighted ? "milestoneActive" : "milestoneMuted"}>
                  {tier}
                </KotiaText>
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );

  if (!onPress) return cardContent;

  return (
    <PressableScale
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${points} ${subtitle} ayrıntıları`}
      scaleTo={0.985}
    >
      {cardContent}
    </PressableScale>
  );
}
