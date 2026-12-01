import React from "react";
import { View } from "react-native";
import { colors, radius, shadows } from "@/theme";
import type { Meetup } from "@/types/models";
import { CheckIcon, PinTealIcon } from "./icons/kotia-icons";
import { KotiaText } from "./kotia-text";
import { PressableScale } from "./pressable-scale";
import { TONE_STYLES } from "./tone-styles";

interface MeetupListRowProps {
  meetup: Meetup;
  onPress: () => void;
  onJoinPress?: () => void;
  actionLabelOverride?: string;
}

export function MeetupListRow({
  meetup,
  onPress,
  onJoinPress,
  actionLabelOverride,
}: MeetupListRowProps) {
  const badge = TONE_STYLES[meetup.badgeTone];
  const count = meetup.attendeeIds.length;

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        paddingVertical: 11,
        paddingHorizontal: 12,
        borderRadius: radius.cardMd,
        borderCurve: "continuous",
        backgroundColor: colors.surfaceWhite,
        borderWidth: 1,
        borderColor: colors.borderSubtle,
        boxShadow: shadows.rewardCard,
      }}
    >
      <PressableScale
        onPress={onPress}
        scaleTo={0.985}
        accessibilityRole="button"
        accessibilityLabel={`${meetup.title}, ${meetup.dayLabel} ${meetup.time}, ${meetup.location}`}
        style={{
          flex: 1,
          flexDirection: "row",
          alignItems: "center",
          gap: 12,
        }}
      >
        {/* Date/Time Square Badge */}
        <View
          style={{
            width: 52,
            height: 52,
            borderRadius: radius.md,
            borderCurve: "continuous",
            backgroundColor: badge.bg,
            alignItems: "center",
            justifyContent: "center",
            gap: 2,
          }}
        >
          <KotiaText
            variant="badge"
            style={{
              fontSize: 9,
              lineHeight: 11,
              letterSpacing: 0.4,
              color: badge.fg,
            }}
          >
            {meetup.dayLabel}
          </KotiaText>
          <KotiaText
            variant="itemTitle"
            style={{
              fontSize: 14,
              lineHeight: 17,
              fontVariant: ["tabular-nums"],
            }}
          >
            {meetup.time}
          </KotiaText>
        </View>

        {/* Details Column */}
        <View style={{ flex: 1, gap: 4 }}>
          <KotiaText variant="itemTitle" numberOfLines={1}>
            {meetup.title}
          </KotiaText>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
            <PinTealIcon size={12} color={colors.brandTeal} />
            <KotiaText variant="meta" numberOfLines={1} style={{ flex: 1 }}>
              {meetup.location} · {count} kişi gidiyor
            </KotiaText>
          </View>
        </View>
      </PressableScale>

      {/* Right Compact Pill */}
      <PressableScale
        onPress={onJoinPress ?? onPress}
        accessibilityRole="button"
        accessibilityLabel={
          actionLabelOverride ?? (meetup.isJoined ? "Katıldın" : "Katıl")
        }
        hitSlop={{ top: 8, bottom: 8, left: 6, right: 6 }}
        style={{
          height: 30,
          paddingHorizontal: 12,
          borderRadius: radius.pill,
          backgroundColor: meetup.isJoined ? colors.surfaceTintTeal : colors.surfaceTintLime,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 3,
        }}
      >
        {meetup.isJoined && !actionLabelOverride ? (
          <CheckIcon size={11} color={colors.textTealDark} />
        ) : null}
        <KotiaText
          variant="badge"
          style={{
            fontSize: 11.5,
            lineHeight: 14,
            color: meetup.isJoined && !actionLabelOverride ? colors.textTealDark : colors.textPrimary,
          }}
        >
          {actionLabelOverride ?? (meetup.isJoined ? "Katıldın" : "Katıl")}
        </KotiaText>
      </PressableScale>
    </View>
  );
}
