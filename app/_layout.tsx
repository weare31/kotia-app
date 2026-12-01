import {
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
  useFonts,
} from "@expo-google-fonts/plus-jakarta-sans";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import React, { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { KotiaStoreProvider } from "@/store/kotia-store";
import { colors } from "@/theme";

void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
    PlusJakartaSans_800ExtraBold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      void SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: colors.surfaceCanvas }}>
      <SafeAreaProvider>
        <KotiaStoreProvider>
          <StatusBar style="dark" />
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: colors.surfaceCanvas },
            }}
          >
            <Stack.Screen name="(tabs)" options={{ animation: "none" }} />
            <Stack.Screen
              name="create-meetup"
              options={{ presentation: "modal" }}
            />
            <Stack.Screen
              name="location-picker"
              options={{ presentation: "modal" }}
            />
            <Stack.Screen name="meetup/[id]" />
            <Stack.Screen name="place/[id]" />
            <Stack.Screen name="club/[id]" />
            <Stack.Screen name="user/[id]" />
            <Stack.Screen name="chat/[id]" />
            <Stack.Screen name="search" />
            <Stack.Screen name="rewards" />
            <Stack.Screen name="map" />
            <Stack.Screen name="available-friends" />
            <Stack.Screen name="settings" />
            <Stack.Screen name="calendar" />
          </Stack>
        </KotiaStoreProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
