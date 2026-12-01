import { useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { KotiaText } from "@/components/kotia-text";
import { LimeButton } from "@/components/lime-button";
import { MeetupListRow } from "@/components/meetup-list-row";
import { PressableScale } from "@/components/pressable-scale";
import { ScreenHeaderBar } from "@/components/screen-header-bar";
import { useKotiaStore } from "@/store/kotia-store";
import { colors, radius, shadows, spacing } from "@/theme";

interface CalendarDayCell {
  dateKey: string;
  dayNumber: number;
  dayLabel: string;
  monthTag: string;
}

const WEEKDAYS = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];

const CALENDAR_DAYS: CalendarDayCell[] = [
  { dateKey: "2026-11-30", dayNumber: 30, dayLabel: "BUGÜN", monthTag: "Kas" },
  { dateKey: "2026-12-01", dayNumber: 1, dayLabel: "YARIN", monthTag: "Ara" },
  { dateKey: "2026-12-02", dayNumber: 2, dayLabel: "ÇAR", monthTag: "Ara" },
  { dateKey: "2026-12-03", dayNumber: 3, dayLabel: "PER", monthTag: "Ara" },
  { dateKey: "2026-12-04", dayNumber: 4, dayLabel: "CUM", monthTag: "Ara" },
  { dateKey: "2026-12-05", dayNumber: 5, dayLabel: "CMT", monthTag: "Ara" },
  { dateKey: "2026-12-06", dayNumber: 6, dayLabel: "PAZ", monthTag: "Ara" },
  { dateKey: "2026-12-07", dayNumber: 7, dayLabel: "PZT", monthTag: "Ara" },
  { dateKey: "2026-12-08", dayNumber: 8, dayLabel: "SAL", monthTag: "Ara" },
  { dateKey: "2026-12-09", dayNumber: 9, dayLabel: "ÇAR", monthTag: "Ara" },
  { dateKey: "2026-12-10", dayNumber: 10, dayLabel: "PER", monthTag: "Ara" },
  { dateKey: "2026-12-11", dayNumber: 11, dayLabel: "CUM", monthTag: "Ara" },
  { dateKey: "2026-12-12", dayNumber: 12, dayLabel: "CMT", monthTag: "Ara" },
  { dateKey: "2026-12-13", dayNumber: 13, dayLabel: "PAZ", monthTag: "Ara" },
];

export default function CalendarScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { state, dispatch } = useKotiaStore();
  const [selectedDateKey, setSelectedDateKey] = useState<string>("2026-11-30");
  const [showAllDays, setShowAllDays] = useState(false);

  const eventsByDate = useMemo(() => {
    const map: Record<string, typeof state.meetups> = {};
    for (const m of state.meetups) {
      if (m.isPast) continue;
      if (!map[m.dateKey]) map[m.dateKey] = [];
      map[m.dateKey].push(m);
    }
    return map;
  }, [state.meetups]);

  const selectedDayObj = useMemo(
    () => CALENDAR_DAYS.find((d) => d.dateKey === selectedDateKey) ?? CALENDAR_DAYS[0],
    [selectedDateKey]
  );

  const visibleMeetups = useMemo(() => {
    if (showAllDays) return state.meetups.filter((m) => !m.isPast);
    return eventsByDate[selectedDateKey] ?? [];
  }, [showAllDays, state.meetups, eventsByDate, selectedDateKey]);

  const weeks = [CALENDAR_DAYS.slice(0, 7), CALENDAR_DAYS.slice(7, 14)];

  return (
    <View style={{ flex: 1, backgroundColor: colors.surfaceCanvas }}>
      <ScreenHeaderBar
        title="Buluşma Takvimi"
        subtitle="Kasım – Aralık 2026"
        rightElement={
          <PressableScale
            onPress={() => setShowAllDays((v) => !v)}
            haptic="selection"
            accessibilityRole="button"
            accessibilityLabel={showAllDays ? "Seçili günü göster" : "Tüm günleri göster"}
            style={{
              height: 30,
              paddingHorizontal: 10,
              borderRadius: radius.pill,
              backgroundColor: showAllDays ? colors.textPrimary : colors.surfacePill,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <KotiaText
              variant="badge"
              style={{ color: showAllDays ? colors.textOnDark : colors.textPrimary }}
            >
              {showAllDays ? "Tümü" : "Günlük"}
            </KotiaText>
          </PressableScale>
        }
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: spacing.gutter,
          paddingTop: 6,
          paddingBottom: 28,
          gap: 18,
        }}
      >
        {/* Interactive Calendar Grid Card */}
        <View
          style={{
            backgroundColor: colors.surfaceWhite,
            borderRadius: radius.cardLg,
            borderCurve: "continuous",
            borderWidth: 1,
            borderColor: colors.borderSubtle,
            padding: 14,
            gap: 10,
            boxShadow: shadows.rewardCard,
          }}
        >
          {/* Weekday Headers */}
          <View style={{ flexDirection: "row" }}>
            {WEEKDAYS.map((wd) => (
              <View key={wd} style={{ flex: 1, alignItems: "center" }}>
                <KotiaText variant="meta" style={{ fontSize: 11 }}>
                  {wd}
                </KotiaText>
              </View>
            ))}
          </View>

          {/* Day Rows */}
          {weeks.map((week, wIdx) => (
            <View key={`week-${wIdx}`} style={{ flexDirection: "row", gap: 4 }}>
              {week.map((day) => {
                const isSelected = !showAllDays && day.dateKey === selectedDateKey;
                const dayEvents = eventsByDate[day.dateKey] ?? [];
                return (
                  <PressableScale
                    key={day.dateKey}
                    onPress={() => {
                      setShowAllDays(false);
                      setSelectedDateKey(day.dateKey);
                    }}
                    haptic="selection"
                    accessibilityRole="button"
                    accessibilityState={{ selected: isSelected }}
                    accessibilityLabel={`${day.dayNumber} ${day.monthTag}, ${dayEvents.length} buluşma`}
                    style={{
                      flex: 1,
                      height: 50,
                      borderRadius: radius.md,
                      borderCurve: "continuous",
                      backgroundColor: isSelected
                        ? colors.brandIndigo
                        : colors.surfaceCanvas,
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 4,
                    }}
                  >
                    <KotiaText
                      variant="bodyBold"
                      style={{
                        fontVariant: ["tabular-nums"],
                        color: isSelected ? colors.textOnDark : colors.textPrimary,
                      }}
                    >
                      {day.dayNumber}
                    </KotiaText>

                    <View style={{ flexDirection: "row", gap: 3, height: 6 }}>
                      {dayEvents.slice(0, 3).map((ev) => (
                        <View
                          key={ev.id}
                          style={{
                            width: 5,
                            height: 5,
                            borderRadius: radius.pill,
                            backgroundColor: isSelected
                              ? colors.brandLime
                              : ev.badgeTone === "peach"
                                ? colors.avatarPeach
                                : ev.badgeTone === "lavender"
                                  ? colors.brandLavender
                                  : colors.brandTeal,
                          }}
                        />
                      ))}
                    </View>
                  </PressableScale>
                );
              })}
            </View>
          ))}
        </View>

        {/* Events for Selected Day */}
        <View style={{ gap: 10 }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <KotiaText variant="subSectionTitle">
              {showAllDays
                ? "Tüm yaklaşan planlar"
                : `${selectedDayObj.dayNumber} ${selectedDayObj.monthTag} · ${selectedDayObj.dayLabel}`}
            </KotiaText>
            <KotiaText variant="meta">{visibleMeetups.length} buluşma</KotiaText>
          </View>

          {visibleMeetups.length > 0 ? (
            <View style={{ gap: 9 }}>
              {visibleMeetups.map((meetup) => (
                <MeetupListRow
                  key={meetup.id}
                  meetup={meetup}
                  onPress={() => router.push(`/meetup/${meetup.id}`)}
                  onJoinPress={() =>
                    dispatch({ type: "TOGGLE_JOIN_MEETUP", meetupId: meetup.id })
                  }
                />
              ))}
            </View>
          ) : (
            <View
              style={{
                backgroundColor: colors.surfaceWhite,
                borderRadius: radius.card,
                borderCurve: "continuous",
                borderWidth: 1,
                borderColor: colors.borderSubtle,
                padding: 20,
                alignItems: "center",
                gap: 6,
              }}
            >
              <KotiaText variant="itemTitle">Bu gün için plan yok</KotiaText>
              <KotiaText variant="meta" style={{ textAlign: "center" }}>
                Aşağıdaki butondan bu güne yeni bir kahve veya yürüyüş planı ekleyebilirsin.
              </KotiaText>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Fixed Bottom Add Event CTA */}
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
          label="Bu Güne Plan Ekle"
          icon="plus"
          size="lg"
          fullWidth
          glow
          onPress={() =>
            router.push(
              `/create-meetup?dateKey=${selectedDayObj.dateKey}&dayLabel=${encodeURIComponent(
                selectedDayObj.dayLabel
              )}`
            )
          }
        />
      </View>
    </View>
  );
}
