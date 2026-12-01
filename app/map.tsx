import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import { Linking, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CircleIconButton } from "@/components/circle-icon-button";
import { FilterChips } from "@/components/filter-chips";
import {
  BackIcon,
  GpsIcon,
  PinTealIcon,
  SearchIcon,
} from "@/components/icons/kotia-icons";
import { KotiaText } from "@/components/kotia-text";
import { KutahyaMap } from "@/components/kutahya-map";
import type { MapPinItem } from "@/components/kutahya-map-types";
import { LimeButton } from "@/components/lime-button";
import { PressableScale } from "@/components/pressable-scale";
import { TONE_STYLES } from "@/components/tone-styles";
import { IMAGE_ASSETS } from "@/data/assets";
import { useKotiaStore } from "@/store/kotia-store";
import { colors, radius, shadows, spacing } from "@/theme";

const MAP_FILTERS = ["Tümü", "Buluşmalar", "Mekanlar", "Rotalar"];

export default function MapScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { state } = useKotiaStore();
  const [filter, setFilter] = useState("Tümü");
  const [recenterSignal, setRecenterSignal] = useState(0);
  const [gpsToast, setGpsToast] = useState<string | null>(null);

  const allPins = useMemo<MapPinItem[]>(() => {
    const meetupPins: MapPinItem[] = state.meetups
      .filter((m) => !m.isPast)
      .slice(0, 4)
      .map((m) => ({
        id: m.id,
        kind: "meetup",
        label: `${m.category} · ${m.time}`,
        title: m.title,
        subtitle: `${m.venue} · ${m.location}`,
        meta: `${m.dayLabel} ${m.time} · ${m.attendeeIds.length} kişi geliyor`,
        tone: m.badgeTone,
        photo: m.photo,
        detailRoute: `/meetup/${m.id}`,
        coordinates: m.coordinates,
        mapPos: m.mapPos,
      }));

    const placePins: MapPinItem[] = state.places.map((p) => ({
      id: p.id,
      kind: p.isRoute ? "route" : "place",
      label: p.shortTitle,
      title: p.name,
      subtitle: `${p.district} · ${p.distance}`,
      meta: `${p.rating} ★ · ${p.tag}`,
      tone: p.categoryTone,
      photo: p.photo,
      detailRoute: `/place/${p.id}`,
      coordinates: p.coordinates,
      mapPos: p.mapPos,
    }));

    return [...meetupPins, ...placePins];
  }, [state.meetups, state.places]);

  const filteredPins = useMemo(() => {
    if (filter === "Tümü") return allPins;
    if (filter === "Buluşmalar") return allPins.filter((p) => p.kind === "meetup");
    if (filter === "Mekanlar") return allPins.filter((p) => p.kind === "place");
    return allPins.filter((p) => p.kind === "route");
  }, [allPins, filter]);

  const [selectedPinId, setSelectedPinId] = useState<string>(allPins[0]?.id ?? "");

  const selectedPin = useMemo(
    () =>
      filteredPins.find((p) => p.id === selectedPinId) ??
      filteredPins[0] ??
      allPins[0],
    [filteredPins, selectedPinId, allPins]
  );

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/");
  };

  const handleRecenter = () => {
    setRecenterSignal((s) => s + 1);
    setGpsToast("Harita Kütahya Merkez'e odaklandı");
    setTimeout(() => setGpsToast(null), 2000);
  };

  const handleDirections = () => {
    if (!selectedPin) return;
    const { latitude, longitude } = selectedPin.coordinates;
    const url = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
    void Linking.openURL(url);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.surfaceMapBase }}>
      {/* Interactive Kütahya Map */}
      <KutahyaMap
        pins={filteredPins}
        selectedPinId={selectedPin?.id ?? null}
        onSelectPin={setSelectedPinId}
        recenterSignal={recenterSignal}
      />

      {/* Floating Top Bar + Filter Chips */}
      <View
        pointerEvents="box-none"
        style={{
          position: "absolute",
          top: Math.max(insets.top, 12) + 6,
          left: 0,
          right: 0,
          gap: 10,
        }}
      >
        <View
          style={{
            paddingHorizontal: spacing.gutter,
            flexDirection: "row",
            alignItems: "center",
            gap: 8,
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

          <PressableScale
            onPress={() => router.push("/search")}
            accessibilityRole="button"
            accessibilityLabel="Haritada ara"
            style={{
              flex: 1,
              height: 40,
              borderRadius: radius.pill,
              backgroundColor: colors.surfaceOverlayLight,
              paddingHorizontal: 14,
              flexDirection: "row",
              alignItems: "center",
              gap: 8,
              boxShadow: shadows.milestoneBadge,
            }}
          >
            <SearchIcon size={15} color={colors.textSecondary} />
            <KotiaText variant="meta" numberOfLines={1}>
              {state.selectedCity} haritasında ara...
            </KotiaText>
          </PressableScale>

          <CircleIconButton
            variant="frosted"
            elevated
            onPress={handleRecenter}
            accessibilityLabel="Konumuma odaklan"
          >
            <GpsIcon size={17} color={colors.brandTeal} />
          </CircleIconButton>
        </View>

        <FilterChips
          items={MAP_FILTERS}
          selected={filter}
          onSelect={(next) => {
            setFilter(next);
          }}
          horizontalPadding={spacing.gutter}
        />

        {gpsToast ? (
          <View
            style={{
              alignSelf: "center",
              paddingHorizontal: 12,
              paddingVertical: 6,
              borderRadius: radius.pill,
              backgroundColor: colors.brandIndigo,
            }}
          >
            <KotiaText variant="badge" style={{ color: colors.textOnDark }}>
              {gpsToast}
            </KotiaText>
          </View>
        ) : null}
      </View>

      {/* Floating Bottom Selected Pin Preview Card */}
      {selectedPin ? (
        <View
          style={{
            position: "absolute",
            left: spacing.gutter,
            right: spacing.gutter,
            bottom: Math.max(insets.bottom, 14) + 6,
            backgroundColor: colors.surfaceWhite,
            borderRadius: radius.cardLg,
            borderCurve: "continuous",
            borderWidth: 1,
            borderColor: colors.borderSubtle,
            padding: 13,
            gap: 12,
            boxShadow: shadows.heroCard,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            <View
              style={{
                width: 66,
                height: 66,
                borderRadius: radius.md,
                borderCurve: "continuous",
                overflow: "hidden",
                backgroundColor: colors.surfacePill,
              }}
            >
              <Image
                source={IMAGE_ASSETS[selectedPin.photo]}
                style={{ width: 66, height: 66 }}
                contentFit="cover"
              />
            </View>

            <View style={{ flex: 1, gap: 3 }}>
              <View
                style={{
                  alignSelf: "flex-start",
                  paddingHorizontal: 8,
                  paddingVertical: 2.5,
                  borderRadius: radius.pill,
                  backgroundColor: TONE_STYLES[selectedPin.tone].bg,
                }}
              >
                <KotiaText
                  variant="badge"
                  style={{ fontSize: 10, color: TONE_STYLES[selectedPin.tone].fg }}
                >
                  {selectedPin.kind === "meetup"
                    ? "Buluşma"
                    : selectedPin.kind === "route"
                      ? "Kültür Rotası"
                      : "Mekan"}
                </KotiaText>
              </View>

              <KotiaText variant="itemTitle" numberOfLines={1}>
                {selectedPin.title}
              </KotiaText>

              <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                <PinTealIcon size={12} color={colors.brandTeal} />
                <KotiaText variant="meta" numberOfLines={1} style={{ flex: 1 }}>
                  {selectedPin.subtitle}
                </KotiaText>
              </View>

              <KotiaText variant="meta" style={{ fontSize: 11 }}>
                {selectedPin.meta}
              </KotiaText>
            </View>
          </View>

          <View style={{ flexDirection: "row", alignItems: "center", gap: 9 }}>
            <PressableScale
              onPress={handleDirections}
              accessibilityRole="button"
              accessibilityLabel="Yol tarifi al"
              style={{
                height: 40,
                paddingHorizontal: 14,
                borderRadius: radius.pill,
                backgroundColor: colors.surfacePill,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <KotiaText variant="button">Yol tarifi</KotiaText>
            </PressableScale>

            <View style={{ flex: 1 }}>
              <LimeButton
                label="Detayları gör"
                size="md"
                fullWidth
                style={{ height: 40 }}
                onPress={() => router.push(selectedPin.detailRoute as never)}
              />
            </View>
          </View>
        </View>
      ) : null}
    </View>
  );
}
