import * as Haptics from "expo-haptics";
import React from "react";
import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from "react-native";
import { motion } from "@/theme";

interface PressableScaleProps extends Omit<PressableProps, "style"> {
  style?: StyleProp<ViewStyle>;
  haptic?: "none" | "light" | "selection";
  scaleTo?: number;
}

export function PressableScale({
  style,
  haptic = "light",
  scaleTo = motion.pressScale,
  onPress,
  disabled,
  children,
  ...rest
}: PressableScaleProps) {
  const handlePress: PressableProps["onPress"] = (event) => {
    if (process.env.EXPO_OS === "ios" && haptic !== "none") {
      if (haptic === "selection") {
        void Haptics.selectionAsync();
      } else {
        void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
    }
    onPress?.(event);
  };

  return (
    <Pressable
      disabled={disabled}
      onPress={handlePress}
      pressRetentionOffset={{ top: 10, bottom: 10, left: 10, right: 10 }}
      style={({ pressed }) => [
        style,
        {
          opacity: disabled ? 0.45 : pressed ? 0.92 : 1,
          transform: [{ scale: pressed && !disabled ? scaleTo : 1 }],
        },
      ]}
      {...rest}
    >
      {children}
    </Pressable>
  );
}
