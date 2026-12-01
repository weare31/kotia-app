import { useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CircleIconButton } from "@/components/circle-icon-button";
import { CityDiscoveryCard } from "@/components/city-discovery-card";
import { ClubCard } from "@/components/club-card";
import { CreatePlanBanner } from "@/components/create-plan-banner";
import { FilterChips } from "@/components/filter-chips";
import { HeroTicketCard } from "@/components/hero-ticket-card";
import {
  ChevronDownIcon,
  PinTealIcon,
  SearchIcon,
} from "@/components/icons/kotia-icons";
import { KotiaText } from "@/components/kotia-text";
import { MeetupListRow } from "@/components/meetup-list-row";
import { PlaceGuideRow } from "@/components/place-guide-row";
import { PressableScale } from "@/components/pressable-scale";
import { RewardPointsCard } from "@/components/reward-points-card";
import { SectionHeader } from "@/components/section-header";
import { StoryAvatar } from "@/components/story-avatar";
import { useKotiaStore } from "@/store/kotia-store";
import { colors, radius, spacing } from "@/theme";

const HOME_FILTERS = ["Tümü", "Kahve", "Doğa", "Sanat", "Müzik", "Bisiklet"];

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { state, dispatch } = useKotiaStore();
  const [activeFilter, setActiveFilter] = useState("Tümü");

  const featuredMeetup = useMemo(
    () => state.meetups.find((m) => m.isFeatured) ?? state.meetups[0],
    [state.meetups]
  );

  const cityDiscoveryPlaces = useMemo(
    () => state.places.filter((p) => p.isCityDiscovery).slice(0, 2),
    [state.places]
  );

  const upcomingMeetups = useMemo(() => {
    const base = state.meetups.filter((m) => !m.isPast && m.id !== featuredMeetup?.id);
    if (activeFilter === "Tümü") return base.slice(0, 4);
    return base.filter((m) => m.category === activeFilter);
  }, [state.meetups, featuredMeetup?.id, activeFilter]);

  const activeClubs = useMemo(
    () => state.clubs.filter((c) => !c.isFeatured).slice(0, 2),
    [state.clubs]
  );

  const weeklyPlaces = useMemo(
    () => state.places.filter((p) => p.isWeeklySpot),
    [state.places]
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.surfaceCanvas }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{
          paddingTop: Math.max(insets.top, 12) + 6,
          paddingBottom: 30,
          gap: 18,
        }}
      >
        {/* Top App Bar */}
        <View
          style={{
            paddingHorizontal: spacing.gutter,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <KotiaText variant="logo">kotia</KotiaText>

          <PressableScale
            onPress={() => router.push("/location-picker")}
            haptic="selection"
            accessibilityRole="button"
            accessibilityLabel={`Konum değiştir, şu an ${state.selectedCity}`}
            style={{
              height: 36,
              paddingHorizontal: 14,
              borderRadius: radius.pill,
              backgroundColor: colors.surfacePill,
              flexDirection: "row",
              alignItems: "center",
              gap: 6,
            }}
          >
            <PinTealIcon size={15} color={colors.brandTeal} />
            <KotiaText variant="bodyBold" style={{ fontSize: 13.5 }}>
              {state.selectedCity}
            </KotiaText>
            <ChevronDownIcon size={13} color={colors.textPrimary} />
          </PressableScale>

          <CircleIconButton
            onPress={() => router.push("/search")}
            accessibilityLabel="Buluşma, mekan veya kulüp ara"
          >
            <SearchIcon size={17} color={colors.textPrimary} />
          </CircleIconButton>
        </View>

        {/* Reward Points Progress Card */}
        <View style={{ paddingHorizontal: spacing.gutter }}>
          <RewardPointsCard
            points={state.rewardPoints}
            onPress={() => router.push("/rewards")}
          />
        </View>

        {/* Kimler müsait? */}
        <View style={{ gap: 12 }}>
          <View style={{ paddingHorizontal: spacing.gutter }}>
            <SectionHeader
              title="Kimler müsait?"
              brushColor={colors.brandLavender}
              brushWidth={58}
              actionLabel="Tümünü gör"
              onActionPress={() => router.push("/available-friends")}
            />
          </View>

          <View
            style={{
              paddingHorizontal: spacing.gutter,
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "flex-start",
            }}
          >
            {state.friends.map((friend) => (
              <StoryAvatar
                key={friend.id}
                user={friend}
                onPress={() => router.push(`/user/${friend.id}`)}
              />
            ))}
          </View>
        </View>

        {/* Featured Indigo Ticket Hero Card */}
        {featuredMeetup ? (
          <View style={{ paddingHorizontal: spacing.gutter }}>
            <HeroTicketCard
              meetup={featuredMeetup}
              onCardPress={() => router.push(`/meetup/${featuredMeetup.id}`)}
              onActionPress={() => {
                if (featuredMeetup.isJoined) {
                  router.push(`/meetup/${featuredMeetup.id}`);
                } else {
                  dispatch({ type: "TOGGLE_JOIN_MEETUP", meetupId: featuredMeetup.id });
                }
              }}
            />
          </View>
        ) : null}

        {/* Şehirde ne var? */}
        <View style={{ paddingHorizontal: spacing.gutter, gap: 12 }}>
          <SectionHeader
            title="Şehirde ne var?"
            brushColor={colors.brandTeal}
            brushWidth={62}
            actionLabel="Harita"
            onActionPress={() => router.push("/map")}
          />

          <View style={{ flexDirection: "row", gap: 11 }}>
            {cityDiscoveryPlaces.map((place) => (
              <CityDiscoveryCard
                key={place.id}
                place={place}
                onPress={() => router.push(`/place/${place.id}`)}
              />
            ))}
          </View>
        </View>

        {/* Yaklaşan buluşmalar */}
        <View style={{ gap: 12 }}>
          <View style={{ paddingHorizontal: spacing.gutter }}>
            <SectionHeader
              title="Yaklaşan buluşmalar"
              brushColor={colors.brandLavender}
              brushWidth={68}
              actionLabel="Tümü"
              onActionPress={() => router.push("/meetups")}
            />
          </View>

          <FilterChips
            items={HOME_FILTERS}
            selected={activeFilter}
            onSelect={setActiveFilter}
            horizontalPadding={spacing.gutter}
          />

          <View style={{ paddingHorizontal: spacing.gutter, gap: 9 }}>
            {upcomingMeetups.length > 0 ? (
              upcomingMeetups.map((meetup) => (
                <MeetupListRow
                  key={meetup.id}
                  meetup={meetup}
                  onPress={() => router.push(`/meetup/${meetup.id}`)}
                  onJoinPress={() =>
                    dispatch({ type: "TOGGLE_JOIN_MEETUP", meetupId: meetup.id })
                  }
                />
              ))
            ) : (
              <View
                style={{
                  backgroundColor: colors.surfaceWhite,
                  borderRadius: radius.cardMd,
                  borderCurve: "continuous",
                  borderWidth: 1,
                  borderColor: colors.borderSubtle,
                  padding: 16,
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <KotiaText variant="itemTitle">Bu kategoride henüz buluşma yok</KotiaText>
                <KotiaText variant="meta">
                  İlk planı sen başlatıp +30 ödül puanı kazanabilirsin.
                </KotiaText>
              </View>
            )}
          </View>
        </View>

        {/* Aktif kulüpler */}
        <View style={{ paddingHorizontal: spacing.gutter, gap: 12 }}>
          <SectionHeader
            title="Aktif kulüpler"
            brushColor={colors.brandTeal}
            brushWidth={56}
            actionLabel="Keşfet"
            onActionPress={() => router.push("/clubs")}
          />

          <View style={{ flexDirection: "row", gap: 11 }}>
            {activeClubs.map((club) => (
              <ClubCard
                key={club.id}
                club={club}
                onPress={() => router.push(`/club/${club.id}`)}
              />
            ))}
          </View>
        </View>

        {/* Haftanın mekanları */}
        <View style={{ paddingHorizontal: spacing.gutter, gap: 12 }}>
          <SectionHeader
            title="Haftanın mekanları"
            brushColor={colors.avatarPeach}
            brushWidth={64}
            actionLabel="Rehber"
            onActionPress={() => router.push("/map")}
          />

          <View style={{ gap: 9 }}>
            {weeklyPlaces.map((place) => (
              <PlaceGuideRow
                key={place.id}
                place={place}
                onPress={() => router.push(`/place/${place.id}`)}
                onToggleSave={() =>
                  dispatch({ type: "TOGGLE_SAVE_PLACE", placeId: place.id })
                }
              />
            ))}
          </View>
        </View>

        {/* Kendi buluşmanı oluştur Banner */}
        <View style={{ paddingHorizontal: spacing.gutter }}>
          <CreatePlanBanner
            title="Kendi buluşmanı oluştur"
            subtitle="Kütahya'daki yeni arkadaşlarla bir araya gel"
            ctaLabel="Plan oluştur"
            onPress={() => router.push("/create-meetup")}
          />
        </View>
      </ScrollView>
    </View>
  );
}
