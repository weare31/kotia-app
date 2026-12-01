import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React from "react";

interface TabRoute {
  key: string;
  name: string;
}

interface KotiaTabBarProps {
  state: {
    index: number;
    routes: TabRoute[];
  };
  descriptors: Record<string, { options?: { title?: string } }>;
  navigation?: {
    emit: (event: {
      type: "tabPress";
      target: string;
      canPreventDefault: boolean;
    }) => { defaultPrevented: boolean };
    navigate: (name: string) => void;
  };
}
import { Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, radius, shadows } from "@/theme";
import {
  ClubsTabIcon,
  CompassTabIcon,
  MeetupsTabIcon,
  PlusIcon,
  ProfileTabIcon,
} from "./icons/kotia-icons";
import { KotiaText } from "./kotia-text";
import { PressableScale } from "./pressable-scale";

const TAB_CONFIG: Record<
  string,
  {
    label: string;
    renderIcon: (active: boolean) => React.ReactNode;
  }
> = {
  index: {
    label: "Keşfet",
    renderIcon: (active) => <CompassTabIcon active={active} size={23} />,
  },
  meetups: {
    label: "Buluşmalar",
    renderIcon: (active) => <MeetupsTabIcon active={active} size={23} />,
  },
  clubs: {
    label: "Kulüpler",
    renderIcon: (active) => <ClubsTabIcon active={active} size={23} />,
  },
  profile: {
    label: "Profil",
    renderIcon: (active) => <ProfileTabIcon active={active} size={23} />,
  },
};

export function KotiaTabBar({ state, descriptors, navigation }: KotiaTabBarProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const bottomInset = Math.max(insets.bottom, 10);

  const leftRoutes = state.routes.slice(0, 2);
  const rightRoutes = state.routes.slice(2, 4);

  const renderTabItem = (route: TabRoute, index: number) => {
    const isFocused = state.index === index;
    const config = TAB_CONFIG[route.name] ?? {
      label: descriptors[route.key]?.options?.title ?? route.name,
      renderIcon: (active: boolean) => <CompassTabIcon active={active} size={23} />,
    };

    const onPress = () => {
      if (process.env.EXPO_OS === "ios") {
        void Haptics.selectionAsync();
      }
      if (navigation) {
        const event = navigation.emit({
          type: "tabPress",
          target: route.key,
          canPreventDefault: true,
        });
        if (!isFocused && !event.defaultPrevented) {
          navigation.navigate(route.name);
        }
      } else if (!isFocused) {
        const targetPath = route.name === "index" ? "/" : `/${route.name}`;
        router.replace(targetPath as never);
      }
    };

    return (
      <Pressable
        key={route.key}
        onPress={onPress}
        accessibilityRole="tab"
        accessibilityState={{ selected: isFocused }}
        accessibilityLabel={config.label}
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          paddingTop: 9,
          gap: 3,
        }}
      >
        {config.renderIcon(isFocused)}
        <KotiaText variant={isFocused ? "navActive" : "navInactive"}>
          {config.label}
        </KotiaText>
      </Pressable>
    );
  };

  return (
    <View
      style={{
        backgroundColor: colors.surfaceWhite,
        borderTopWidth: 1,
        borderTopColor: colors.borderSubtle,
        paddingBottom: bottomInset,
        paddingHorizontal: 6,
        boxShadow: shadows.bottomBar,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "flex-start",
          justifyContent: "space-between",
          minHeight: 54,
        }}
      >
        {leftRoutes.map((route, idx) => renderTabItem(route, idx))}

        {/* Center Floating Glowing Lime + FAB */}
        <View
          style={{
            width: 66,
            alignItems: "center",
            justifyContent: "flex-start",
          }}
        >
          <PressableScale
            onPress={() => router.push("/create-meetup")}
            haptic="light"
            scaleTo={0.93}
            accessibilityRole="button"
            accessibilityLabel="Yeni buluşma oluştur"
            style={{
              width: 52,
              height: 52,
              marginTop: -14,
              borderRadius: radius.pill,
              backgroundColor: colors.brandLime,
              alignItems: "center",
              justifyContent: "center",
              borderWidth: 3,
              borderColor: colors.surfaceWhite,
              boxShadow: shadows.fabGlow,
            }}
          >
            <PlusIcon size={22} color={colors.textPrimary} />
          </PressableScale>
        </View>

        {rightRoutes.map((route, idx) => renderTabItem(route, idx + 2))}
      </View>
    </View>
  );
}
