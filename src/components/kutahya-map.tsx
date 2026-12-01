import React, { useEffect, useRef } from "react";
import { View } from "react-native";
import MapView, { Marker, type Region } from "react-native-maps";
import { colors, radius, shadows } from "@/theme";
import type { AccentTone } from "@/types/models";
import { KotiaText } from "./kotia-text";
import type { KutahyaMapProps } from "./kutahya-map-types";

const KUTAHYA_INITIAL_REGION: Region = {
  latitude: 39.4212,
  longitude: 29.9808,
  latitudeDelta: 0.022,
  longitudeDelta: 0.022,
};

function getPinBackground(tone: AccentTone, isSelected: boolean): string {
  if (isSelected) return colors.brandIndigo;
  if (tone === "teal") return colors.brandTeal;
  if (tone === "peach") return colors.avatarPeach;
  if (tone === "lavender") return colors.brandLavender;
  if (tone === "sky") return colors.avatarSky;
  return colors.brandIndigo;
}

export function KutahyaMap({
  pins,
  selectedPinId,
  onSelectPin,
  recenterSignal,
}: KutahyaMapProps) {
  const mapRef = useRef<MapView | null>(null);

  useEffect(() => {
    if (recenterSignal > 0) {
      mapRef.current?.animateToRegion(KUTAHYA_INITIAL_REGION, 450);
    }
  }, [recenterSignal]);

  return (
    <MapView
      ref={mapRef}
      style={{ flex: 1 }}
      initialRegion={KUTAHYA_INITIAL_REGION}
      showsCompass={false}
      showsScale={false}
    >
      {/* User Simulated Location Marker in Germiyan / Merkez */}
      <Marker
        coordinate={{ latitude: 39.4209, longitude: 29.9815 }}
        anchor={{ x: 0.5, y: 0.5 }}
        tracksViewChanges={false}
      >
        <View
          style={{
            width: 32,
            height: 32,
            borderRadius: radius.pill,
            backgroundColor: colors.mapUserHalo,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <View
            style={{
              width: 14,
              height: 14,
              borderRadius: radius.pill,
              backgroundColor: colors.brandTeal,
              borderWidth: 2.5,
              borderColor: colors.surfaceWhite,
            }}
          />
        </View>
      </Marker>

      {pins.map((pin) => {
        const isSelected = pin.id === selectedPinId;
        return (
          <Marker
            key={pin.id}
            coordinate={pin.coordinates}
            onPress={() => onSelectPin(pin.id)}
            tracksViewChanges={false}
          >
            <View
              style={{
                paddingHorizontal: 11,
                paddingVertical: 6,
                borderRadius: radius.pill,
                backgroundColor: getPinBackground(pin.tone, isSelected),
                borderWidth: isSelected ? 2.5 : 1.5,
                borderColor: isSelected ? colors.brandLime : colors.surfaceWhite,
                boxShadow: shadows.milestoneBadge,
              }}
            >
              <KotiaText
                variant="badge"
                style={{
                  color: colors.textOnDark,
                  fontSize: 11,
                }}
              >
                {pin.label}
              </KotiaText>
            </View>
          </Marker>
        );
      })}
    </MapView>
  );
}
