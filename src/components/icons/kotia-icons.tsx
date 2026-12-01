import React from "react";
import Svg, { Circle, Path, Rect } from "react-native-svg";
import { colors } from "@/theme";

interface IconProps {
  size?: number;
  color?: string;
}

export function PinTealIcon({ size = 18, color = colors.brandTeal }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C7.58172 2 4 5.58172 4 10C4 15.25 12 22 12 22C12 22 20 15.25 20 10C20 5.58172 16.4183 2 12 2ZM12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z"
        fill={color}
      />
    </Svg>
  );
}

export function ChevronDownIcon({ size = 14, color = colors.textPrimary }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M6 9L12 15L18 9" stroke={color} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function ChevronRightIcon({ size = 14, color = colors.textPrimary }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M9 6L15 12L9 18" stroke={color} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function BackIcon({ size = 20, color = colors.textPrimary }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M15 6L9 12L15 18" stroke={color} strokeWidth={2.3} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function CloseIcon({ size = 18, color = colors.textPrimary }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M6.5 6.5L17.5 17.5M17.5 6.5L6.5 17.5" stroke={color} strokeWidth={2.3} strokeLinecap="round" />
    </Svg>
  );
}

export function SearchIcon({ size = 18, color = colors.textPrimary }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx={10.5} cy={10.5} r={7} stroke={color} strokeWidth={2.1} />
      <Path d="M15.8 15.8L20.5 20.5" stroke={color} strokeWidth={2.1} strokeLinecap="round" />
    </Svg>
  );
}

export function ArrowUpRightIcon({ size = 15, color = colors.textPrimary }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M7 17L17 7M17 7H8.5M17 7V15.5" stroke={color} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function PlusIcon({ size = 20, color = colors.textPrimary }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M12 5V19M5 12H19" stroke={color} strokeWidth={3.1} strokeLinecap="round" />
    </Svg>
  );
}

export function CrownIcon({ size = 14, color = colors.rewardCrown }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M3.2 7.8L6.8 11.4L12 5.2L17.2 11.4L20.8 7.8L19.1 17.6C18.96 18.42 18.25 19 17.42 19H6.58C5.75 19 5.04 18.42 4.9 17.6L3.2 7.8Z"
        fill={color}
      />
      <Circle cx={12} cy={4.2} r={1.4} fill={color} />
      <Circle cx={3} cy={6.8} r={1.2} fill={color} />
      <Circle cx={21} cy={6.8} r={1.2} fill={color} />
    </Svg>
  );
}

export function StarIcon({ size = 12, color = colors.accentAmber }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 2.4L14.95 8.38L21.55 9.34L16.77 14L17.9 20.57L12 17.47L6.1 20.57L7.23 14L2.45 9.34L9.05 8.38L12 2.4Z"
        fill={color}
      />
    </Svg>
  );
}

export function BookmarkIcon({ size = 16, color = colors.textPrimary, filled = false }: IconProps & { filled?: boolean }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M6.5 4.8C6.5 3.8 7.3 3 8.3 3H15.7C16.7 3 17.5 3.8 17.5 4.8V20.5L12 16.9L6.5 20.5V4.8Z"
        fill={filled ? color : "none"}
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function CheckIcon({ size = 14, color = colors.textPrimary }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M5 12.5L9.8 17.2L19.2 7.2" stroke={color} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function CalendarIcon({ size = 18, color = colors.textPrimary }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x={3.5} y={5} width={17} height={15.5} rx={3} stroke={color} strokeWidth={2} />
      <Path d="M3.5 10H20.5M8 3V6.5M16 3V6.5" stroke={color} strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
}

export function SettingsIcon({ size = 18, color = colors.textPrimary }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx={12} cy={12} r={3.2} stroke={color} strokeWidth={2} />
      <Path
        d="M12 3V5.2M12 18.8V21M3 12H5.2M18.8 12H21M5.6 5.6L7.2 7.2M16.8 16.8L18.4 18.4M18.4 5.6L16.8 7.2M7.2 16.8L5.6 18.4"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function ShareIcon({ size = 18, color = colors.textPrimary }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M12 15V4M12 4L8 8M12 4L16 8" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M5 13.5V18C5 19.1 5.9 20 7 20H17C18.1 20 19 19.1 19 18V13.5" stroke={color} strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
}

export function SendIcon({ size = 18, color = colors.textPrimary }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M21 3L10 14M21 3L14.5 21L10 14M21 3L3 9.5L10 14" stroke={color} strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function GpsIcon({ size = 18, color = colors.brandTeal }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx={12} cy={12} r={4} stroke={color} strokeWidth={2.2} />
      <Path d="M12 2.5V5.5M12 18.5V21.5M2.5 12H5.5M18.5 12H21.5" stroke={color} strokeWidth={2.2} strokeLinecap="round" />
    </Svg>
  );
}

export function BellIcon({ size = 18, color = colors.textPrimary }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M18 8.5C18 5.2 15.3 2.5 12 2.5C8.7 2.5 6 5.2 6 8.5C6 14 3.5 16 3.5 16H20.5C20.5 16 18 14 18 8.5Z" stroke={color} strokeWidth={1.9} strokeLinejoin="round" />
      <Path d="M10 19.5C10.5 20.4 11.2 21 12 21C12.8 21 13.5 20.4 14 19.5" stroke={color} strokeWidth={1.9} strokeLinecap="round" />
    </Svg>
  );
}

export function ShieldIcon({ size = 18, color = colors.textPrimary }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M12 3L4.5 6.2V11.8C4.5 16.5 7.7 20.5 12 21.8C16.3 20.5 19.5 16.5 19.5 11.8V6.2L12 3Z" stroke={color} strokeWidth={1.9} strokeLinejoin="round" />
    </Svg>
  );
}

export function ClockIcon({ size = 16, color = colors.textPrimary }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx={12} cy={12} r={9} stroke={color} strokeWidth={2} />
      <Path d="M12 7V12L15.2 14" stroke={color} strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
}

export function MessageIcon({ size = 18, color = colors.textPrimary }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M4 6.5C4 5.1 5.1 4 6.5 4H17.5C18.9 4 20 5.1 20 6.5V14.5C20 15.9 18.9 17 17.5 17H9L4.5 20.5V17H6.5C5.1 17 4 15.9 4 14.5V6.5Z" stroke={color} strokeWidth={1.9} strokeLinejoin="round" />
    </Svg>
  );
}

export function HelpIcon({ size = 18, color = colors.textPrimary }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx={12} cy={12} r={9} stroke={color} strokeWidth={1.9} />
      <Path d="M9.4 9.2C9.8 7.9 10.8 7.2 12.1 7.2C13.6 7.2 14.7 8.1 14.7 9.4C14.7 10.6 13.8 11.2 12.8 11.8C12.2 12.2 12 12.7 12 13.5" stroke={color} strokeWidth={1.9} strokeLinecap="round" />
      <Circle cx={12} cy={16.6} r={1.1} fill={color} />
    </Svg>
  );
}

export function LogoutIcon({ size = 18, color = colors.danger }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M9 4H6C4.9 4 4 4.9 4 6V18C4 19.1 4.9 20 6 20H9M16 16.5L20.5 12L16 7.5M20.5 12H9.5" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function GiftIcon({ size = 18, color = colors.textPrimary }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x={3.5} y={9} width={17} height={4} rx={1.2} stroke={color} strokeWidth={1.9} />
      <Path d="M5.5 13V19.2C5.5 20 6.2 20.7 7 20.7H17C17.8 20.7 18.5 20 18.5 19.2V13M12 9V20.7" stroke={color} strokeWidth={1.9} />
      <Path d="M12 9C12 6.8 10.3 5 8.5 5C7.1 5 6.3 6 6.8 7.2C7.2 8.2 9.2 9 12 9ZM12 9C12 6.8 13.7 5 15.5 5C16.9 5 17.7 6 17.2 7.2C16.8 8.2 14.8 9 12 9Z" stroke={color} strokeWidth={1.8} strokeLinejoin="round" />
    </Svg>
  );
}

export function MapIcon({ size = 18, color = colors.textPrimary }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M3.5 6.5L9 4L15 6.8L20.5 4.2V17.5L15 20L9 17.2L3.5 19.8V6.5Z" stroke={color} strokeWidth={1.9} strokeLinejoin="round" />
      <Path d="M9 4V17.2M15 6.8V20" stroke={color} strokeWidth={1.9} />
    </Svg>
  );
}

// Bottom Navigation Tab Icons (Active bright-teal badge vs Inactive crisp outline)
export function CompassTabIcon({ active, size = 24 }: { active: boolean; size?: number }) {
  if (active) {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Circle cx={12} cy={12} r={11} fill={colors.brandTealBright} />
        <Path d="M16.2 7.8L13.6 13.6L7.8 16.2L10.4 10.4L16.2 7.8Z" fill={colors.textPrimary} />
        <Circle cx={12} cy={12} r={1.2} fill={colors.brandTealBright} />
      </Svg>
    );
  }
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx={12} cy={12} r={9.2} stroke={colors.textPrimary} strokeWidth={1.9} />
      <Path d="M15.8 8.2L13.5 13.5L8.2 15.8L10.5 10.5L15.8 8.2Z" stroke={colors.textPrimary} strokeWidth={1.6} strokeLinejoin="round" />
    </Svg>
  );
}

export function MeetupsTabIcon({ active, size = 24 }: { active: boolean; size?: number }) {
  if (active) {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Circle cx={12} cy={12} r={11} fill={colors.brandTealBright} />
        <Circle cx={9.2} cy={9.2} r={2.4} fill={colors.textPrimary} />
        <Path d="M4.8 17C5.1 14.5 7 13.1 9.2 13.1C11.4 13.1 13.3 14.5 13.6 17" stroke={colors.textPrimary} strokeWidth={2} strokeLinecap="round" />
        <Circle cx={15.4} cy={9.6} r={2} fill={colors.textPrimary} />
        <Path d="M14.4 13.4C16.5 13.4 18.2 14.7 18.6 16.8" stroke={colors.textPrimary} strokeWidth={1.9} strokeLinecap="round" />
      </Svg>
    );
  }
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx={8.5} cy={8.5} r={3} stroke={colors.textPrimary} strokeWidth={1.9} />
      <Path d="M3.2 19.2C3.2 16 5.6 14 8.5 14C11.4 14 13.8 16 13.8 19.2" stroke={colors.textPrimary} strokeWidth={1.9} strokeLinecap="round" />
      <Circle cx={15.8} cy={8.8} r={2.6} stroke={colors.textPrimary} strokeWidth={1.9} />
      <Path d="M14.8 14.3C15.1 14.2 15.5 14.2 15.8 14.2C18.5 14.2 20.8 16 20.8 19" stroke={colors.textPrimary} strokeWidth={1.9} strokeLinecap="round" />
    </Svg>
  );
}

export function ClubsTabIcon({ active, size = 24 }: { active: boolean; size?: number }) {
  if (active) {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Circle cx={12} cy={12} r={11} fill={colors.brandTealBright} />
        <Circle cx={9.5} cy={8.9} r={2.5} fill={colors.textPrimary} />
        <Path d="M5 17C5.3 14.5 7.2 13 9.5 13C11.8 13 13.7 14.5 14 17" stroke={colors.textPrimary} strokeWidth={2} strokeLinecap="round" />
        <Circle cx={15.8} cy={10.2} r={1.9} fill={colors.textPrimary} />
        <Path d="M15.2 13.7C17 13.9 18.4 15.1 18.8 16.9" stroke={colors.textPrimary} strokeWidth={1.9} strokeLinecap="round" />
      </Svg>
    );
  }
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx={9.2} cy={8.2} r={3.2} stroke={colors.textPrimary} strokeWidth={1.9} />
      <Path d="M3.5 19.2C3.5 15.9 6.1 13.8 9.2 13.8C12.3 13.8 14.9 15.9 14.9 19.2" stroke={colors.textPrimary} strokeWidth={1.9} strokeLinecap="round" />
      <Circle cx={16.5} cy={10} r={2.4} stroke={colors.textPrimary} strokeWidth={1.9} />
      <Path d="M16 14.6C18.5 14.8 20.6 16.4 20.8 19" stroke={colors.textPrimary} strokeWidth={1.9} strokeLinecap="round" />
    </Svg>
  );
}

export function ProfileTabIcon({ active, size = 24 }: { active: boolean; size?: number }) {
  if (active) {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Circle cx={12} cy={12} r={11} fill={colors.brandTealBright} />
        <Circle cx={12} cy={9} r={2.9} fill={colors.textPrimary} />
        <Path d="M6.8 17.5C7.4 14.7 9.5 13.2 12 13.2C14.5 13.2 16.6 14.7 17.2 17.5" stroke={colors.textPrimary} strokeWidth={2.1} strokeLinecap="round" />
      </Svg>
    );
  }
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx={12} cy={8.2} r={3.6} stroke={colors.textPrimary} strokeWidth={1.9} />
      <Path d="M5.2 19.5C5.2 15.9 8.2 13.8 12 13.8C15.8 13.8 18.8 15.9 18.8 19.5" stroke={colors.textPrimary} strokeWidth={1.9} strokeLinecap="round" />
    </Svg>
  );
}

export function BrushAccent({
  color,
  width = 54,
}: {
  color: string;
  width?: number;
}) {
  return (
    <Svg width={width} height={6} viewBox="0 0 66 8" fill="none">
      <Path d="M2 6.2C18.5 2.4 43 1.8 63.5 3.6" stroke={color} strokeWidth={3.4} strokeLinecap="round" />
    </Svg>
  );
}
