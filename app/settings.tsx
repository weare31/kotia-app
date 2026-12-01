import { useRouter } from "expo-router";
import React, { useState } from "react";
import { ScrollView, View } from "react-native";
import {
  BellIcon,
  ChevronRightIcon,
  GiftIcon,
  HelpIcon,
  LogoutIcon,
  PinTealIcon,
  ProfileTabIcon,
  ShieldIcon,
} from "@/components/icons/kotia-icons";
import { KotiaText } from "@/components/kotia-text";
import { KotiaToggle } from "@/components/kotia-toggle";
import { PressableScale } from "@/components/pressable-scale";
import { ScreenHeaderBar } from "@/components/screen-header-bar";
import { useKotiaStore } from "@/store/kotia-store";
import { colors, radius, shadows, spacing } from "@/theme";

export default function SettingsScreen() {
  const router = useRouter();
  const { state, dispatch } = useKotiaStore();
  const [expandedInfo, setExpandedInfo] = useState<"privacy" | "help" | "logout" | null>(
    null
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.surfaceCanvas }}>
      <ScreenHeaderBar title="Ayarlar" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: spacing.gutter,
          paddingTop: 6,
          paddingBottom: 34,
          gap: 18,
        }}
      >
        {/* Account Group */}
        <View style={{ gap: 8 }}>
          <KotiaText variant="subSectionTitle">Hesap</KotiaText>
          <View
            style={{
              backgroundColor: colors.surfaceWhite,
              borderRadius: radius.card,
              borderCurve: "continuous",
              borderWidth: 1,
              borderColor: colors.borderSubtle,
              overflow: "hidden",
              boxShadow: shadows.rewardCard,
            }}
          >
            <PressableScale
              onPress={() => router.push("/profile")}
              scaleTo={0.99}
              style={{
                padding: 14,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <View style={{ flexDirection: "row", alignItems: "center", gap: 11 }}>
                <ProfileTabIcon active={false} size={19} />
                <View>
                  <KotiaText variant="itemTitle">{state.currentUser.name}</KotiaText>
                  <KotiaText variant="meta">{state.currentUser.handle} · Profili aç</KotiaText>
                </View>
              </View>
              <ChevronRightIcon size={15} color={colors.textSecondary} />
            </PressableScale>

            <View style={{ height: 1, backgroundColor: colors.dividerHairline, marginLeft: 44 }} />

            <PressableScale
              onPress={() => router.push("/location-picker")}
              scaleTo={0.99}
              style={{
                padding: 14,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <View style={{ flexDirection: "row", alignItems: "center", gap: 11 }}>
                <PinTealIcon size={19} color={colors.brandTeal} />
                <View>
                  <KotiaText variant="itemTitle">Şehir ve semt</KotiaText>
                  <KotiaText variant="meta">
                    {state.selectedCity} · {state.selectedDistrict}
                  </KotiaText>
                </View>
              </View>
              <ChevronRightIcon size={15} color={colors.textSecondary} />
            </PressableScale>

            <View style={{ height: 1, backgroundColor: colors.dividerHairline, marginLeft: 44 }} />

            <PressableScale
              onPress={() => router.push("/rewards")}
              scaleTo={0.99}
              style={{
                padding: 14,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <View style={{ flexDirection: "row", alignItems: "center", gap: 11 }}>
                <GiftIcon size={19} color={colors.textLavenderDark} />
                <View>
                  <KotiaText variant="itemTitle">Ödül puanları</KotiaText>
                  <KotiaText variant="meta">{state.rewardPoints} puan aktif</KotiaText>
                </View>
              </View>
              <ChevronRightIcon size={15} color={colors.textSecondary} />
            </PressableScale>
          </View>
        </View>

        {/* Notifications Group */}
        <View style={{ gap: 8 }}>
          <KotiaText variant="subSectionTitle">Bildirimler</KotiaText>
          <View
            style={{
              backgroundColor: colors.surfaceWhite,
              borderRadius: radius.card,
              borderCurve: "continuous",
              borderWidth: 1,
              borderColor: colors.borderSubtle,
              paddingVertical: 4,
              boxShadow: shadows.rewardCard,
            }}
          >
            <View
              style={{
                padding: 14,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <View style={{ flexDirection: "row", alignItems: "center", gap: 11, flex: 1 }}>
                <BellIcon size={18} color={colors.textPrimary} />
                <View style={{ flex: 1 }}>
                  <KotiaText variant="itemTitle">Müsait arkadaş uyarıları</KotiaText>
                  <KotiaText variant="meta">Yakınında biri müsait olunca haber ver</KotiaText>
                </View>
              </View>
              <KotiaToggle
                value={state.notifications.availabilityAlerts}
                onValueChange={() =>
                  dispatch({ type: "TOGGLE_NOTIFICATION", key: "availabilityAlerts" })
                }
                accessibilityLabel="Müsait arkadaş uyarıları"
              />
            </View>

            <View style={{ height: 1, backgroundColor: colors.dividerHairline, marginLeft: 44 }} />

            <View
              style={{
                padding: 14,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <View style={{ flexDirection: "row", alignItems: "center", gap: 11, flex: 1 }}>
                <BellIcon size={18} color={colors.textPrimary} />
                <View style={{ flex: 1 }}>
                  <KotiaText variant="itemTitle">Buluşma hatırlatmaları</KotiaText>
                  <KotiaText variant="meta">Başlangıçtan 30 dakika önce hatırlat</KotiaText>
                </View>
              </View>
              <KotiaToggle
                value={state.notifications.meetupReminders}
                onValueChange={() =>
                  dispatch({ type: "TOGGLE_NOTIFICATION", key: "meetupReminders" })
                }
                accessibilityLabel="Buluşma hatırlatmaları"
              />
            </View>

            <View style={{ height: 1, backgroundColor: colors.dividerHairline, marginLeft: 44 }} />

            <View
              style={{
                padding: 14,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <View style={{ flexDirection: "row", alignItems: "center", gap: 11, flex: 1 }}>
                <BellIcon size={18} color={colors.textPrimary} />
                <View style={{ flex: 1 }}>
                  <KotiaText variant="itemTitle">Kulüp duyuruları</KotiaText>
                  <KotiaText variant="meta">Yeni atölye ve hafta sonu rotaları</KotiaText>
                </View>
              </View>
              <KotiaToggle
                value={state.notifications.clubAnnouncements}
                onValueChange={() =>
                  dispatch({ type: "TOGGLE_NOTIFICATION", key: "clubAnnouncements" })
                }
                accessibilityLabel="Kulüp duyuruları"
              />
            </View>
          </View>
        </View>

        {/* Privacy, Help & Logout */}
        <View style={{ gap: 8 }}>
          <KotiaText variant="subSectionTitle">Gizlilik ve Destek</KotiaText>
          <View
            style={{
              backgroundColor: colors.surfaceWhite,
              borderRadius: radius.card,
              borderCurve: "continuous",
              borderWidth: 1,
              borderColor: colors.borderSubtle,
              overflow: "hidden",
              boxShadow: shadows.rewardCard,
            }}
          >
            <PressableScale
              onPress={() =>
                setExpandedInfo((cur) => (cur === "privacy" ? null : "privacy"))
              }
              scaleTo={0.99}
              style={{
                padding: 14,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <View style={{ flexDirection: "row", alignItems: "center", gap: 11 }}>
                <ShieldIcon size={18} color={colors.textPrimary} />
                <KotiaText variant="itemTitle">Gizlilik ve güvenlik</KotiaText>
              </View>
              <ChevronRightIcon size={15} color={colors.textSecondary} />
            </PressableScale>
            {expandedInfo === "privacy" ? (
              <View
                style={{
                  backgroundColor: colors.surfaceCanvas,
                  paddingHorizontal: 14,
                  paddingVertical: 10,
                }}
              >
                <KotiaText variant="meta">
                  Konumun yalnızca sen "Ben de müsaitim" açtığında semt düzeyinde görünür;
                  tam adresin asla paylaşılmaz.
                </KotiaText>
              </View>
            ) : null}

            <View style={{ height: 1, backgroundColor: colors.dividerHairline, marginLeft: 44 }} />

            <PressableScale
              onPress={() => setExpandedInfo((cur) => (cur === "help" ? null : "help"))}
              scaleTo={0.99}
              style={{
                padding: 14,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <View style={{ flexDirection: "row", alignItems: "center", gap: 11 }}>
                <HelpIcon size={18} color={colors.textPrimary} />
                <KotiaText variant="itemTitle">Yardım ve destek</KotiaText>
              </View>
              <ChevronRightIcon size={15} color={colors.textSecondary} />
            </PressableScale>
            {expandedInfo === "help" ? (
              <View
                style={{
                  backgroundColor: colors.surfaceCanvas,
                  paddingHorizontal: 14,
                  paddingVertical: 10,
                }}
              >
                <KotiaText variant="meta">
                  Soruların veya Kütahya mekan önerilerin için destek@kotia.app adresinden
                  bize ulaşabilirsin.
                </KotiaText>
              </View>
            ) : null}

            <View style={{ height: 1, backgroundColor: colors.dividerHairline, marginLeft: 44 }} />

            <PressableScale
              onPress={() =>
                setExpandedInfo((cur) => (cur === "logout" ? null : "logout"))
              }
              scaleTo={0.99}
              style={{
                padding: 14,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <View style={{ flexDirection: "row", alignItems: "center", gap: 11 }}>
                <LogoutIcon size={18} color={colors.danger} />
                <KotiaText variant="itemTitle" style={{ color: colors.danger }}>
                  Çıkış yap
                </KotiaText>
              </View>
              <ChevronRightIcon size={15} color={colors.danger} />
            </PressableScale>
            {expandedInfo === "logout" ? (
              <View
                style={{
                  backgroundColor: colors.surfaceTintPeach,
                  paddingHorizontal: 14,
                  paddingVertical: 10,
                }}
              >
                <KotiaText variant="meta" style={{ color: colors.textPeachDark }}>
                  Şu an Kotia Kütahya önizleme oturumundasın; hesap bağlantısı Faz 2 ile
                  aktif olacak.
                </KotiaText>
              </View>
            ) : null}
          </View>
        </View>

        <KotiaText variant="meta" style={{ textAlign: "center", marginTop: 4 }}>
          Kotia v1.0 · Kütahya'da sevgiyle yapıldı
        </KotiaText>
      </ScrollView>
    </View>
  );
}
