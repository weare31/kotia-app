import { useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import { ScrollView, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CircleIconButton } from "@/components/circle-icon-button";
import { ClubCard } from "@/components/club-card";
import { BackIcon, CloseIcon, SearchIcon } from "@/components/icons/kotia-icons";
import { KotiaText } from "@/components/kotia-text";
import { MeetupListRow } from "@/components/meetup-list-row";
import { PlaceGuideRow } from "@/components/place-guide-row";
import { PressableScale } from "@/components/pressable-scale";
import { searchKotia } from "@/store/kotia-reducer";
import { useKotiaStore } from "@/store/kotia-store";
import { colors, fonts, radius, spacing } from "@/theme";

const TRENDING_TAGS = [
  "Germiyan kahve",
  "Çini",
  "Aizanoi",
  "Bisiklet",
  "Akustik",
  "Fotoğraf",
];

export default function SearchScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { state, dispatch } = useKotiaStore();
  const [query, setQuery] = useState("");

  const results = useMemo(() => searchKotia(state, query), [state, query]);
  const hasQuery = query.trim().length > 0;
  const totalCount =
    results.meetups.length + results.places.length + results.clubs.length;

  const commitRecentSearch = () => {
    if (query.trim()) {
      dispatch({ type: "ADD_RECENT_SEARCH", term: query.trim() });
    }
  };

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/");
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.surfaceCanvas }}>
      {/* Top Search Bar */}
      <View
        style={{
          paddingTop: Math.max(insets.top, 12) + 6,
          paddingBottom: 12,
          paddingHorizontal: spacing.gutter,
          flexDirection: "row",
          alignItems: "center",
          gap: 10,
        }}
      >
        <CircleIconButton onPress={handleBack} accessibilityLabel="Geri dön">
          <BackIcon size={19} color={colors.textPrimary} />
        </CircleIconButton>

        <View
          style={{
            flex: 1,
            height: 44,
            borderRadius: radius.pill,
            backgroundColor: colors.surfaceWhite,
            borderWidth: 1,
            borderColor: colors.borderSubtle,
            paddingHorizontal: 14,
            flexDirection: "row",
            alignItems: "center",
            gap: 8,
          }}
        >
          <SearchIcon size={16} color={colors.textMuted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={commitRecentSearch}
            autoFocus
            placeholder="Buluşma, mekan veya kulüp ara..."
            placeholderTextColor={colors.textMuted}
            returnKeyType="search"
            style={{
              flex: 1,
              fontFamily: fonts.medium,
              fontSize: 13.5,
              color: colors.textPrimary,
            }}
          />
          {hasQuery ? (
            <PressableScale
              onPress={() => setQuery("")}
              accessibilityRole="button"
              accessibilityLabel="Aramayı temizle"
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <CloseIcon size={15} color={colors.textSecondary} />
            </PressableScale>
          ) : null}
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingHorizontal: spacing.gutter,
          paddingBottom: 32,
          gap: 18,
        }}
      >
        {/* Recent & Trending (when query empty) */}
        {!hasQuery ? (
          <>
            {state.recentSearches.length > 0 ? (
              <View style={{ gap: 10 }}>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <KotiaText variant="subSectionTitle">Son aramalar</KotiaText>
                  <PressableScale
                    onPress={() => dispatch({ type: "CLEAR_RECENT_SEARCHES" })}
                    accessibilityRole="button"
                    accessibilityLabel="Son aramaları temizle"
                  >
                    <KotiaText variant="actionLink">Temizle</KotiaText>
                  </PressableScale>
                </View>

                <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
                  {state.recentSearches.map((term) => (
                    <PressableScale
                      key={term}
                      onPress={() => setQuery(term)}
                      haptic="selection"
                      style={{
                        paddingHorizontal: 13,
                        paddingVertical: 7,
                        borderRadius: radius.pill,
                        backgroundColor: colors.surfaceWhite,
                        borderWidth: 1,
                        borderColor: colors.borderSubtle,
                      }}
                    >
                      <KotiaText variant="chip">{term}</KotiaText>
                    </PressableScale>
                  ))}
                </View>
              </View>
            ) : null}

            <View style={{ gap: 10 }}>
              <KotiaText variant="subSectionTitle">Kütahya'da popüler</KotiaText>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
                {TRENDING_TAGS.map((tag) => (
                  <PressableScale
                    key={tag}
                    onPress={() => setQuery(tag)}
                    haptic="selection"
                    style={{
                      paddingHorizontal: 13,
                      paddingVertical: 7,
                      borderRadius: radius.pill,
                      backgroundColor: colors.surfaceTintTeal,
                    }}
                  >
                    <KotiaText variant="chip" style={{ color: colors.textTealDark }}>
                      {tag}
                    </KotiaText>
                  </PressableScale>
                ))}
              </View>
            </View>
          </>
        ) : null}

        {/* Empty State */}
        {hasQuery && totalCount === 0 ? (
          <View
            style={{
              backgroundColor: colors.surfaceWhite,
              borderRadius: radius.card,
              borderCurve: "continuous",
              borderWidth: 1,
              borderColor: colors.borderSubtle,
              padding: 22,
              alignItems: "center",
              gap: 6,
            }}
          >
            <KotiaText variant="subSectionTitle">Sonuç bulunamadı</KotiaText>
            <KotiaText variant="meta" style={{ textAlign: "center" }}>
              "{query.trim()}" için eşleşen buluşma, mekan veya kulüp yok. Farklı bir
              kelime deneyebilirsin.
            </KotiaText>
          </View>
        ) : null}

        {/* Meetups */}
        {results.meetups.length > 0 ? (
          <View style={{ gap: 10 }}>
            <KotiaText variant="subSectionTitle">
              {hasQuery ? `Buluşmalar (${results.meetups.length})` : "Öne çıkan buluşmalar"}
            </KotiaText>
            <View style={{ gap: 9 }}>
              {results.meetups.map((meetup) => (
                <MeetupListRow
                  key={meetup.id}
                  meetup={meetup}
                  onPress={() => {
                    commitRecentSearch();
                    router.push(`/meetup/${meetup.id}`);
                  }}
                  onJoinPress={() =>
                    dispatch({ type: "TOGGLE_JOIN_MEETUP", meetupId: meetup.id })
                  }
                />
              ))}
            </View>
          </View>
        ) : null}

        {/* Places */}
        {results.places.length > 0 ? (
          <View style={{ gap: 10 }}>
            <KotiaText variant="subSectionTitle">
              {hasQuery ? `Mekanlar (${results.places.length})` : "Keşfedilecek mekanlar"}
            </KotiaText>
            <View style={{ gap: 9 }}>
              {results.places.map((place) => (
                <PlaceGuideRow
                  key={place.id}
                  place={place}
                  onPress={() => {
                    commitRecentSearch();
                    router.push(`/place/${place.id}`);
                  }}
                  onToggleSave={() =>
                    dispatch({ type: "TOGGLE_SAVE_PLACE", placeId: place.id })
                  }
                />
              ))}
            </View>
          </View>
        ) : null}

        {/* Clubs */}
        {results.clubs.length > 0 ? (
          <View style={{ gap: 10 }}>
            <KotiaText variant="subSectionTitle">
              {hasQuery ? `Kulüpler (${results.clubs.length})` : "Popüler kulüpler"}
            </KotiaText>
            <View style={{ flexDirection: "row", gap: 11 }}>
              {results.clubs.slice(0, 2).map((club) => (
                <ClubCard
                  key={club.id}
                  club={club}
                  onPress={() => {
                    commitRecentSearch();
                    router.push(`/club/${club.id}`);
                  }}
                />
              ))}
              {results.clubs.length === 1 ? <View style={{ flex: 1 }} /> : null}
            </View>
          </View>
        ) : null}
      </ScrollView>
    </View>
  );
}
