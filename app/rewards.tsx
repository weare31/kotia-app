import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, View } from "react-native";
import {
  CheckIcon,
  ChevronRightIcon,
  CrownIcon,
  GiftIcon,
} from "@/components/icons/kotia-icons";
import { KotiaText } from "@/components/kotia-text";
import { LimeButton } from "@/components/lime-button";
import { PressableScale } from "@/components/pressable-scale";
import { RewardPointsCard } from "@/components/reward-points-card";
import { ScreenHeaderBar } from "@/components/screen-header-bar";
import { TONE_STYLES } from "@/components/tone-styles";
import { MILESTONE_TIERS } from "@/data/kutahya-seed";
import { computeRewardProgress } from "@/store/kotia-reducer";
import { useKotiaStore } from "@/store/kotia-store";
import { colors, radius, shadows, spacing } from "@/theme";

export default function RewardsScreen() {
  const router = useRouter();
  const { state, dispatch } = useKotiaStore();
  const { activeTierIndex, levelNumber } = computeRewardProgress(state.rewardPoints);
  const nextTier = MILESTONE_TIERS[Math.min(activeTierIndex + 1, MILESTONE_TIERS.length - 1)];
  const pointsToNext = Math.max(0, nextTier - state.rewardPoints);

  const missionRoutes: Record<string, string> = {
    "mission-join": "/meetups",
    "mission-create": "/create-meetup",
    "mission-invite": "/available-friends",
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.surfaceCanvas }}>
      <ScreenHeaderBar title="Ödül Puanları" subtitle="Kütahya ayrıcalıkları" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: spacing.gutter,
          paddingTop: 6,
          paddingBottom: 32,
          gap: 18,
        }}
      >
        <RewardPointsCard points={state.rewardPoints} subtitle="Güncel Kotia puanın" />

        {/* Level Badge */}
        <View
          style={{
            backgroundColor: colors.surfaceTintLavender,
            borderRadius: radius.cardMd,
            borderCurve: "continuous",
            padding: 14,
            flexDirection: "row",
            alignItems: "center",
            gap: 12,
          }}
        >
          <View
            style={{
              width: 40,
              height: 40,
              borderRadius: radius.pill,
              backgroundColor: colors.surfaceWhite,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <CrownIcon size={18} color={colors.rewardCrown} />
          </View>
          <View style={{ flex: 1, gap: 2 }}>
            <KotiaText variant="itemTitle" style={{ color: colors.textLavenderDark }}>
              Seviye {levelNumber} · Kütahya Kaşifi
            </KotiaText>
            <KotiaText variant="meta" style={{ color: colors.textLavenderDark }}>
              {pointsToNext > 0
                ? `${nextTier} puan seviyesine ${pointsToNext} puan kaldı`
                : "En yüksek kaşif seviyesine ulaştın!"}
            </KotiaText>
          </View>
        </View>

        {/* Redeemable Kütahya Perks */}
        <View style={{ gap: 10 }}>
          <KotiaText variant="subSectionTitle">Kullanılabilir ayrıcalıklar</KotiaText>
          <View style={{ gap: 10 }}>
            {state.perks.map((perk) => {
              const tone = TONE_STYLES[perk.tone];
              const canRedeem = state.rewardPoints >= perk.cost && !perk.redeemedCode;

              return (
                <View
                  key={perk.id}
                  style={{
                    backgroundColor: colors.surfaceWhite,
                    borderRadius: radius.card,
                    borderCurve: "continuous",
                    borderWidth: 1,
                    borderColor: colors.borderSubtle,
                    padding: 14,
                    gap: 12,
                    boxShadow: shadows.rewardCard,
                  }}
                >
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: 10,
                    }}
                  >
                    <View style={{ flex: 1, gap: 4 }}>
                      <View
                        style={{
                          alignSelf: "flex-start",
                          paddingHorizontal: 9,
                          paddingVertical: 3,
                          borderRadius: radius.pill,
                          backgroundColor: tone.bg,
                        }}
                      >
                        <KotiaText
                          variant="badge"
                          style={{ color: tone.fg, fontVariant: ["tabular-nums"] }}
                        >
                          {perk.cost} puan
                        </KotiaText>
                      </View>
                      <KotiaText variant="itemTitle">{perk.title}</KotiaText>
                      <KotiaText variant="meta">{perk.subtitle}</KotiaText>
                    </View>

                    <View
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: radius.md,
                        backgroundColor: tone.bg,
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <GiftIcon size={18} color={tone.fg} />
                    </View>
                  </View>

                  {perk.redeemedCode ? (
                    <View
                      style={{
                        backgroundColor: colors.surfaceTintLime,
                        borderRadius: radius.md,
                        borderWidth: 1.5,
                        borderStyle: "dashed",
                        borderColor: colors.textPrimary,
                        padding: 11,
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 10,
                      }}
                    >
                      <View style={{ gap: 2 }}>
                        <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                          <CheckIcon size={12} color={colors.textPrimary} />
                          <KotiaText variant="badge">Kupon kodun hazır</KotiaText>
                        </View>
                        <KotiaText
                          variant="screenHeader"
                          selectable
                          style={{ fontSize: 15, letterSpacing: 0.6 }}
                        >
                          {perk.redeemedCode}
                        </KotiaText>
                      </View>

                      <PressableScale
                        onPress={() => router.push(perk.targetRoute as never)}
                        style={{
                          paddingHorizontal: 11,
                          paddingVertical: 7,
                          borderRadius: radius.pill,
                          backgroundColor: colors.surfaceWhite,
                        }}
                      >
                        <KotiaText variant="badge">Mekana git</KotiaText>
                      </PressableScale>
                    </View>
                  ) : canRedeem ? (
                    <LimeButton
                      label={`${perk.cost} Puanla Kullan`}
                      size="md"
                      fullWidth
                      onPress={() => dispatch({ type: "REDEEM_PERK", perkId: perk.id })}
                    />
                  ) : (
                    <View
                      style={{
                        height: 36,
                        borderRadius: radius.pill,
                        backgroundColor: colors.surfacePill,
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <KotiaText variant="meta">
                        {perk.cost - state.rewardPoints} puan daha gerekli
                      </KotiaText>
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        </View>

        {/* Missions */}
        <View style={{ gap: 10 }}>
          <KotiaText variant="subSectionTitle">Puan kazanma görevleri</KotiaText>
          <View style={{ gap: 9 }}>
            {state.missions.map((mission) => (
              <PressableScale
                key={mission.id}
                onPress={() =>
                  router.push((missionRoutes[mission.id] ?? "/meetups") as never)
                }
                scaleTo={0.985}
                accessibilityRole="button"
                accessibilityLabel={`${mission.title}, artı ${mission.points} puan`}
                style={{
                  backgroundColor: colors.surfaceWhite,
                  borderRadius: radius.cardMd,
                  borderCurve: "continuous",
                  borderWidth: 1,
                  borderColor: colors.borderSubtle,
                  padding: 13,
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 10,
                  boxShadow: shadows.rewardCard,
                }}
              >
                <View style={{ flex: 1, gap: 2 }}>
                  <KotiaText variant="itemTitle">{mission.title}</KotiaText>
                  <KotiaText variant="meta">{mission.subtitle}</KotiaText>
                </View>

                <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                  <View
                    style={{
                      paddingHorizontal: 9,
                      paddingVertical: 4,
                      borderRadius: radius.pill,
                      backgroundColor: colors.surfaceTintLime,
                    }}
                  >
                    <KotiaText variant="badge">+{mission.points} puan</KotiaText>
                  </View>
                  <ChevronRightIcon size={14} color={colors.textSecondary} />
                </View>
              </PressableScale>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
