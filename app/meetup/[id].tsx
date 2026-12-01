import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import { ScrollView, Share, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CircleIconButton } from "@/components/circle-icon-button";
import {
  BackIcon,
  CalendarIcon,
  CheckIcon,
  ChevronRightIcon,
  MessageIcon,
  PinTealIcon,
  ShareIcon,
  StarIcon,
} from "@/components/icons/kotia-icons";
import { KotiaText } from "@/components/kotia-text";
import { LimeButton } from "@/components/lime-button";
import { PressableScale } from "@/components/pressable-scale";
import { TONE_STYLES } from "@/components/tone-styles";
import { IMAGE_ASSETS } from "@/data/assets";
import { useKotiaStore } from "@/store/kotia-store";
import { colors, radius, shadows, spacing } from "@/theme";

export default function MeetupDetailScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { state, dispatch } = useKotiaStore();
  const [notice, setNotice] = useState<string | null>(null);

  const meetup = useMemo(
    () => state.meetups.find((m) => m.id === id) ?? state.meetups[0],
    [state.meetups, id]
  );

  const allUsers = useMemo(
    () => [state.currentUser, ...state.friends],
    [state.currentUser, state.friends]
  );

  const host = useMemo(
    () => allUsers.find((u) => u.id === meetup.hostId) ?? state.friends[0],
    [allUsers, meetup.hostId, state.friends]
  );

  const attendees = useMemo(
    () =>
      meetup.attendeeIds
        .map((uid) => allUsers.find((u) => u.id === uid))
        .filter((u): u is NonNullable<typeof u> => Boolean(u)),
    [meetup.attendeeIds, allUsers]
  );

  const remainingSlots = Math.max(0, meetup.capacity - attendees.length);
  const badgeStyle = TONE_STYLES[meetup.badgeTone];

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/");
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${meetup.title} · ${meetup.dayLabel} ${meetup.time} · ${meetup.venue} (Kotia Kütahya)`,
      });
    } catch {
      setNotice("Buluşma bağlantısı paylaşıma hazır!");
      setTimeout(() => setNotice(null), 2200);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.surfaceCanvas }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 28 }}
      >
        {/* Full-Bleed Hero Cover */}
        <View style={{ height: 274, position: "relative" }}>
          <Image
            source={IMAGE_ASSETS[meetup.photo]}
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
                onPress={() => router.push("/calendar")}
                accessibilityLabel="Takvimde gör"
              >
                <CalendarIcon size={16} color={colors.textPrimary} />
              </CircleIconButton>
              <CircleIconButton
                variant="frosted"
                elevated
                onPress={() => void handleShare()}
                accessibilityLabel="Buluşmayı paylaş"
              >
                <ShareIcon size={16} color={colors.textPrimary} />
              </CircleIconButton>
            </View>
          </View>
        </View>

        {/* Overlapping Warm-Paper Sheet */}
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

          {/* Badges Row */}
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
            <View
              style={{
                paddingHorizontal: 10,
                paddingVertical: 5,
                borderRadius: radius.pill,
                backgroundColor: badgeStyle.bg,
              }}
            >
              <KotiaText variant="badge" style={{ color: badgeStyle.fg }}>
                {meetup.category}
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
              <KotiaText variant="badge" style={{ fontVariant: ["tabular-nums"] }}>
                {meetup.dayLabel} · {meetup.time}
              </KotiaText>
            </View>

            <View
              style={{
                paddingHorizontal: 10,
                paddingVertical: 5,
                borderRadius: radius.pill,
                backgroundColor: colors.surfaceTintLime,
              }}
            >
              <KotiaText variant="badge">+{meetup.rewardPoints} ödül puanı</KotiaText>
            </View>
          </View>

          <KotiaText variant="detailTitle">{meetup.title}</KotiaText>

          {/* Host Card */}
          <View
            style={{
              backgroundColor: colors.surfaceWhite,
              borderRadius: radius.cardMd,
              borderCurve: "continuous",
              borderWidth: 1,
              borderColor: colors.borderSubtle,
              padding: 12,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 10,
              boxShadow: shadows.rewardCard,
            }}
          >
            <PressableScale
              onPress={() => router.push(`/user/${host.id}`)}
              scaleTo={0.985}
              accessibilityRole="button"
              accessibilityLabel={`Ev sahibi ${host.name} profilini aç`}
              style={{ flexDirection: "row", alignItems: "center", gap: 11, flex: 1 }}
            >
              <View
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: radius.pill,
                  backgroundColor: host.backdropColor,
                  overflow: "hidden",
                }}
              >
                <Image
                  source={IMAGE_ASSETS[host.avatar]}
                  style={{ width: 44, height: 44 }}
                  contentFit="cover"
                />
              </View>
              <View style={{ flex: 1, gap: 2 }}>
                <KotiaText variant="itemTitle">{host.name}</KotiaText>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
                  <KotiaText variant="meta">Ev sahibi</KotiaText>
                  <StarIcon size={11} color={colors.accentAmber} />
                  <KotiaText variant="badge" style={{ fontSize: 11 }}>
                    {host.rating}
                  </KotiaText>
                </View>
              </View>
            </PressableScale>

            <PressableScale
              onPress={() => router.push(`/chat/${meetup.id}`)}
              accessibilityRole="button"
              accessibilityLabel="Ev sahibine mesaj at"
              style={{
                height: 34,
                paddingHorizontal: 12,
                borderRadius: radius.pill,
                backgroundColor: colors.surfacePill,
                flexDirection: "row",
                alignItems: "center",
                gap: 5,
              }}
            >
              <MessageIcon size={14} color={colors.textPrimary} />
              <KotiaText variant="badge">Mesaj at</KotiaText>
            </PressableScale>
          </View>

          {/* Location Card */}
          <PressableScale
            onPress={() => router.push("/map")}
            scaleTo={0.985}
            accessibilityRole="button"
            accessibilityLabel={`Konum: ${meetup.venue}, haritada gör`}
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
            <View style={{ flexDirection: "row", alignItems: "center", gap: 11, flex: 1 }}>
              <View
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: radius.pill,
                  backgroundColor: colors.surfaceTintTeal,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <PinTealIcon size={18} color={colors.brandTeal} />
              </View>
              <View style={{ flex: 1, gap: 2 }}>
                <KotiaText variant="itemTitle">{meetup.venue}</KotiaText>
                <KotiaText variant="meta">
                  {meetup.location} · {meetup.distance}
                </KotiaText>
              </View>
            </View>
            <ChevronRightIcon size={15} color={colors.textSecondary} />
          </PressableScale>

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
            <KotiaText variant="subSectionTitle">Buluşma hakkında</KotiaText>
            <KotiaText variant="body">{meetup.description}</KotiaText>
          </View>

          {/* Attendees & Open Slots */}
          <View
            style={{
              backgroundColor: colors.surfaceWhite,
              borderRadius: radius.cardMd,
              borderCurve: "continuous",
              borderWidth: 1,
              borderColor: colors.borderSubtle,
              padding: 14,
              gap: 12,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <KotiaText variant="subSectionTitle">
                Katılımcılar ({attendees.length}/{meetup.capacity})
              </KotiaText>
              <KotiaText variant="meta">
                {remainingSlots > 0 ? `${remainingSlots} açık yer` : "Kontenjan dolu"}
              </KotiaText>
            </View>

            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
              {attendees.map((person) => (
                <PressableScale
                  key={person.id}
                  onPress={() => router.push(`/user/${person.id}`)}
                  accessibilityRole="button"
                  accessibilityLabel={person.name}
                  style={{ alignItems: "center", gap: 4, width: 54 }}
                >
                  <View
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: radius.pill,
                      backgroundColor: person.backdropColor,
                      overflow: "hidden",
                    }}
                  >
                    <Image
                      source={IMAGE_ASSETS[person.avatar]}
                      style={{ width: 44, height: 44 }}
                      contentFit="cover"
                    />
                  </View>
                  <KotiaText variant="meta" numberOfLines={1}>
                    {person.shortName}
                  </KotiaText>
                </PressableScale>
              ))}

              {remainingSlots > 0 ? (
                <View style={{ alignItems: "center", gap: 4, width: 54 }}>
                  <View
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: radius.pill,
                      borderWidth: 1.5,
                      borderStyle: "dashed",
                      borderColor: colors.dashedSlotBorder,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <KotiaText variant="badge" style={{ color: colors.textSecondary }}>
                      +{remainingSlots}
                    </KotiaText>
                  </View>
                  <KotiaText variant="meta">Açık</KotiaText>
                </View>
              ) : null}
            </View>
          </View>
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
          justifyContent: "space-between",
          gap: 10,
          boxShadow: shadows.bottomBar,
        }}
      >
        <View style={{ gap: 2 }}>
          <KotiaText variant="itemTitle">Ücretsiz</KotiaText>
          <KotiaText variant="meta">
            {meetup.isJoined ? "Katılım onaylandı" : `+${meetup.rewardPoints} ödül puanı`}
          </KotiaText>
        </View>

        {meetup.isJoined ? (
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <PressableScale
              onPress={() =>
                dispatch({ type: "TOGGLE_JOIN_MEETUP", meetupId: meetup.id })
              }
              accessibilityRole="button"
              accessibilityLabel="Buluşmadan ayrıl"
              style={{
                height: 44,
                paddingHorizontal: 14,
                borderRadius: radius.pill,
                backgroundColor: colors.surfacePill,
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "row",
                gap: 4,
              }}
            >
              <CheckIcon size={13} color={colors.textSecondary} />
              <KotiaText variant="chip" style={{ color: colors.textSecondary }}>
                Katılıyorsun
              </KotiaText>
            </PressableScale>

            <LimeButton
              label="Sohbete Git"
              size="md"
              glow
              onPress={() => router.push(`/chat/${meetup.id}`)}
              style={{ height: 44 }}
            />
          </View>
        ) : (
          <LimeButton
            label="Buluşmaya Katıl"
            size="lg"
            glow
            onPress={() =>
              dispatch({ type: "TOGGLE_JOIN_MEETUP", meetupId: meetup.id })
            }
          />
        )}
      </View>
    </View>
  );
}
