import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import { KeyboardAvoidingView, ScrollView, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { FilterChips } from "@/components/filter-chips";
import {
  ClockIcon,
  GiftIcon,
  PinTealIcon,
  PlusIcon,
} from "@/components/icons/kotia-icons";
import { KotiaText } from "@/components/kotia-text";
import { KotiaToggle } from "@/components/kotia-toggle";
import { LimeButton } from "@/components/lime-button";
import { PressableScale } from "@/components/pressable-scale";
import { ScreenHeaderBar } from "@/components/screen-header-bar";
import { useKotiaStore } from "@/store/kotia-store";
import { colors, fonts, radius, shadows, spacing } from "@/theme";
import type { MeetupCategory } from "@/types/models";

const CATEGORIES: MeetupCategory[] = [
  "Kahve",
  "Doğa",
  "Sanat",
  "Müzik",
  "Bisiklet",
  "Fotoğraf",
  "Oyun",
];

const DAY_PRESETS = [
  { label: "BUGÜN", dateKey: "2026-11-30" },
  { label: "YARIN", dateKey: "2026-12-01" },
  { label: "CMT", dateKey: "2026-12-05" },
  { label: "PAZ", dateKey: "2026-12-06" },
];

export default function CreateMeetupScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{
    location?: string;
    dateKey?: string;
    dayLabel?: string;
  }>();
  const { dispatch } = useKotiaStore();

  const [category, setCategory] = useState<MeetupCategory>("Kahve");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dayLabel, setDayLabel] = useState(
    typeof params.dayLabel === "string" && params.dayLabel ? params.dayLabel : "BUGÜN"
  );
  const [dateKey, setDateKey] = useState(
    typeof params.dateKey === "string" && params.dateKey ? params.dateKey : "2026-11-30"
  );
  const [time, setTime] = useState("18.00");
  const [location, setLocation] = useState(
    typeof params.location === "string" && params.location
      ? params.location
      : "Germiyan Sokağı"
  );
  const [capacity, setCapacity] = useState(6);
  const [isPublic, setIsPublic] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handlePublish = () => {
    if (!title.trim()) {
      setErrorMsg("Lütfen buluşman için kısa bir başlık yaz.");
      return;
    }
    const generatedId = `meetup-custom-${Date.now()}`;
    dispatch({
      type: "CREATE_MEETUP",
      generatedId,
      payload: {
        title: title.trim(),
        description: description.trim(),
        category,
        dayLabel,
        dateKey,
        time: time.trim() || "18.00",
        location: location.trim() || "Germiyan Sokağı",
        capacity,
        isPublic,
      },
    });
    router.replace(`/meetup/${generatedId}`);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.surfaceCanvas }}>
      <ScreenHeaderBar
        title="Yeni Buluşma Oluştur"
        leftIcon="close"
        rightElement={
          <View
            style={{
              paddingHorizontal: 9,
              paddingVertical: 4,
              borderRadius: radius.pill,
              backgroundColor: colors.surfaceTintLime,
            }}
          >
            <KotiaText variant="badge">+30 puan</KotiaText>
          </View>
        }
      />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={process.env.EXPO_OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            paddingHorizontal: spacing.gutter,
            paddingTop: 6,
            paddingBottom: 24,
            gap: 16,
          }}
        >
          {/* Category Picker */}
          <View style={{ gap: 8 }}>
            <KotiaText variant="subSectionTitle">Kategori</KotiaText>
            <FilterChips
              items={CATEGORIES}
              selected={category}
              onSelect={(item) => setCategory(item as MeetupCategory)}
              wrap
            />
          </View>

          {/* Title Input */}
          <View style={{ gap: 6 }}>
            <KotiaText variant="subSectionTitle">Buluşma başlığı</KotiaText>
            <TextInput
              value={title}
              onChangeText={(text) => {
                setTitle(text);
                if (errorMsg) setErrorMsg(null);
              }}
              placeholder="Örn. Germiyan'da akşam kahvesi"
              placeholderTextColor={colors.textMuted}
              returnKeyType="next"
              style={{
                backgroundColor: colors.surfaceWhite,
                borderRadius: radius.md,
                borderCurve: "continuous",
                borderWidth: 1,
                borderColor: errorMsg ? colors.danger : colors.borderSubtle,
                paddingHorizontal: 14,
                paddingVertical: 13,
                fontFamily: fonts.semiBold,
                fontSize: 14,
                color: colors.textPrimary,
              }}
            />
            {errorMsg ? (
              <KotiaText variant="meta" style={{ color: colors.danger }}>
                {errorMsg}
              </KotiaText>
            ) : null}
          </View>

          {/* Description */}
          <View style={{ gap: 6 }}>
            <KotiaText variant="subSectionTitle">Açıklama</KotiaText>
            <TextInput
              value={description}
              onChangeText={setDescription}
              placeholder="Ne yapacaksınız, kimler katılabilir?"
              placeholderTextColor={colors.textMuted}
              multiline
              numberOfLines={3}
              textAlignVertical="top"
              style={{
                backgroundColor: colors.surfaceWhite,
                borderRadius: radius.md,
                borderCurve: "continuous",
                borderWidth: 1,
                borderColor: colors.borderSubtle,
                paddingHorizontal: 14,
                paddingVertical: 12,
                minHeight: 84,
                fontFamily: fonts.medium,
                fontSize: 13.5,
                color: colors.textPrimary,
              }}
            />
          </View>

          {/* Day & Time */}
          <View style={{ gap: 8 }}>
            <KotiaText variant="subSectionTitle">Gün ve saat</KotiaText>
            <View style={{ flexDirection: "row", gap: 7 }}>
              {DAY_PRESETS.map((preset) => {
                const active = dayLabel === preset.label;
                return (
                  <PressableScale
                    key={preset.label}
                    onPress={() => {
                      setDayLabel(preset.label);
                      setDateKey(preset.dateKey);
                    }}
                    haptic="selection"
                    accessibilityRole="button"
                    accessibilityState={{ selected: active }}
                    style={{
                      flex: 1,
                      height: 36,
                      borderRadius: radius.pill,
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor: active ? colors.textPrimary : colors.surfaceWhite,
                      borderWidth: active ? 0 : 1,
                      borderColor: colors.borderSubtle,
                    }}
                  >
                    <KotiaText variant={active ? "chipActive" : "chip"}>
                      {preset.label}
                    </KotiaText>
                  </PressableScale>
                );
              })}
            </View>

            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 10,
                backgroundColor: colors.surfaceWhite,
                borderRadius: radius.md,
                borderCurve: "continuous",
                borderWidth: 1,
                borderColor: colors.borderSubtle,
                paddingHorizontal: 14,
                height: 46,
              }}
            >
              <ClockIcon size={16} color={colors.brandTeal} />
              <TextInput
                value={time}
                onChangeText={setTime}
                placeholder="18.00"
                placeholderTextColor={colors.textMuted}
                style={{
                  flex: 1,
                  fontFamily: fonts.bold,
                  fontSize: 14,
                  color: colors.textPrimary,
                }}
              />
              <KotiaText variant="meta">{dateKey}</KotiaText>
            </View>
          </View>

          {/* Location */}
          <View style={{ gap: 6 }}>
            <KotiaText variant="subSectionTitle">Konum / Mekan</KotiaText>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 10,
                backgroundColor: colors.surfaceWhite,
                borderRadius: radius.md,
                borderCurve: "continuous",
                borderWidth: 1,
                borderColor: colors.borderSubtle,
                paddingHorizontal: 14,
                height: 46,
              }}
            >
              <PinTealIcon size={16} color={colors.brandTeal} />
              <TextInput
                value={location}
                onChangeText={setLocation}
                placeholder="Germiyan Sokağı, Konağım Kahve..."
                placeholderTextColor={colors.textMuted}
                style={{
                  flex: 1,
                  fontFamily: fonts.semiBold,
                  fontSize: 14,
                  color: colors.textPrimary,
                }}
              />
            </View>
          </View>

          {/* Capacity Stepper */}
          <View
            style={{
              backgroundColor: colors.surfaceWhite,
              borderRadius: radius.cardMd,
              borderCurve: "continuous",
              borderWidth: 1,
              borderColor: colors.borderSubtle,
              padding: 14,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <View style={{ gap: 2 }}>
              <KotiaText variant="itemTitle">Katılımcı kontenjanı</KotiaText>
              <KotiaText variant="meta">Samimi sohbet için ideal 4–8 kişi</KotiaText>
            </View>

            <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
              <PressableScale
                onPress={() => setCapacity((c) => Math.max(2, c - 1))}
                haptic="selection"
                accessibilityRole="button"
                accessibilityLabel="Kontenjanı azalt"
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: radius.pill,
                  backgroundColor: colors.surfacePill,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <KotiaText variant="screenHeader">−</KotiaText>
              </PressableScale>

              <KotiaText
                variant="screenHeader"
                style={{ minWidth: 26, textAlign: "center", fontVariant: ["tabular-nums"] }}
              >
                {capacity}
              </KotiaText>

              <PressableScale
                onPress={() => setCapacity((c) => Math.min(24, c + 1))}
                haptic="selection"
                accessibilityRole="button"
                accessibilityLabel="Kontenjanı artır"
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: radius.pill,
                  backgroundColor: colors.brandLime,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <PlusIcon size={15} color={colors.textPrimary} />
              </PressableScale>
            </View>
          </View>

          {/* Public Toggle */}
          <View
            style={{
              backgroundColor: colors.surfaceWhite,
              borderRadius: radius.cardMd,
              borderCurve: "continuous",
              borderWidth: 1,
              borderColor: colors.borderSubtle,
              padding: 14,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
            }}
          >
            <View style={{ flex: 1, gap: 2 }}>
              <KotiaText variant="itemTitle">Herkese açık buluşma</KotiaText>
              <KotiaText variant="meta">
                Kütahya keşfet akışında herkes görebilir ve katılabilir
              </KotiaText>
            </View>
            <KotiaToggle
              value={isPublic}
              onValueChange={() => setIsPublic((v) => !v)}
              accessibilityLabel="Herkese açık buluşma"
            />
          </View>

          {/* +30 Points Info Strip */}
          <View
            style={{
              backgroundColor: colors.surfaceTintTeal,
              borderRadius: radius.cardSm,
              borderCurve: "continuous",
              padding: 12,
              flexDirection: "row",
              alignItems: "center",
              gap: 10,
            }}
          >
            <View
              style={{
                width: 34,
                height: 34,
                borderRadius: radius.pill,
                backgroundColor: colors.surfaceWhite,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <GiftIcon size={17} color={colors.textTealDark} />
            </View>
            <View style={{ flex: 1, gap: 1 }}>
              <KotiaText variant="bodyBold" style={{ color: colors.textTealDark }}>
                +30 ödül puanı anında hesabına eklenir
              </KotiaText>
              <KotiaText variant="meta" style={{ color: colors.textTealDark }}>
                Puanlarını Kütahya mekan ayrıcalıklarında kullanabilirsin.
              </KotiaText>
            </View>
          </View>
        </ScrollView>

        {/* Fixed Bottom Publish CTA */}
        <View
          style={{
            backgroundColor: colors.surfaceWhite,
            borderTopWidth: 1,
            borderTopColor: colors.borderSubtle,
            paddingHorizontal: spacing.gutter,
            paddingTop: 12,
            paddingBottom: Math.max(insets.bottom, 14),
            boxShadow: shadows.bottomBar,
          }}
        >
          <LimeButton
            label="Buluşmayı Yayınla"
            icon="arrow"
            size="lg"
            fullWidth
            glow
            onPress={handlePublish}
          />
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}
