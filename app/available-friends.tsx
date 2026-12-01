import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import { ScrollView, View } from "react-native";
import { FilterChips } from "@/components/filter-chips";
import { CheckIcon } from "@/components/icons/kotia-icons";
import { KotiaText } from "@/components/kotia-text";
import { KotiaToggle } from "@/components/kotia-toggle";
import { PressableScale } from "@/components/pressable-scale";
import { ScreenHeaderBar } from "@/components/screen-header-bar";
import { IMAGE_ASSETS } from "@/data/assets";
import { useKotiaStore } from "@/store/kotia-store";
import { colors, radius, shadows, spacing } from "@/theme";

const WINDOW_FILTERS = ["Tümü", "Şu an", "Bu akşam", "Hafta sonu"];

export default function AvailableFriendsScreen() {
  const router = useRouter();
  const { state, dispatch } = useKotiaStore();
  const [windowFilter, setWindowFilter] = useState("Tümü");

  const onlineCount = useMemo(
    () => state.friends.filter((f) => f.isOnline).length,
    [state.friends]
  );

  const visibleFriends = useMemo(() => {
    if (windowFilter === "Tümü") return state.friends;
    return state.friends.filter((f) => f.availabilityWindow === windowFilter);
  }, [state.friends, windowFilter]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.surfaceCanvas }}>
      <ScreenHeaderBar
        title="Müsait Arkadaşlar"
        subtitle={`${onlineCount} kişi şu an aktif`}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: 6,
          paddingBottom: 32,
          gap: 16,
        }}
      >
        {/* My Availability Toggle Card */}
        <View style={{ paddingHorizontal: spacing.gutter }}>
          <View
            style={{
              backgroundColor: state.myAvailable
                ? colors.surfaceTintOnline
                : colors.surfaceWhite,
              borderRadius: radius.card,
              borderCurve: "continuous",
              borderWidth: 1,
              borderColor: state.myAvailable
                ? colors.statusOnline
                : colors.borderSubtle,
              padding: 14,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
              boxShadow: shadows.rewardCard,
            }}
          >
            <View style={{ flex: 1, gap: 3 }}>
              <KotiaText variant="itemTitle">Ben de müsaitim</KotiaText>
              <KotiaText variant="meta">
                {state.myAvailable
                  ? `${state.selectedCity} çevresindeki arkadaşların seni müsait görüyor`
                  : "Açtığında kahve veya yürüyüş davetleri alabilirsin"}
              </KotiaText>
            </View>

            <KotiaToggle
              value={state.myAvailable}
              onValueChange={() => dispatch({ type: "TOGGLE_MY_AVAILABILITY" })}
              accessibilityLabel="Müsaitlik durumumu değiştir"
            />
          </View>
        </View>

        {/* Window Filter Chips */}
        <FilterChips
          items={WINDOW_FILTERS}
          selected={windowFilter}
          onSelect={setWindowFilter}
          horizontalPadding={spacing.gutter}
        />

        {/* Friends List */}
        <View style={{ paddingHorizontal: spacing.gutter, gap: 10 }}>
          {visibleFriends.map((friend) => {
            const isInvited = state.invitedFriendIds.includes(friend.id);
            return (
              <View
                key={friend.id}
                style={{
                  backgroundColor: colors.surfaceWhite,
                  borderRadius: radius.cardMd,
                  borderCurve: "continuous",
                  borderWidth: 1,
                  borderColor: colors.borderSubtle,
                  padding: 12,
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 10,
                  boxShadow: shadows.rewardCard,
                }}
              >
                <PressableScale
                  onPress={() => router.push(`/user/${friend.id}`)}
                  scaleTo={0.985}
                  accessibilityRole="button"
                  accessibilityLabel={`${friend.name}, ${friend.availabilityLabel}`}
                  style={{
                    flex: 1,
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <View style={{ width: 54, height: 54, position: "relative" }}>
                    <View
                      style={{
                        width: 54,
                        height: 54,
                        borderRadius: radius.pill,
                        backgroundColor: friend.backdropColor,
                        overflow: "hidden",
                      }}
                    >
                      <Image
                        source={IMAGE_ASSETS[friend.avatar]}
                        style={{ width: 54, height: 54 }}
                        contentFit="cover"
                      />
                    </View>
                    {friend.isOnline ? (
                      <View
                        style={{
                          position: "absolute",
                          right: 0,
                          bottom: 0,
                          width: 14,
                          height: 14,
                          borderRadius: radius.pill,
                          backgroundColor: colors.statusOnline,
                          borderWidth: 2,
                          borderColor: colors.surfaceWhite,
                        }}
                      />
                    ) : null}
                  </View>

                  <View style={{ flex: 1, gap: 3 }}>
                    <KotiaText variant="itemTitle">{friend.name}</KotiaText>
                    <KotiaText
                      variant="badge"
                      style={{
                        fontSize: 10.5,
                        color: friend.isOnline
                          ? colors.statusOnlineDark
                          : colors.textSecondary,
                      }}
                    >
                      {friend.availabilityLabel}
                    </KotiaText>
                    <KotiaText variant="meta" numberOfLines={1}>
                      "{friend.availabilityNote}"
                    </KotiaText>
                  </View>
                </PressableScale>

                <PressableScale
                  onPress={() => dispatch({ type: "INVITE_FRIEND", friendId: friend.id })}
                  accessibilityRole="button"
                  accessibilityLabel={
                    isInvited ? `${friend.shortName} davet edildi` : `${friend.shortName} davet et`
                  }
                  style={{
                    height: 32,
                    paddingHorizontal: 12,
                    borderRadius: radius.pill,
                    backgroundColor: isInvited
                      ? colors.surfaceTintTeal
                      : colors.brandLime,
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 4,
                  }}
                >
                  {isInvited ? (
                    <CheckIcon size={11} color={colors.textTealDark} />
                  ) : null}
                  <KotiaText
                    variant="badge"
                    style={{
                      color: isInvited ? colors.textTealDark : colors.textPrimary,
                    }}
                  >
                    {isInvited ? "Davet edildi" : "Davet et"}
                  </KotiaText>
                </PressableScale>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}
