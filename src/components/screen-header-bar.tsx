import { useRouter } from "expo-router";
import React from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, spacing } from "@/theme";
import { CircleIconButton } from "./circle-icon-button";
import { BackIcon, CloseIcon } from "./icons/kotia-icons";
import { KotiaText } from "./kotia-text";

interface ScreenHeaderBarProps {
  title: string;
  subtitle?: string;
  leftIcon?: "back" | "close";
  onLeftPress?: () => void;
  rightElement?: React.ReactNode;
  safeTop?: boolean;
}

export function ScreenHeaderBar({
  title,
  subtitle,
  leftIcon = "back",
  onLeftPress,
  rightElement,
  safeTop = true,
}: ScreenHeaderBarProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const handleBack = () => {
    if (onLeftPress) {
      onLeftPress();
      return;
    }
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  };

  return (
    <View
      style={{
        paddingTop: safeTop ? Math.max(insets.top, 12) + 6 : 12,
        paddingBottom: 10,
        paddingHorizontal: spacing.gutter,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 10,
        backgroundColor: colors.surfaceCanvas,
      }}
    >
      <CircleIconButton
        onPress={handleBack}
        accessibilityLabel={leftIcon === "close" ? "Kapat" : "Geri dön"}
      >
        {leftIcon === "close" ? (
          <CloseIcon size={17} color={colors.textPrimary} />
        ) : (
          <BackIcon size={19} color={colors.textPrimary} />
        )}
      </CircleIconButton>

      <View style={{ flex: 1, alignItems: "center" }}>
        <KotiaText variant="screenHeader" numberOfLines={1}>
          {title}
        </KotiaText>
        {subtitle ? (
          <KotiaText variant="meta" numberOfLines={1}>
            {subtitle}
          </KotiaText>
        ) : null}
      </View>

      <View style={{ minWidth: 36, alignItems: "flex-end" }}>
        {rightElement ?? <View style={{ width: 36, height: 36 }} />}
      </View>
    </View>
  );
}
