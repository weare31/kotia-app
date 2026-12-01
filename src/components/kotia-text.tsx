import React from "react";
import { Text, type TextProps } from "react-native";
import { typography, type TypographyVariant } from "@/theme";

interface KotiaTextProps extends TextProps {
  variant?: TypographyVariant;
}

export function KotiaText({ variant = "body", style, ...props }: KotiaTextProps) {
  return <Text style={[typography[variant], style]} {...props} />;
}
