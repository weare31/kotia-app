import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { View } from "react-native";
import Svg, { Line } from "react-native-svg";
import { IMAGE_ASSETS } from "@/data/assets";
import { colors, radius, shadows } from "@/theme";
import type { ImageAssetKey, Meetup } from "@/types/models";
import { CheckIcon, PinTealIcon } from "./icons/kotia-icons";
import { KotiaText } from "./kotia-text";
import { LimeButton } from "./lime-button";
import { PressableScale } from "./pressable-scale";

interface HeroTicketCardProps {
  meetup: Meetup;
  onCardPress: () => void;
  onActionPress: () => void;
}

const MINI_AVATARS: ImageAssetKey[] = ["avatar-mert", "avatar-mini-sunglasses", "avatar-can"];

export function HeroTicketCard({
  meetup,
  onCardPress,
  onActionPress,
}: HeroTicketCardProps) {
  const attendeeCount = meetup.attendeeIds.length;

  return (
    <View
      style={{
        paddingTop: 10,
        position: "relative",
      }}
    >
      {/* Indigo Ticket Surface */}
      <View
        style={{
          borderRadius: radius.ticket,
          borderCurve: "continuous",
          overflow: "hidden",
          boxShadow: shadows.heroCard,
          position: "relative",
        }}
      >
        <LinearGradient
          colors={[colors.brandIndigoTop, colors.brandIndigoDeep]}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={{
            paddingTop: 16,
            paddingBottom: 14,
            paddingHorizontal: 16,
            minHeight: 210,
            justifyContent: "space-between",
          }}
        >
          {/* Left Info Column */}
          <PressableScale
            onPress={onCardPress}
            scaleTo={0.985}
            accessibilityRole="button"
            accessibilityLabel={`${meetup.title} buluşma detayları`}
            style={{ width: "54%", gap: 10, paddingRight: 4, zIndex: 2 }}
          >
            <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
              <KotiaText variant="eyebrow">{meetup.dayLabel}</KotiaText>
              <KotiaText variant="eyebrow" style={{ color: colors.brandLime }}>
                /
              </KotiaText>
              <KotiaText variant="eyebrow">{meetup.time}</KotiaText>
            </View>

            <KotiaText variant="heroTitle">
              {meetup.heroTitle ?? meetup.title}
            </KotiaText>

            <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
              <PinTealIcon size={14} color={colors.brandTeal} />
              <KotiaText
                variant="bodyBold"
                style={{ color: colors.textOnDark, opacity: 0.92, fontSize: 12.5 }}
                numberOfLines={1}
              >
                {meetup.location}
              </KotiaText>
            </View>
          </PressableScale>

          {/* Dashed Perforation Line */}
          <View style={{ marginTop: 18, marginBottom: 10, zIndex: 1 }}>
            <Svg width="100%" height={2}>
              <Line
                x1="0"
                y1="1"
                x2="100%"
                y2="1"
                stroke={colors.ticketPerforation}
                strokeWidth="1.25"
                strokeDasharray="5 5"
                strokeLinecap="round"
              />
            </Svg>
          </View>

          {/* Ticket Bottom Bar */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              zIndex: 3,
            }}
          >
            <PressableScale
              onPress={onCardPress}
              scaleTo={0.98}
              accessibilityRole="button"
              accessibilityLabel={`${attendeeCount} kişi geliyor, detayları gör`}
              style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
            >
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                {MINI_AVATARS.map((key, idx) => (
                  <View
                    key={key}
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: radius.pill,
                      borderWidth: 2,
                      borderColor: colors.surfaceWhite,
                      overflow: "hidden",
                      marginLeft: idx === 0 ? 0 : -8,
                      zIndex: 3 - idx,
                    }}
                  >
                    <Image
                      source={IMAGE_ASSETS[key]}
                      style={{ width: 28, height: 28 }}
                      contentFit="cover"
                    />
                  </View>
                ))}
              </View>

              <KotiaText
                variant="actionLink"
                style={{ color: colors.textOnDark, opacity: 0.92 }}
              >
                {attendeeCount} kişi geliyor
              </KotiaText>
            </PressableScale>

            {meetup.isJoined ? (
              <PressableScale
                onPress={onActionPress}
                accessibilityRole="button"
                accessibilityLabel="Katılıyorsun, detaya git"
                style={{
                  height: 32,
                  paddingHorizontal: 12,
                  borderRadius: radius.pill,
                  backgroundColor: colors.brandLime,
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                <CheckIcon size={12} color={colors.textPrimary} />
                <KotiaText variant="button" style={{ fontSize: 12.5 }}>
                  Katılıyorsun
                </KotiaText>
              </PressableScale>
            ) : (
              <LimeButton label="Katıl" size="sm" onPress={onActionPress} />
            )}
          </View>
        </LinearGradient>

        {/* Left & Right Ticket Cutout Notches matching warm paper canvas */}
        <View
          pointerEvents="none"
          style={{
            position: "absolute",
            left: -10,
            top: 138,
            width: 20,
            height: 20,
            borderRadius: radius.pill,
            backgroundColor: colors.surfaceCanvas,
            zIndex: 4,
          }}
        />
        <View
          pointerEvents="none"
          style={{
            position: "absolute",
            right: -10,
            top: 138,
            width: 20,
            height: 20,
            borderRadius: radius.pill,
            backgroundColor: colors.surfaceCanvas,
            zIndex: 4,
          }}
        />
      </View>

      {/* Pop-Out Circular Meetup Photo (rises 10px above indigo card & clips flush on right edge) */}
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          width: 172,
          height: 174,
          overflow: "hidden",
          borderTopRightRadius: radius.ticket,
          zIndex: 5,
        }}
      >
        <View
          style={{
            width: 174,
            height: 174,
            marginLeft: 4,
            borderRadius: radius.pill,
            overflow: "hidden",
          }}
        >
          <Image
            source={IMAGE_ASSETS[meetup.photo]}
            style={{ width: 174, height: 174 }}
            contentFit="cover"
          />
        </View>
      </View>
    </View>
  );
}
