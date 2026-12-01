import React from "react";
import { View } from "react-native";
import Svg, { Circle, Ellipse, Path } from "react-native-svg";
import { colors, radius, shadows } from "@/theme";
import type { AccentTone } from "@/types/models";
import { KotiaText } from "./kotia-text";
import type { KutahyaMapProps } from "./kutahya-map-types";
import { PressableScale } from "./pressable-scale";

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
}: KutahyaMapProps) {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.surfaceMapBase,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Stylized Editorial Kütahya Vector Map */}
      <Svg
        width="100%"
        height="100%"
        viewBox="0 0 390 844"
        preserveAspectRatio="xMidYMid slice"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Green Hills & Parks */}
        <Ellipse cx="72" cy="210" rx="88" ry="62" fill={colors.surfaceMapPark} />
        <Ellipse cx="322" cy="182" rx="95" ry="70" fill={colors.surfaceMapParkAlt} />
        <Ellipse cx="315" cy="485" rx="76" ry="54" fill={colors.surfaceMapPark} />
        <Ellipse cx="68" cy="590" rx="82" ry="68" fill={colors.surfaceMapParkAlt} />

        {/* Stream / Water Curve */}
        <Path
          d="M -20 420 Q 110 385 190 445 T 410 475"
          stroke={colors.surfaceMapWater}
          strokeWidth="22"
          fill="none"
          strokeLinecap="round"
        />

        {/* Secondary Streets */}
        <Path
          d="M 20 120 L 370 280 M 40 310 L 365 215 M 115 80 L 95 760 M 240 90 L 270 760 M 15 510 L 380 565"
          stroke={colors.mapStreet}
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
        />

        {/* Major Streets */}
        <Path
          d="M -10 250 Q 150 295 395 250 M 168 60 Q 192 340 164 780 M 55 690 Q 210 580 390 610"
          stroke={colors.mapStreetMajor}
          strokeWidth="12"
          fill="none"
          strokeLinecap="round"
        />

        {/* Dashed Walking Route (Germiyan -> Hisar Tepesi) */}
        <Path
          d="M 180 290 Q 225 250 264 208"
          stroke={colors.brandIndigo}
          strokeWidth="2.5"
          strokeDasharray="6 6"
          fill="none"
          strokeLinecap="round"
          opacity={0.55}
        />

        {/* Simulated User Location Halo */}
        <Circle cx="195" cy="396" r="24" fill={colors.mapUserHalo} />
        <Circle cx="195" cy="396" r="8" fill={colors.brandTeal} stroke={colors.surfaceWhite} strokeWidth="3" />
      </Svg>

      {/* Editorial District Labels */}
      <KotiaText
        variant="badge"
        style={{
          position: "absolute",
          top: "18%",
          right: "11%",
          color: colors.textMapLabel,
          letterSpacing: 1.4,
          fontSize: 10,
        }}
      >
        HİSAR TEPESİ
      </KotiaText>
      <KotiaText
        variant="badge"
        style={{
          position: "absolute",
          top: "30%",
          left: "12%",
          color: colors.textMapLabel,
          letterSpacing: 1.4,
          fontSize: 10,
        }}
      >
        GERMİYAN SOKAĞI
      </KotiaText>
      <KotiaText
        variant="badge"
        style={{
          position: "absolute",
          top: "56%",
          left: "9%",
          color: colors.textMapLabel,
          letterSpacing: 1.4,
          fontSize: 10,
        }}
      >
        VAZO SOKAK
      </KotiaText>
      <KotiaText
        variant="badge"
        style={{
          position: "absolute",
          top: "49%",
          right: "15%",
          color: colors.textMapLabel,
          letterSpacing: 1.4,
          fontSize: 10,
        }}
      >
        MERKEZ
      </KotiaText>

      {/* Interactive Pin Pills */}
      {pins.map((pin) => {
        const isSelected = pin.id === selectedPinId;
        return (
          <View
            key={pin.id}
            style={{
              position: "absolute",
              left: `${pin.mapPos.x}%`,
              top: `${pin.mapPos.y}%`,
              transform: [{ translateX: -48 }, { translateY: -18 }],
              zIndex: isSelected ? 10 : 5,
            }}
          >
            <PressableScale
              onPress={() => onSelectPin(pin.id)}
              haptic="selection"
              accessibilityRole="button"
              accessibilityLabel={`${pin.title} harita iğnesi`}
              accessibilityState={{ selected: isSelected }}
              style={{
                paddingHorizontal: 12,
                paddingVertical: 7,
                borderRadius: radius.pill,
                backgroundColor: getPinBackground(pin.tone, isSelected),
                borderWidth: isSelected ? 2.5 : 1.5,
                borderColor: isSelected ? colors.brandLime : colors.surfaceWhite,
                boxShadow: shadows.milestoneBadge,
                flexDirection: "row",
                alignItems: "center",
                gap: 5,
              }}
            >
              <View
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: radius.pill,
                  backgroundColor: isSelected ? colors.brandLime : colors.surfaceWhite,
                }}
              />
              <KotiaText
                variant="badge"
                numberOfLines={1}
                style={{
                  color: colors.textOnDark,
                  fontSize: 11,
                }}
              >
                {pin.label}
              </KotiaText>
            </PressableScale>
          </View>
        );
      })}
    </View>
  );
}
