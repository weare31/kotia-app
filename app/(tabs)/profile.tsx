import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import { ScrollView, Share, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CircleIconButton } from "@/components/circle-icon-button";
import { SettingsIcon, ShareIcon } from "@/components/icons/kotia-icons";
import { KotiaText } from "@/components/kotia-text";
import { PlaceGuideRow } from "@/components/place-guide-row";
import { RewardPointsCard } from "@/components/reward-points-card";
import { SectionHeader } from "@/components/section-header";
import { TONE_STYLES } from "@/components/tone-styles";
import { IMAGE_ASSETS } from "@/data/assets";
import { useKotiaStore } from "@/store/kotia-store";
import { colors, radius, shadows, spacing } from "@/theme";

export default function ProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { state, dispatch } = useKotiaStore();
  const [shareNote, setShareNote] = useState<string | null>(null);

  const savedPlaces = useMemo(
    () => state.places.filter((p) => p.isSaved),
    [state.places]
  );

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${state.currentUser.name} (${state.currentUser.handle}) · Kotia Kütahya profilime göz at!`,
      });
    } catch {
      setShareNote("Profil bağlantısı kopyalandı!");
      setTimeout(() => setShareNote(null), 2200);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.surfaceCanvas }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{
          paddingTop: Math.max(insets.top, 12) + 6,
          paddingBottom: 32,
          paddingHorizontal: spacing.gutter,
          gap: 18,
        }}
      >
        {/* Top Bar */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <KotiaText variant="sectionTitle" style={{ fontSize: 22 }}>
            Profil
          </KotiaText>

          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <CircleIconButton
              onPress={() => void handleShare()}
              accessibilityLabel="Profili paylaş"
            >
              <ShareIcon size={17} color={colors.textPrimary} />
            </CircleIconButton>
            <CircleIconButton
              onPress={() => router.push("/settings")}
              accessibilityLabel="Ayarlar"
            >
              <SettingsIcon size={17} color={colors.textPrimary} />
            </CircleIconButton>
          </View>
        </View>

        {shareNote ? (
          <View
            style={{
              backgroundColor: colors.surfaceTintTeal,
              borderRadius: radius.md,
              paddingVertical: 8,
              paddingHorizontal: 12,
            }}
          >
            <KotiaText variant="badge" style={{ color: colors.textTealDark }}>
              {shareNote}
            </KotiaText>
          </View>
        ) : null}

        {/* User Profile Hero Card */}
        <View
          style={{
            backgroundColor: colors.surfaceWhite,
            borderRadius: radius.cardLg,
            borderCurve: "continuous",
            borderWidth: 1,
            borderColor: colors.borderSubtle,
            padding: 16,
            gap: 16,
            boxShadow: shadows.rewardCard,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 14 }}>
            <View style={{ width: 68, height: 68, position: "relative" }}>
              <View
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: radius.pill,
                  backgroundColor: state.currentUser.backdropColor,
                  overflow: "hidden",
                }}
              >
                <Image
                  source={IMAGE_ASSETS[state.currentUser.avatar]}
                  style={{ width: 68, height: 68 }}
                  contentFit="cover"
                />
              </View>
              {state.myAvailable ? (
                <View
                  style={{
                    position: "absolute",
                    right: 1,
                    bottom: 1,
                    width: 16,
                    height: 16,
                    borderRadius: radius.pill,
                    backgroundColor: colors.statusOnline,
                    borderWidth: 2.5,
                    borderColor: colors.surfaceWhite,
                  }}
                />
              ) : null}
            </View>

            <View style={{ flex: 1, gap: 3 }}>
              <KotiaText variant="screenHeader" style={{ fontSize: 19 }}>
                {state.currentUser.name}
              </KotiaText>
              <KotiaText variant="meta">
                {state.currentUser.handle} · {state.selectedCity}
              </KotiaText>
              <View
                style={{
                  alignSelf: "flex-start",
                  marginTop: 2,
                  paddingHorizontal: 9,
                  paddingVertical: 3,
                  borderRadius: radius.pill,
                  backgroundColor: state.myAvailable
                    ? colors.surfaceTintOnline
                    : colors.surfacePill,
                }}
              >
                <KotiaText
                  variant="badge"
                  style={{
                    fontSize: 10.5,
                    color: state.myAvailable ? colors.statusOnlineDark : colors.textSecondary,
                  }}
                >
                  {state.myAvailable ? "Şu an müsait" : "Müsait değil"}
                </KotiaText>
              </View>
            </View>
          </View>

          <KotiaText variant="body">{state.currentUser.bio}</KotiaText>

          {/* 3-Column Live Stats */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              paddingTop: 12,
              borderTopWidth: 1,
              borderTopColor: colors.dividerHairline,
            }}
          >
            <View style={{ flex: 1, alignItems: "center", gap: 2 }}>
              <KotiaText variant="screenHeader" style={{ fontVariant: ["tabular-nums"] }}>
                {state.currentUser.meetupCount}
              </KotiaText>
              <KotiaText variant="meta">Buluşma</KotiaText>
            </View>

            <View style={{ width: 1, height: 28, backgroundColor: colors.dividerStat }} />

            <View style={{ flex: 1, alignItems: "center", gap: 2 }}>
              <KotiaText variant="screenHeader" style={{ fontVariant: ["tabular-nums"] }}>
                {state.currentUser.clubCount}
              </KotiaText>
              <KotiaText variant="meta">Kulüp</KotiaText>
            </View>

            <View style={{ width: 1, height: 28, backgroundColor: colors.dividerStat }} />

            <View style={{ flex: 1, alignItems: "center", gap: 2 }}>
              <KotiaText variant="screenHeader" style={{ fontVariant: ["tabular-nums"] }}>
                {state.rewardPoints}
              </KotiaText>
              <KotiaText variant="meta">Puan</KotiaText>
            </View>
          </View>
        </View>

        {/* Live Reward Points Card */}
        <RewardPointsCard
          points={state.rewardPoints}
          subtitle="Ödül puanı · Ayrıcalıkları gör"
          onPress={() => router.push("/rewards")}
        />

        {/* Interests */}
        <View style={{ gap: 10 }}>
          <KotiaText variant="subSectionTitle">İlgi alanların</KotiaText>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
            {state.currentUser.interests.map((interest) => {
              const tone = TONE_STYLES[interest.tone];
              return (
                <View
                  key={interest.label}
                  style={{
                    paddingHorizontal: 13,
                    paddingVertical: 7,
                    borderRadius: radius.pill,
                    backgroundColor: tone.bg,
                  }}
                >
                  <KotiaText variant="chip" style={{ color: tone.fg }}>
                    {interest.label}
                  </KotiaText>
                </View>
              );
            })}
          </View>
        </View>

        {/* Saved Places */}
        <View style={{ gap: 12 }}>
          <SectionHeader
            title="Kaydettiğin mekanlar"
            brushColor={colors.brandTeal}
            brushWidth={60}
            actionLabel="Haritada gör"
            onActionPress={() => router.push("/map")}
          />

          {savedPlaces.length > 0 ? (
            <View style={{ gap: 9 }}>
              {savedPlaces.map((place) => (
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
                gap: 4,
              }}
            >
              <KotiaText variant="itemTitle">Henüz kayıtlı mekanın yok</KotiaText>
              <KotiaText variant="meta">
                Keşfet veya harita ekranından mekanları kaydedebilirsin.
              </KotiaText>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
