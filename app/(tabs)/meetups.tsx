import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CircleIconButton } from "@/components/circle-icon-button";
import { FilterChips } from "@/components/filter-chips";
import {
  CalendarIcon,
  MessageIcon,
  PinTealIcon,
  SearchIcon,
} from "@/components/icons/kotia-icons";
import { KotiaText } from "@/components/kotia-text";
import { LimeButton } from "@/components/lime-button";
import { MeetupListRow } from "@/components/meetup-list-row";
import { PressableScale } from "@/components/pressable-scale";
import { useKotiaStore } from "@/store/kotia-store";
import { colors, fonts, radius, shadows, spacing } from "@/theme";

type SegmentKey = "discover" | "joined" | "past";

const SEGMENTS: { key: SegmentKey; label: string }[] = [
  { key: "discover", label: "Keşfet" },
  { key: "joined", label: "Katıldıklarım" },
  { key: "past", label: "Geçmiş" },
];

const CATEGORIES = ["Tümü", "Kahve", "Doğa", "Sanat", "Müzik", "Bisiklet", "Fotoğraf", "Oyun"];

export default function MeetupsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { state, dispatch } = useKotiaStore();
  const [segment, setSegment] = useState<SegmentKey>("discover");
  const [category, setCategory] = useState("Tümü");

  const nextJoined = useMemo(
    () => state.meetups.find((m) => m.isJoined && !m.isPast),
    [state.meetups]
  );

  const filteredMeetups = useMemo(() => {
    let list = state.meetups;
    if (segment === "discover") {
      list = list.filter((m) => !m.isPast);
    } else if (segment === "joined") {
      list = list.filter((m) => m.isJoined && !m.isPast);
    } else {
      list = list.filter((m) => m.isPast);
    }
    if (category !== "Tümü") {
      list = list.filter((m) => m.category === category);
    }
    return list;
  }, [state.meetups, segment, category]);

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
              Buluşmalar
            </KotiaText>
            <KotiaText variant="meta">
              {state.selectedCity} · {state.meetups.filter((m) => !m.isPast).length} aktif plan
            </KotiaText>
          </View>

          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <CircleIconButton
              onPress={() => router.push("/calendar")}
              accessibilityLabel="Buluşma takvimi"
            >
              <CalendarIcon size={17} color={colors.textPrimary} />
            </CircleIconButton>
            <CircleIconButton
              onPress={() => router.push("/search")}
              accessibilityLabel="Buluşma ara"
            >
              <SearchIcon size={17} color={colors.textPrimary} />
            </CircleIconButton>
          </View>
        </View>

        {/* 3-Way Segmented Control */}
        <View style={{ paddingHorizontal: spacing.gutter }}>
          <View
            style={{
              flexDirection: "row",
              backgroundColor: colors.surfacePill,
              borderRadius: radius.pill,
              padding: 4,
              gap: 4,
            }}
          >
            {SEGMENTS.map((item) => {
              const active = segment === item.key;
              return (
                <PressableScale
                  key={item.key}
                  onPress={() => setSegment(item.key)}
                  haptic="selection"
                  accessibilityRole="tab"
                  accessibilityState={{ selected: active }}
                  accessibilityLabel={item.label}
                  style={{
                    flex: 1,
                    height: 36,
                    borderRadius: radius.pill,
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: active ? colors.surfaceWhite : "transparent",
                    boxShadow: active ? shadows.rewardCard : undefined,
                  }}
                >
                  <KotiaText
                    variant="chip"
                    style={{
                      fontFamily: active ? fonts.extraBold : fonts.semiBold,
                      color: active ? colors.textPrimary : colors.textSecondary,
                    }}
                  >
                    {item.label}
                  </KotiaText>
                </PressableScale>
              );
            })}
          </View>
        </View>

        {/* Category Filter Chips */}
        <FilterChips
          items={CATEGORIES}
          selected={category}
          onSelect={setCategory}
          horizontalPadding={spacing.gutter}
        />

        {/* Compact Joined Indigo Ticket Card */}
        {segment !== "past" && nextJoined ? (
          <View style={{ paddingHorizontal: spacing.gutter }}>
            <View
              style={{
                borderRadius: radius.cardLg,
                borderCurve: "continuous",
                overflow: "hidden",
                boxShadow: shadows.heroCard,
              }}
            >
              <LinearGradient
                colors={[colors.brandIndigoTop, colors.brandIndigoDeep]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{
                  padding: 16,
                  gap: 12,
                }}
              >
                <PressableScale
                  onPress={() => router.push(`/meetup/${nextJoined.id}`)}
                  scaleTo={0.99}
                  accessibilityRole="button"
                  accessibilityLabel={`Sıradaki buluşman: ${nextJoined.title}`}
                  style={{ gap: 10 }}
                >
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <View
                      style={{
                        paddingHorizontal: 10,
                        paddingVertical: 4,
                        borderRadius: radius.pill,
                        backgroundColor: colors.surfaceGlassWhite,
                      }}
                    >
                      <KotiaText variant="eyebrow" style={{ color: colors.brandLime }}>
                        SIRADAKİ PLANIN · {nextJoined.dayLabel} {nextJoined.time}
                      </KotiaText>
                    </View>

                    <KotiaText variant="meta" style={{ color: colors.textOnDarkMuted }}>
                      +{nextJoined.rewardPoints} puan
                    </KotiaText>
                  </View>

                  <View style={{ gap: 4 }}>
                    <KotiaText variant="cardTitle" style={{ fontSize: 18, lineHeight: 22 }}>
                      {nextJoined.title}
                    </KotiaText>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
                      <PinTealIcon size={13} color={colors.brandTeal} />
                      <KotiaText variant="meta" style={{ color: colors.textOnDarkMuted }}>
                        {nextJoined.venue} · {nextJoined.attendeeIds.length} kişi geliyor
                      </KotiaText>
                    </View>
                  </View>
                </PressableScale>

                <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                  <PressableScale
                    onPress={() => router.push(`/chat/${nextJoined.id}`)}
                    accessibilityRole="button"
                    accessibilityLabel="Grup sohbetini aç"
                    style={{
                      flex: 1,
                      height: 36,
                      borderRadius: radius.pill,
                      backgroundColor: colors.brandLime,
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 6,
                    }}
                  >
                    <MessageIcon size={15} color={colors.textPrimary} />
                    <KotiaText variant="button">Sohbete Git</KotiaText>
                  </PressableScale>

                  <PressableScale
                    onPress={() => router.push(`/meetup/${nextJoined.id}`)}
                    accessibilityRole="button"
                    accessibilityLabel="Buluşma detayları"
                    style={{
                      height: 36,
                      paddingHorizontal: 14,
                      borderRadius: radius.pill,
                      backgroundColor: colors.surfaceGlassWhite,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <KotiaText variant="button" style={{ color: colors.textOnDark }}>
                      Detay
                    </KotiaText>
                  </PressableScale>
                </View>
              </LinearGradient>
            </View>
          </View>
        ) : null}

        {/* List Section */}
        <View style={{ paddingHorizontal: spacing.gutter, gap: 10 }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <KotiaText variant="subSectionTitle">
              {segment === "discover"
                ? "Bu hafta Kütahya'da"
                : segment === "joined"
                  ? "Katıldığın buluşmalar"
                  : "Tamamlanan buluşmalar"}
            </KotiaText>
            <KotiaText variant="meta">{filteredMeetups.length} buluşma</KotiaText>
          </View>

          {filteredMeetups.length > 0 ? (
            filteredMeetups.map((meetup) => (
              <MeetupListRow
                key={meetup.id}
                meetup={meetup}
                actionLabelOverride={segment === "past" ? "İncele" : undefined}
                onPress={() => router.push(`/meetup/${meetup.id}`)}
                onJoinPress={
                  segment === "past"
                    ? () => router.push(`/meetup/${meetup.id}`)
                    : () => dispatch({ type: "TOGGLE_JOIN_MEETUP", meetupId: meetup.id })
                }
              />
            ))
          ) : (
            <View
              style={{
                backgroundColor: colors.surfaceWhite,
                borderRadius: radius.card,
                borderCurve: "continuous",
                borderWidth: 1,
                borderColor: colors.borderSubtle,
                padding: 20,
                alignItems: "center",
                gap: 10,
                boxShadow: shadows.rewardCard,
              }}
            >
              <KotiaText variant="subSectionTitle">Henüz eşleşen buluşma yok</KotiaText>
              <KotiaText variant="meta" style={{ textAlign: "center" }}>
                Farklı bir kategori seçebilir veya kendi buluşmanı hemen oluşturabilirsin.
              </KotiaText>
              <LimeButton
                label="Buluşma oluştur"
                icon="plus"
                onPress={() => router.push("/create-meetup")}
              />
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
