import { colors } from "@/theme";
import type { AccentTone } from "@/types/models";

export const TONE_STYLES: Record<AccentTone, { bg: string; fg: string }> = {
  teal: { bg: colors.surfaceTintTeal, fg: colors.textTealDark },
  lavender: { bg: colors.surfaceTintLavender, fg: colors.textLavenderDark },
  peach: { bg: colors.surfaceTintPeach, fg: colors.textPeachDark },
  sky: { bg: colors.surfaceTintSky, fg: colors.textSkyDark },
  lime: { bg: colors.surfaceTintLime, fg: colors.textPrimary },
};
