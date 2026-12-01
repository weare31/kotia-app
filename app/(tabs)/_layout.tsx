import { Tabs } from "expo-router";
import React from "react";
import { KotiaTabBar } from "@/components/kotia-tab-bar";
import { colors } from "@/theme";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        animation: "none",
        sceneStyle: { backgroundColor: colors.surfaceCanvas },
      }}
      tabBar={(props) => <KotiaTabBar {...props} />}
    >
      <Tabs.Screen name="index" options={{ title: "Keşfet" }} />
      <Tabs.Screen name="meetups" options={{ title: "Buluşmalar" }} />
      <Tabs.Screen name="clubs" options={{ title: "Kulüpler" }} />
      <Tabs.Screen name="profile" options={{ title: "Profil" }} />
    </Tabs>
  );
}
