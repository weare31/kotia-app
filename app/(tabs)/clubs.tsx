import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CircleIconButton } from "@/components/circle-icon-button";
import { ClubCard } from "@/components/club-card";
import { CreatePlanBanner } from "@/components/create-plan-banner";
import { FilterChips } from "@/components/filter-chips";
import { CheckIcon, SearchIcon } from "@/components/icons/kotia-icons";
import { KotiaText } from "@/components/kotia-text";
import { LimeButton } from "@/components/lime-button";
import { PressableScale } from "@/components/pressable-scale";
import { IMAGE_ASSETS } from "@/data/assets";
import { useKotiaStore } from "@/store/kotia-store";
import { colors, radius, shadows, spacing } from "@/theme";

const CLUB_FILTERS = ["Tümü", "Sanat", "Doğa", "Fotoğraf", "Kahve"];

export default function ClubsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { state, dispatch } = useKotiaStore();
  const [filter, setFilter] = useState("Tümü");

  const featuredClub = useMemo(
    () => state.clubs.find((c) => c.isFeatured) ?? state.clubs[0],
    [state.clubs]
  );

  const gridClubs = useMemo(() => {
    const rest = state.clubs.filter((c) => c.id !== featuredClub?.id);
    if (filter === "Tümü") return rest;
    return state.clubs.filter((c) => c.filterKey === filter);
  }, [state.clubs, featuredClub?.id, filter]);

  const clubRows = useMemo(() => {
    const rows: (typeof gridClubs)[] = [];
    for (let i = 0; i < gridClubs.length; i += 2) {
      rows.push(gridClubs.slice(i, i + 2));
    }
    return rows;
  }, [gridClubs]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.surfaceCanvas }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{
          paddingTop: Math.max(insets.top, 12) + 6,
          paddingBottom: 30,
          gap: 16,
        }}
      >
        {/* Header */}
        <View
          style={{
            paddingHorizontal: spacing.gutter,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <View style={{ gap: 2 }}>
            <KotiaText variant="sectionTitle" style={{ fontSize: 22 }}>
              Kulüpler
            </KotiaText>
            <KotiaText variant="meta">
              {state.selectedCity} · {state.clubs.length} aktif topluluk
            </KotiaText>
          </View>

          <CircleIconButton
            onPress={() => router.push("/search")}
            accessibilityLabel="Kulüp ara"
          >
            <SearchIcon size={17} color={colors.textPrimary} />
          </CircleIconButton>
        </View>

        {/* Haftanın Kulübü Featured Card */}
        {featuredClub ? (
          <View style={{ paddingHorizontal: spacing.gutter }}>
            <View
              style={{
                backgroundColor: colors.surfaceWhite,
                borderRadius: radius.cardLg,
                borderCurve: "continuous",
                borderWidth: 1,
                borderColor: colors.borderSubtle,
                overflow: "hidden",
                boxShadow: shadows.rewardCard,
              }}
            >
              <PressableScale
                onPress={() => router.push(`/club/${featuredClub.id}`)}
                scaleTo={0.99}
                accessibilityRole="button"
                accessibilityLabel={`Haftanın kulübü: ${featuredClub.name}`}
                style={{ height: 152, position: "relative" }}
              >
                <Image
                  source={IMAGE_ASSETS[featuredClub.photo]}
                  style={{ width: "100%", height: "100%" }}
                  contentFit="cover"
                />
                <LinearGradient
                  colors={[colors.scrimTransparent, colors.scrimDark]}
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    bottom: 0,
                    height: 82,
                    justifyContent: "flex-end",
                    paddingHorizontal: 14,
                    paddingBottom: 12,
                  }}
                >
                  <KotiaText variant="cardTitle" style={{ fontSize: 18, lineHeight: 22 }}>
                    {featuredClub.name}
                  </KotiaText>
                </LinearGradient>

                <View
                  style={{
                    position: "absolute",
                    top: 12,
                    left: 12,
                    paddingHorizontal: 10,
                    paddingVertical: 4,
                    borderRadius: radius.pill,
                    backgroundColor: colors.brandLime,
                  }}
                >
                  <KotiaText variant="badge">Haftanın Kulübü</KotiaText>
                </View>

                <View
                  style={{
                    position: "absolute",
                    top: 12,
                    right: 12,
                    paddingHorizontal: 9,
                    paddingVertical: 4,
                    borderRadius: radius.pill,
                    backgroundColor: colors.surfaceOverlayDark,
                  }}
                >
                  <KotiaText variant="badge" style={{ color: colors.textOnDark }}>
                    {featuredClub.memberCount} üye
                  </KotiaText>
                </View>
              </PressableScale>

              <View
                style={{
                  padding: 14,
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                }}
              >
                <PressableScale
                  onPress={() => router.push(`/club/${featuredClub.id}`)}
                  scaleTo={0.99}
                  accessibilityRole="button"
                  accessibilityLabel={`${featuredClub.name} detaylarını aç`}
                  style={{ flex: 1, gap: 3 }}
                >
                  <KotiaText variant="bodyBold">{featuredClub.cadence}</KotiaText>
                  <KotiaText variant="meta" numberOfLines={2}>
                    {featuredClub.description}
                  </KotiaText>
                </PressableScale>

                {featuredClub.isJoined ? (
                  <PressableScale
                    onPress={() =>
                      dispatch({ type: "TOGGLE_JOIN_CLUB", clubId: featuredClub.id })
                    }
                    accessibilityRole="button"
                    accessibilityLabel="Kulüp üyeliğinden çık"
                    style={{
                      height: 36,
                      paddingHorizontal: 13,
                      borderRadius: radius.pill,
                      backgroundColor: colors.surfaceTintTeal,
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 5,
                    }}
                  >
                    <CheckIcon size={13} color={colors.textTealDark} />
                    <KotiaText variant="button" style={{ color: colors.textTealDark }}>
                      Üyesin
                    </KotiaText>
                  </PressableScale>
                ) : (
                  <LimeButton
                    label="Katıl"
                    size="md"
                    onPress={() =>
                      dispatch({ type: "TOGGLE_JOIN_CLUB", clubId: featuredClub.id })
                    }
                  />
                )}
              </View>
            </View>
          </View>
        ) : null}

        {/* Filter Chips */}
        <FilterChips
          items={CLUB_FILTERS}
          selected={filter}
          onSelect={setFilter}
          horizontalPadding={spacing.gutter}
        />

        {/* 2-Column Club Grid */}
        <View style={{ paddingHorizontal: spacing.gutter, gap: 11 }}>
          {clubRows.map((row, rIdx) => (
            <View key={`club-row-${rIdx}`} style={{ flexDirection: "row", gap: 11 }}>
              {row.map((club) => (
                <ClubCard
                  key={club.id}
                  club={club}
                  onPress={() => router.push(`/club/${club.id}`)}
                />
              ))}
              {row.length === 1 ? <View style={{ flex: 1 }} /> : null}
            </View>
          ))}
        </View>

        {/* Create Club / Plan Banner */}
        <View style={{ paddingHorizontal: spacing.gutter }}>
          <CreatePlanBanner
            title="Kendi kulübünü başlat"
            subtitle="Kütahya'daki ortak ilgi alanlarını haftalık buluşmalarla büyüt"
            ctaLabel="Kulüp aç"
            onPress={() => router.push("/create-meetup")}
          />
        </View>
      </ScrollView>
    </View>
  );
}
