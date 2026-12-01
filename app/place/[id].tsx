import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import { ScrollView, Share, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CircleIconButton } from "@/components/circle-icon-button";
import {
  BackIcon,
  BookmarkIcon,
  ClockIcon,
  MapIcon,
  PinTealIcon,
  ShareIcon,
  StarIcon,
} from "@/components/icons/kotia-icons";
import { KotiaText } from "@/components/kotia-text";
import { LimeButton } from "@/components/lime-button";
import { MeetupListRow } from "@/components/meetup-list-row";
import { PressableScale } from "@/components/pressable-scale";
import { TONE_STYLES } from "@/components/tone-styles";
import { IMAGE_ASSETS } from "@/data/assets";
import { useKotiaStore } from "@/store/kotia-store";
import { colors, radius, shadows, spacing } from "@/theme";

export default function PlaceDetailScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { state, dispatch } = useKotiaStore();
  const [notice, setNotice] = useState<string | null>(null);

  const place = useMemo(
    () => state.places.find((p) => p.id === id) ?? state.places[0],
    [state.places, id]
  );

  const upcomingMeetup = useMemo(
    () => state.meetups.find((m) => m.id === place.upcomingMeetupId),
    [state.meetups, place.upcomingMeetupId]
  );

  const tone = TONE_STYLES[place.categoryTone];

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/");
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${place.name} · ${place.address} (Kotia Kütahya Rehberi)`,
      });
    } catch {
      setNotice("Mekan bağlantısı paylaşıma hazır!");
      setTimeout(() => setNotice(null), 2200);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.surfaceCanvas }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 28 }}
      >
        {/* Hero Cover */}
        <View style={{ height: 264, position: "relative" }}>
          <Image
            source={IMAGE_ASSETS[place.photo]}
            style={{ width: "100%", height: "100%" }}
            contentFit="cover"
          />

          <View
            style={{
              position: "absolute",
              top: Math.max(insets.top, 12) + 6,
              left: spacing.gutter,
              right: spacing.gutter,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <CircleIconButton
              variant="frosted"
              elevated
              onPress={handleBack}
              accessibilityLabel="Geri dön"
            >
              <BackIcon size={19} color={colors.textPrimary} />
            </CircleIconButton>

            <View style={{ flexDirection: "row", gap: 8 }}>
              <CircleIconButton
                variant="frosted"
                elevated
                onPress={() => void handleShare()}
                accessibilityLabel="Mekanı paylaş"
              >
                <ShareIcon size={16} color={colors.textPrimary} />
              </CircleIconButton>
              <CircleIconButton
                variant={place.isSaved ? "lime" : "frosted"}
                elevated
                onPress={() =>
                  dispatch({ type: "TOGGLE_SAVE_PLACE", placeId: place.id })
                }
                accessibilityLabel={place.isSaved ? "Kayıttan çıkar" : "Mekanı kaydet"}
              >
                <BookmarkIcon
                  size={16}
                  color={colors.textPrimary}
                  filled={place.isSaved}
                />
              </CircleIconButton>
            </View>
          </View>
        </View>

        {/* Overlapping Sheet */}
        <View
          style={{
            marginTop: -24,
            borderTopLeftRadius: radius.sheet,
            borderTopRightRadius: radius.sheet,
            backgroundColor: colors.surfaceCanvas,
            paddingTop: 20,
            paddingHorizontal: spacing.gutter,
            gap: 16,
          }}
        >
          {notice ? (
            <View
              style={{
                backgroundColor: colors.surfaceTintTeal,
                borderRadius: radius.md,
                paddingVertical: 8,
                paddingHorizontal: 12,
              }}
            >
              <KotiaText variant="badge" style={{ color: colors.textTealDark }}>
                {notice}
              </KotiaText>
            </View>
          ) : null}

          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 4,
                paddingHorizontal: 10,
                paddingVertical: 5,
                borderRadius: radius.pill,
                backgroundColor: colors.surfaceWhite,
                borderWidth: 1,
                borderColor: colors.borderSubtle,
              }}
            >
              <StarIcon size={12} color={colors.accentAmber} />
              <KotiaText variant="badge" style={{ fontVariant: ["tabular-nums"] }}>
                {place.rating} ({place.reviewCount})
              </KotiaText>
            </View>

            <View
              style={{
                paddingHorizontal: 10,
                paddingVertical: 5,
                borderRadius: radius.pill,
                backgroundColor: colors.surfaceTintOnline,
              }}
            >
              <KotiaText variant="badge" style={{ color: colors.statusOnlineDark }}>
                {place.isOpen ? "Şu an açık" : "Kapalı"}
              </KotiaText>
            </View>

            <View
              style={{
                paddingHorizontal: 10,
                paddingVertical: 5,
                borderRadius: radius.pill,
                backgroundColor: tone.bg,
              }}
            >
              <KotiaText variant="badge" style={{ color: tone.fg }}>
                {place.category}
              </KotiaText>
            </View>
          </View>

          <KotiaText variant="detailTitle">{place.name}</KotiaText>

          {/* Address & Hours Card */}
          <View
            style={{
              backgroundColor: colors.surfaceWhite,
              borderRadius: radius.cardMd,
              borderCurve: "continuous",
              borderWidth: 1,
              borderColor: colors.borderSubtle,
              padding: 14,
              gap: 12,
              boxShadow: shadows.rewardCard,
            }}
          >
            <View style={{ flexDirection: "row", alignItems: "center", gap: 11 }}>
              <View
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: radius.pill,
                  backgroundColor: colors.surfaceTintTeal,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <PinTealIcon size={16} color={colors.brandTeal} />
              </View>
              <View style={{ flex: 1, gap: 1 }}>
                <KotiaText variant="itemTitle">{place.address}</KotiaText>
                <KotiaText variant="meta">
                  {place.district} · {place.distance} uzaklıkta
                </KotiaText>
              </View>
            </View>

            <View style={{ height: 1, backgroundColor: colors.dividerHairline }} />

            <View style={{ flexDirection: "row", alignItems: "center", gap: 11 }}>
              <View
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: radius.pill,
                  backgroundColor: colors.surfaceTintLavender,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <ClockIcon size={16} color={colors.textLavenderDark} />
              </View>
              <View style={{ flex: 1, gap: 1 }}>
                <KotiaText variant="itemTitle">{place.hours}</KotiaText>
                <KotiaText variant="meta">{place.durationHint}</KotiaText>
              </View>
            </View>
          </View>

          {/* Description */}
          <View
            style={{
              backgroundColor: colors.surfaceWhite,
              borderRadius: radius.cardMd,
              borderCurve: "continuous",
              borderWidth: 1,
              borderColor: colors.borderSubtle,
              padding: 14,
              gap: 6,
            }}
          >
            <KotiaText variant="subSectionTitle">Mekan hakkında</KotiaText>
            <KotiaText variant="body">{place.description}</KotiaText>
          </View>

          {/* Upcoming Meetup */}
          {upcomingMeetup ? (
            <View style={{ gap: 10 }}>
              <KotiaText variant="subSectionTitle">Burada yaklaşan buluşma</KotiaText>
              <MeetupListRow
                meetup={upcomingMeetup}
                onPress={() => router.push(`/meetup/${upcomingMeetup.id}`)}
                onJoinPress={() =>
                  dispatch({ type: "TOGGLE_JOIN_MEETUP", meetupId: upcomingMeetup.id })
                }
              />
            </View>
          ) : null}
        </View>
      </ScrollView>

      {/* Fixed Bottom Action Bar */}
      <View
        style={{
          backgroundColor: colors.surfaceWhite,
          borderTopWidth: 1,
          borderTopColor: colors.borderSubtle,
          paddingHorizontal: spacing.gutter,
          paddingTop: 12,
          paddingBottom: Math.max(insets.bottom, 14),
          flexDirection: "row",
          alignItems: "center",
          gap: 10,
          boxShadow: shadows.bottomBar,
        }}
      >
        <PressableScale
          onPress={() => router.push("/map")}
          accessibilityRole="button"
          accessibilityLabel="Haritada göster"
          style={{
            height: 48,
            paddingHorizontal: 16,
            borderRadius: radius.pill,
            backgroundColor: colors.surfacePill,
            flexDirection: "row",
            alignItems: "center",
            gap: 6,
          }}
        >
          <MapIcon size={17} color={colors.textPrimary} />
          <KotiaText variant="button">Harita</KotiaText>
        </PressableScale>

        <View style={{ flex: 1 }}>
          <LimeButton
            label="Burada Buluşma Aç"
            icon="plus"
            size="lg"
            fullWidth
            glow
            onPress={() =>
              router.push(`/create-meetup?location=${encodeURIComponent(place.name)}`)
            }
          />
        </View>
      </View>
    </View>
  );
}
