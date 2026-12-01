import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useMemo, useRef, useState } from "react";
import { KeyboardAvoidingView, ScrollView, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  ChevronRightIcon,
  PinTealIcon,
  SendIcon,
} from "@/components/icons/kotia-icons";
import { KotiaText } from "@/components/kotia-text";
import { PressableScale } from "@/components/pressable-scale";
import { ScreenHeaderBar } from "@/components/screen-header-bar";
import { IMAGE_ASSETS } from "@/data/assets";
import { useKotiaStore } from "@/store/kotia-store";
import { colors, fonts, radius, shadows, spacing } from "@/theme";

const QUICK_REPLIES = [
  "5 dk'ya oradayım!",
  "Kahveler benden ☕",
  "Konumu paylaşır mısın?",
];

export default function ChatScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const threadId = typeof id === "string" && id ? id : "meetup-kahve";
  const { state, dispatch } = useKotiaStore();
  const [draft, setDraft] = useState("");
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView> | null>(null);

  const threadMeta = useMemo(() => {
    const meetup = state.meetups.find((m) => m.id === threadId);
    if (meetup) {
      return {
        title: meetup.title,
        subtitle: `${meetup.attendeeIds.length} katılımcı · ${meetup.dayLabel} ${meetup.time}`,
        pinLabel: `${meetup.venue} · ${meetup.location}`,
        detailRoute: `/meetup/${meetup.id}`,
      };
    }
    const club = state.clubs.find((c) => c.id === threadId);
    if (club) {
      return {
        title: club.shortName,
        subtitle: `${club.memberCount} kulüp üyesi`,
        pinLabel: `${club.cadence} · Kütahya`,
        detailRoute: `/club/${club.id}`,
      };
    }
    const friend = state.friends.find((f) => f.id === threadId);
    if (friend) {
      return {
        title: friend.name,
        subtitle: friend.availabilityLabel,
        pinLabel: `${friend.district} · ${friend.availabilityNote}`,
        detailRoute: `/user/${friend.id}`,
      };
    }
    return {
      title: "Kotia Sohbet",
      subtitle: "Kütahya topluluğu",
      pinLabel: "Germiyan Sokağı, Merkez",
      detailRoute: "/meetups",
    };
  }, [state.meetups, state.clubs, state.friends, threadId]);

  const threadMessages = useMemo(
    () => state.messages.filter((m) => m.threadId === threadId),
    [state.messages, threadId]
  );

  const handleSend = (overrideText?: string) => {
    const content = (overrideText ?? draft).trim();
    if (!content) return;
    dispatch({
      type: "SEND_MESSAGE",
      threadId,
      text: content,
    });
    if (!overrideText) setDraft("");
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 80);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.surfaceCanvas }}>
      <ScreenHeaderBar
        title={threadMeta.title}
        subtitle={threadMeta.subtitle}
        rightElement={
          <PressableScale
            onPress={() => router.push(threadMeta.detailRoute as never)}
            accessibilityRole="button"
            accessibilityLabel="Detay sayfasını aç"
            style={{
              height: 32,
              paddingHorizontal: 11,
              borderRadius: radius.pill,
              backgroundColor: colors.surfacePill,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <KotiaText variant="badge">Detay</KotiaText>
          </PressableScale>
        }
      />

      {/* Pinned Location Strip */}
      <PressableScale
        onPress={() => router.push("/map")}
        accessibilityRole="button"
        accessibilityLabel={`Sabitlenen konum: ${threadMeta.pinLabel}`}
        style={{
          marginHorizontal: spacing.gutter,
          marginBottom: 8,
          backgroundColor: colors.surfaceWhite,
          borderRadius: radius.md,
          borderCurve: "continuous",
          borderWidth: 1,
          borderColor: colors.borderSubtle,
          paddingVertical: 9,
          paddingHorizontal: 12,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 8,
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", gap: 7, flex: 1 }}>
          <PinTealIcon size={14} color={colors.brandTeal} />
          <KotiaText variant="meta" numberOfLines={1} style={{ flex: 1 }}>
            {threadMeta.pinLabel}
          </KotiaText>
        </View>
        <ChevronRightIcon size={13} color={colors.textSecondary} />
      </PressableScale>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={process.env.EXPO_OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          ref={scrollRef}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            paddingHorizontal: spacing.gutter,
            paddingTop: 8,
            paddingBottom: 16,
            gap: 12,
            flexGrow: 1,
          }}
        >
          {threadMessages.length === 0 ? (
            <View
              style={{
                backgroundColor: colors.surfaceWhite,
                borderRadius: radius.card,
                borderCurve: "continuous",
                borderWidth: 1,
                borderColor: colors.borderSubtle,
                padding: 18,
                alignItems: "center",
                gap: 6,
                marginTop: 20,
              }}
            >
              <KotiaText variant="subSectionTitle">Sohbeti başlat</KotiaText>
              <KotiaText variant="meta" style={{ textAlign: "center" }}>
                Aşağıdaki hızlı yanıtlardan birine dokunarak veya kendi mesajını yazarak
                selam verebilirsin.
              </KotiaText>
            </View>
          ) : (
            threadMessages.map((msg) => (
              <View
                key={msg.id}
                style={{
                  flexDirection: "row",
                  justifyContent: msg.isMine ? "flex-end" : "flex-start",
                  alignItems: "flex-end",
                  gap: 8,
                }}
              >
                {!msg.isMine && msg.senderAvatar ? (
                  <View
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: radius.pill,
                      overflow: "hidden",
                      backgroundColor: colors.surfacePill,
                    }}
                  >
                    <Image
                      source={IMAGE_ASSETS[msg.senderAvatar]}
                      style={{ width: 30, height: 30 }}
                      contentFit="cover"
                    />
                  </View>
                ) : null}

                <View
                  style={{
                    maxWidth: "78%",
                    backgroundColor: msg.isMine
                      ? colors.brandIndigo
                      : colors.surfaceWhite,
                    borderRadius: radius.cardMd,
                    borderCurve: "continuous",
                    borderBottomRightRadius: msg.isMine ? 6 : radius.cardMd,
                    borderBottomLeftRadius: msg.isMine ? radius.cardMd : 6,
                    borderWidth: msg.isMine ? 0 : 1,
                    borderColor: colors.borderSubtle,
                    paddingHorizontal: 13,
                    paddingVertical: 10,
                    gap: 4,
                    boxShadow: shadows.rewardCard,
                  }}
                >
                  {!msg.isMine ? (
                    <KotiaText
                      variant="badge"
                      style={{ fontSize: 10.5, color: colors.textTealDark }}
                    >
                      {msg.senderName}
                    </KotiaText>
                  ) : null}
                  <KotiaText
                    variant="body"
                    style={{
                      color: msg.isMine ? colors.textOnDark : colors.textPrimary,
                    }}
                  >
                    {msg.text}
                  </KotiaText>
                  <KotiaText
                    variant="meta"
                    style={{
                      fontSize: 10,
                      alignSelf: "flex-end",
                      fontVariant: ["tabular-nums"],
                      color: msg.isMine ? colors.textOnDarkMuted : colors.textMuted,
                    }}
                  >
                    {msg.time}
                  </KotiaText>
                </View>
              </View>
            ))
          )}
        </ScrollView>

        {/* Quick Reply Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          style={{ flexGrow: 0 }}
          contentContainerStyle={{
            paddingHorizontal: spacing.gutter,
            paddingBottom: 8,
            gap: 7,
          }}
        >
          {QUICK_REPLIES.map((reply) => (
            <PressableScale
              key={reply}
              onPress={() => handleSend(reply)}
              haptic="selection"
              accessibilityRole="button"
              accessibilityLabel={`Hızlı yanıt gönder: ${reply}`}
              style={{
                paddingHorizontal: 12,
                paddingVertical: 7,
                borderRadius: radius.pill,
                backgroundColor: colors.surfaceWhite,
                borderWidth: 1,
                borderColor: colors.borderSubtle,
              }}
            >
              <KotiaText variant="chip">{reply}</KotiaText>
            </PressableScale>
          ))}
        </ScrollView>

        {/* Bottom Message Composer */}
        <View
          style={{
            backgroundColor: colors.surfaceWhite,
            borderTopWidth: 1,
            borderTopColor: colors.borderSubtle,
            paddingHorizontal: spacing.gutter,
            paddingTop: 10,
            paddingBottom: Math.max(insets.bottom, 12),
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
          }}
        >
          <TextInput
            value={draft}
            onChangeText={setDraft}
            onSubmitEditing={() => handleSend()}
            placeholder="Mesajını yaz..."
            placeholderTextColor={colors.textMuted}
            returnKeyType="send"
            style={{
              flex: 1,
              minHeight: 42,
              backgroundColor: colors.surfacePill,
              borderRadius: radius.pill,
              paddingHorizontal: 16,
              paddingVertical: 10,
              fontFamily: fonts.medium,
              fontSize: 13.5,
              color: colors.textPrimary,
            }}
          />

          <PressableScale
            onPress={() => handleSend()}
            accessibilityRole="button"
            accessibilityLabel="Mesaj gönder"
            style={{
              width: 42,
              height: 42,
              borderRadius: radius.pill,
              backgroundColor: colors.brandLime,
              alignItems: "center",
              justifyContent: "center",
              boxShadow: shadows.fabGlow,
            }}
          >
            <SendIcon size={18} color={colors.textPrimary} />
          </PressableScale>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}
