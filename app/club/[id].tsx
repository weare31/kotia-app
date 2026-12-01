import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import { ScrollView, Share, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CircleIconButton } from "@/components/circle-icon-button";
import {
  BackIcon,
  CheckIcon,
  MessageIcon,
  ShareIcon,
} from "@/components/icons/kotia-icons";
import { KotiaText } from "@/components/kotia-text";
import { LimeButton } from "@/components/lime-button";
import { MeetupListRow } from "@/components/meetup-list-row";
import { PressableScale } from "@/components/pressable-scale";
import { TONE_STYLES } from "@/components/tone-styles";
import { IMAGE_ASSETS } from "@/data/assets";
import { useKotiaStore } from "@/store/kotia-store";
import { colors, radius, shadows, spacing } from "@/theme";

export default function ClubDetailScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { state, dispatch } = useKotiaStore();
  const [notice, setNotice] = useState<string | null>(null);

  const club = useMemo(
    () => state.clubs.find((c) => c.id === id) ?? state.clubs[0],
    [state.clubs, id]
  );

  const upcomingMeetup = useMemo(
    () => state.meetups.find((m) => m.id === club.upcomingMeetupId),
    [state.meetups, club.upcomingMeetupId]
  );

  const tone = TONE_STYLES[club.categoryTone];

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/clubs");
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${club.name} (${club.memberCount} üye) · Kotia Kütahya`,
      });
    } catch {
      setNotice("Kulüp bağlantısı paylaşıma hazır!");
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
        <View style={{ height: 256, position: "relative" }}>
          <Image
            source={IMAGE_ASSETS[club.photo]}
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

            <CircleIconButton
              variant="frosted"
              elevated
              onPress={() => void handleShare()}
              accessibilityLabel="Kulübü paylaş"
            >
              <ShareIcon size={16} color={colors.textPrimary} />
            </CircleIconButton>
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
                paddingHorizontal: 10,
                paddingVertical: 5,
                borderRadius: radius.pill,
                backgroundColor: tone.bg,
              }}
            >
              <KotiaText variant="badge" style={{ color: tone.fg }}>
                {club.category}
              </KotiaText>
            </View>
            <View
              style={{
                paddingHorizontal: 10,
                paddingVertical: 5,
                borderRadius: radius.pill,
                backgroundColor: colors.surfacePill,
              }}
            >
              <KotiaText variant="badge">{club.memberCount} üye</KotiaText>
            </View>
            <View
              style={{
                paddingHorizontal: 10,
                paddingVertical: 5,
                borderRadius: radius.pill,
                backgroundColor: colors.surfaceWhite,
                borderWidth: 1,
                borderColor: colors.borderSubtle,
              }}
            >
              <KotiaText variant="badge">{club.cadence}</KotiaText>
            </View>
          </View>

          <KotiaText variant="detailTitle">{club.name}</KotiaText>

          {/* About */}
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
            <KotiaText variant="subSectionTitle">Kulüp hakkında</KotiaText>
            <KotiaText variant="body">{club.description}</KotiaText>
          </View>

          {/* Members & Chat */}
          <View
            style={{
              backgroundColor: colors.surfaceWhite,
              borderRadius: radius.cardMd,
              borderCurve: "continuous",
              borderWidth: 1,
              borderColor: colors.borderSubtle,
              padding: 14,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
              boxShadow: shadows.rewardCard,
            }}
          >
            <View style={{ gap: 8 }}>
              <KotiaText variant="subSectionTitle">Aktif üyeler</KotiaText>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                {club.memberAvatars.map((avatar, idx) => (
                  <View
                    key={`${club.id}-${avatar}-${idx}`}
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: radius.pill,
                      borderWidth: 2,
                      borderColor: colors.surfaceWhite,
                      overflow: "hidden",
                      marginLeft: idx === 0 ? 0 : -9,
                      zIndex: 4 - idx,
                    }}
                  >
                    <Image
                      source={IMAGE_ASSETS[avatar]}
                      style={{ width: 30, height: 30 }}
                      contentFit="cover"
                    />
                  </View>
                ))}
                <KotiaText variant="meta" style={{ marginLeft: 8 }}>
                  +{Math.max(1, club.memberCount - club.memberAvatars.length)} kişi
                </KotiaText>
              </View>
            </View>

            <PressableScale
              onPress={() => router.push(`/chat/${club.id}`)}
              accessibilityRole="button"
              accessibilityLabel="Kulüp sohbetini aç"
              style={{
                height: 36,
                paddingHorizontal: 13,
                borderRadius: radius.pill,
                backgroundColor: colors.surfacePill,
                flexDirection: "row",
                alignItems: "center",
                gap: 6,
              }}
            >
              <MessageIcon size={15} color={colors.textPrimary} />
              <KotiaText variant="button">Sohbet</KotiaText>
            </PressableScale>
          </View>

          {/* Upcoming Club Event */}
          {upcomingMeetup ? (
            <View style={{ gap: 10 }}>
              <KotiaText variant="subSectionTitle">Sıradaki kulüp buluşması</KotiaText>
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
        {club.isJoined ? (
          <>
            <PressableScale
              onPress={() => dispatch({ type: "TOGGLE_JOIN_CLUB", clubId: club.id })}
              accessibilityRole="button"
              accessibilityLabel="Kulüp üyeliğinden ayrıl"
              style={{
                height: 48,
                paddingHorizontal: 16,
                borderRadius: radius.pill,
                backgroundColor: colors.surfaceTintTeal,
                flexDirection: "row",
                alignItems: "center",
                gap: 6,
              }}
            >
              <CheckIcon size={14} color={colors.textTealDark} />
              <KotiaText variant="button" style={{ color: colors.textTealDark }}>
                Üyesin
              </KotiaText>
            </PressableScale>
            <View style={{ flex: 1 }}>
              <LimeButton
                label="Kulüp Sohbeti"
                size="lg"
                fullWidth
                glow
                onPress={() => router.push(`/chat/${club.id}`)}
              />
            </View>
          </>
        ) : (
          <LimeButton
            label="Kulübe Katıl · +20 puan"
            size="lg"
            fullWidth
            glow
            onPress={() => dispatch({ type: "TOGGLE_JOIN_CLUB", clubId: club.id })}
          />
        )}
      </View>
    </View>
  );
}
