import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useMemo } from "react";
import { ScrollView, View } from "react-native";
import { CheckIcon, MessageIcon } from "@/components/icons/kotia-icons";
import { KotiaText } from "@/components/kotia-text";
import { LimeButton } from "@/components/lime-button";
import { MeetupListRow } from "@/components/meetup-list-row";
import { PressableScale } from "@/components/pressable-scale";
import { ScreenHeaderBar } from "@/components/screen-header-bar";
import { TONE_STYLES } from "@/components/tone-styles";
import { IMAGE_ASSETS } from "@/data/assets";
import { useKotiaStore } from "@/store/kotia-store";
import { colors, radius, shadows, spacing } from "@/theme";

export default function UserProfileScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { state, dispatch } = useKotiaStore();

  const user = useMemo(() => {
    if (id === state.currentUser.id) return state.currentUser;
    return state.friends.find((f) => f.id === id) ?? state.friends[0];
  }, [state.friends, state.currentUser, id]);

  const isInvited = state.invitedFriendIds.includes(user.id);

  const hostedMeetups = useMemo(() => {
    const hosted = state.meetups.filter((m) => m.hostId === user.id && !m.isPast);
    return hosted.length > 0 ? hosted : state.meetups.filter((m) => !m.isPast).slice(0, 2);
  }, [state.meetups, user.id]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.surfaceCanvas }}>
      <ScreenHeaderBar title={user.shortName} subtitle={user.handle} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: spacing.gutter,
          paddingTop: 6,
          paddingBottom: 30,
          gap: 18,
        }}
      >
        {/* User Profile Card */}
        <View
          style={{
            backgroundColor: colors.surfaceWhite,
            borderRadius: radius.cardLg,
            borderCurve: "continuous",
            borderWidth: 1,
            borderColor: colors.borderSubtle,
            padding: 18,
            alignItems: "center",
            gap: 12,
            boxShadow: shadows.rewardCard,
          }}
        >
          <View style={{ width: 88, height: 88, position: "relative" }}>
            <View
              style={{
                width: 88,
                height: 88,
                borderRadius: radius.pill,
                backgroundColor: user.backdropColor,
                overflow: "hidden",
              }}
            >
              <Image
                source={IMAGE_ASSETS[user.avatar]}
                style={{ width: 88, height: 88 }}
                contentFit="cover"
              />
            </View>
            {user.isOnline ? (
              <View
                style={{
                  position: "absolute",
                  right: 2,
                  bottom: 2,
                  width: 18,
                  height: 18,
                  borderRadius: radius.pill,
                  backgroundColor: colors.statusOnline,
                  borderWidth: 2.8,
                  borderColor: colors.surfaceWhite,
                }}
              />
            ) : null}
          </View>

          <View style={{ alignItems: "center", gap: 4 }}>
            <KotiaText variant="detailTitle" style={{ fontSize: 21 }}>
              {user.name}
            </KotiaText>
            <View
              style={{
                paddingHorizontal: 11,
                paddingVertical: 4,
                borderRadius: radius.pill,
                backgroundColor: user.isOnline
                  ? colors.surfaceTintOnline
                  : colors.surfacePill,
              }}
            >
              <KotiaText
                variant="badge"
                style={{
                  color: user.isOnline ? colors.statusOnlineDark : colors.textSecondary,
                }}
              >
                {user.availabilityLabel}
              </KotiaText>
            </View>
          </View>

          <KotiaText variant="body" style={{ textAlign: "center" }}>
            {user.bio}
          </KotiaText>

          {/* 3-Column Stats */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              width: "100%",
              paddingTop: 12,
              borderTopWidth: 1,
              borderTopColor: colors.dividerHairline,
            }}
          >
            <View style={{ flex: 1, alignItems: "center", gap: 2 }}>
              <KotiaText variant="screenHeader" style={{ fontVariant: ["tabular-nums"] }}>
                {user.meetupCount}
              </KotiaText>
              <KotiaText variant="meta">Buluşma</KotiaText>
            </View>
            <View style={{ width: 1, height: 26, backgroundColor: colors.dividerStat }} />
            <View style={{ flex: 1, alignItems: "center", gap: 2 }}>
              <KotiaText variant="screenHeader" style={{ fontVariant: ["tabular-nums"] }}>
                {user.clubCount}
              </KotiaText>
              <KotiaText variant="meta">Kulüp</KotiaText>
            </View>
            <View style={{ width: 1, height: 26, backgroundColor: colors.dividerStat }} />
            <View style={{ flex: 1, alignItems: "center", gap: 2 }}>
              <KotiaText variant="screenHeader" style={{ fontVariant: ["tabular-nums"] }}>
                {user.rating}
              </KotiaText>
              <KotiaText variant="meta">Puan</KotiaText>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={{ flexDirection: "row", gap: 10, width: "100%", marginTop: 4 }}>
            <View style={{ flex: 1 }}>
              {isInvited ? (
                <View
                  style={{
                    height: 44,
                    borderRadius: radius.pill,
                    backgroundColor: colors.surfaceTintTeal,
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 6,
                  }}
                >
                  <CheckIcon size={14} color={colors.textTealDark} />
                  <KotiaText variant="button" style={{ color: colors.textTealDark }}>
                    Davet Edildi
                  </KotiaText>
                </View>
              ) : (
                <LimeButton
                  label="Buluşmaya Davet Et"
                  icon="plus"
                  size="md"
                  fullWidth
                  style={{ height: 44 }}
                  onPress={() => dispatch({ type: "INVITE_FRIEND", friendId: user.id })}
                />
              )}
            </View>

            <PressableScale
              onPress={() => router.push(`/chat/${user.id}`)}
              accessibilityRole="button"
              accessibilityLabel={`${user.shortName} ile sohbet et`}
              style={{
                height: 44,
                paddingHorizontal: 16,
                borderRadius: radius.pill,
                backgroundColor: colors.surfacePill,
                flexDirection: "row",
                alignItems: "center",
                gap: 6,
              }}
            >
              <MessageIcon size={16} color={colors.textPrimary} />
              <KotiaText variant="button">Mesaj</KotiaText>
            </PressableScale>
          </View>
        </View>

        {/* Interests */}
        <View style={{ gap: 10 }}>
          <KotiaText variant="subSectionTitle">İlgi alanları</KotiaText>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
            {user.interests.map((interest) => {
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

        {/* Hosted Meetups */}
        <View style={{ gap: 10 }}>
          <KotiaText variant="subSectionTitle">Düzenlediği buluşmalar</KotiaText>
          <View style={{ gap: 9 }}>
            {hostedMeetups.map((meetup) => (
              <MeetupListRow
                key={meetup.id}
                meetup={meetup}
                onPress={() => router.push(`/meetup/${meetup.id}`)}
                onJoinPress={() =>
                  dispatch({ type: "TOGGLE_JOIN_MEETUP", meetupId: meetup.id })
                }
              />
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
