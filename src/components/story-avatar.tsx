import { Image } from "expo-image";
import React from "react";
import { View } from "react-native";
import { IMAGE_ASSETS } from "@/data/assets";
import { colors, radius } from "@/theme";
import type { UserProfile } from "@/types/models";
import { KotiaText } from "./kotia-text";
import { PressableScale } from "./pressable-scale";

interface StoryAvatarProps {
  user: UserProfile;
  onPress: () => void;
  size?: number;
}

export function StoryAvatar({ user, onPress, size = 68 }: StoryAvatarProps) {
  return (
    <PressableScale
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${user.name}${user.isOnline ? ", şu an müsait" : ""}`}
      style={{ alignItems: "center", gap: 6, width: size + 8 }}
    >
      <View style={{ width: size, height: size, position: "relative" }}>
        <View
          style={{
            width: size,
            height: size,
            borderRadius: radius.pill,
            backgroundColor: user.backdropColor,
            overflow: "hidden",
          }}
        >
          <Image
            source={IMAGE_ASSETS[user.avatar]}
            style={{ width: size, height: size }}
            contentFit="cover"
          />
        </View>

        {user.isOnline ? (
          <View
            style={{
              position: "absolute",
              right: 1,
              bottom: 1,
              width: 15,
              height: 15,
              borderRadius: radius.pill,
              backgroundColor: colors.statusOnline,
              borderWidth: 2.2,
              borderColor: colors.surfaceWhite,
            }}
          />
        ) : null}
      </View>

      <KotiaText variant="avatarName" numberOfLines={1}>
        {user.shortName}
      </KotiaText>
    </PressableScale>
  );
}
