import { useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import { ScrollView, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  CheckIcon,
  GpsIcon,
  PinTealIcon,
  SearchIcon,
} from "@/components/icons/kotia-icons";
import { KotiaText } from "@/components/kotia-text";
import { LimeButton } from "@/components/lime-button";
import { PressableScale } from "@/components/pressable-scale";
import { ScreenHeaderBar } from "@/components/screen-header-bar";
import { CITY_OPTIONS } from "@/data/kutahya-seed";
import { useKotiaStore } from "@/store/kotia-store";
import { colors, fonts, radius, shadows, spacing } from "@/theme";

export default function LocationPickerScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { state, dispatch } = useKotiaStore();

  const [query, setQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState(state.selectedCity);
  const [selectedDistrict, setSelectedDistrict] = useState(state.selectedDistrict);
  const [gpsStatus, setGpsStatus] = useState<string | null>(null);

  const activeCityObj = useMemo(
    () => CITY_OPTIONS.find((c) => c.name === selectedCity) ?? CITY_OPTIONS[0],
    [selectedCity]
  );

  const filteredCities = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("tr-TR");
    if (!q) return CITY_OPTIONS;
    return CITY_OPTIONS.filter(
      (c) =>
        c.name.toLocaleLowerCase("tr-TR").includes(q) ||
        c.districts.some((d) => d.toLocaleLowerCase("tr-TR").includes(q))
    );
  }, [query]);

  const handleUseGps = () => {
    setSelectedCity("Kütahya");
    setSelectedDistrict("Germiyan");
    setGpsStatus("Konum algılandı: Kütahya · Germiyan Sokağı");
  };

  const handleConfirm = () => {
    dispatch({
      type: "SET_LOCATION",
      city: selectedCity,
      district: selectedDistrict,
    });
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.surfaceCanvas }}>
      <ScreenHeaderBar title="Şehir ve Semt Seç" leftIcon="close" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingHorizontal: spacing.gutter,
          paddingTop: 6,
          paddingBottom: 24,
          gap: 16,
        }}
      >
        {/* Search Input */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
            backgroundColor: colors.surfaceWhite,
            borderRadius: radius.pill,
            borderWidth: 1,
            borderColor: colors.borderSubtle,
            paddingHorizontal: 14,
            height: 44,
          }}
        >
          <SearchIcon size={16} color={colors.textMuted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Şehir veya semt ara..."
            placeholderTextColor={colors.textMuted}
            style={{
              flex: 1,
              fontFamily: fonts.medium,
              fontSize: 13.5,
              color: colors.textPrimary,
            }}
          />
        </View>

        {/* GPS Quick Card */}
        <PressableScale
          onPress={handleUseGps}
          haptic="selection"
          accessibilityRole="button"
          accessibilityLabel="Mevcut konumumu GPS ile kullan"
          style={{
            backgroundColor: colors.surfaceTintTeal,
            borderRadius: radius.cardMd,
            borderCurve: "continuous",
            padding: 14,
            flexDirection: "row",
            alignItems: "center",
            gap: 12,
          }}
        >
          <View
            style={{
              width: 38,
              height: 38,
              borderRadius: radius.pill,
              backgroundColor: colors.surfaceWhite,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <GpsIcon size={18} color={colors.brandTeal} />
          </View>
          <View style={{ flex: 1, gap: 2 }}>
            <KotiaText variant="itemTitle" style={{ color: colors.textTealDark }}>
              Mevcut konumumu kullan
            </KotiaText>
            <KotiaText variant="meta" style={{ color: colors.textTealDark }}>
              {gpsStatus ?? "GPS ile yakınındaki buluşmaları öne çıkar"}
            </KotiaText>
          </View>
        </PressableScale>

        {/* Districts for Selected City */}
        <View style={{ gap: 10 }}>
          <KotiaText variant="subSectionTitle">{activeCityObj.name} semtleri</KotiaText>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
            {activeCityObj.districts.map((district) => {
              const active = selectedDistrict === district;
              return (
                <PressableScale
                  key={district}
                  onPress={() => setSelectedDistrict(district)}
                  haptic="selection"
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  style={{
                    paddingHorizontal: 14,
                    paddingVertical: 8,
                    borderRadius: radius.pill,
                    backgroundColor: active ? colors.textPrimary : colors.surfaceWhite,
                    borderWidth: active ? 0 : 1,
                    borderColor: colors.borderSubtle,
                  }}
                >
                  <KotiaText variant={active ? "chipActive" : "chip"}>
                    {district}
                  </KotiaText>
                </PressableScale>
              );
            })}
          </View>
        </View>

        {/* Nearby Cities */}
        <View style={{ gap: 10 }}>
          <KotiaText variant="subSectionTitle">Yakındaki şehirler</KotiaText>
          <View style={{ gap: 9 }}>
            {filteredCities.map((city) => {
              const active = selectedCity === city.name;
              return (
                <PressableScale
                  key={city.name}
                  onPress={() => {
                    setSelectedCity(city.name);
                    setSelectedDistrict(city.districts[0]);
                  }}
                  haptic="selection"
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  style={{
                    backgroundColor: colors.surfaceWhite,
                    borderRadius: radius.cardMd,
                    borderCurve: "continuous",
                    borderWidth: active ? 1.5 : 1,
                    borderColor: active ? colors.brandTeal : colors.borderSubtle,
                    padding: 14,
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    boxShadow: shadows.rewardCard,
                  }}
                >
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 11 }}>
                    <View
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: radius.pill,
                        backgroundColor: active
                          ? colors.surfaceTintTeal
                          : colors.surfacePill,
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <PinTealIcon
                        size={16}
                        color={active ? colors.brandTeal : colors.textSecondary}
                      />
                    </View>
                    <View style={{ gap: 2 }}>
                      <KotiaText variant="itemTitle">{city.name}</KotiaText>
                      <KotiaText variant="meta">
                        {city.activeMeetups} buluşma · {city.activeClubs} aktif kulüp
                      </KotiaText>
                    </View>
                  </View>

                  {active ? (
                    <View
                      style={{
                        width: 26,
                        height: 26,
                        borderRadius: radius.pill,
                        backgroundColor: colors.brandLime,
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <CheckIcon size={14} color={colors.textPrimary} />
                    </View>
                  ) : null}
                </PressableScale>
              );
            })}
          </View>
        </View>
      </ScrollView>

      {/* Fixed Bottom Confirm CTA */}
      <View
        style={{
          backgroundColor: colors.surfaceWhite,
          borderTopWidth: 1,
          borderTopColor: colors.borderSubtle,
          paddingHorizontal: spacing.gutter,
          paddingTop: 12,
          paddingBottom: Math.max(insets.bottom, 14),
          boxShadow: shadows.bottomBar,
        }}
      >
        <LimeButton
          label={`${selectedCity} ile Devam Et`}
          icon="arrow"
          size="lg"
          fullWidth
          glow
          onPress={handleConfirm}
        />
      </View>
    </View>
  );
}
