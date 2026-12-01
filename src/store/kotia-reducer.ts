import { MILESTONE_TIERS } from "../data/kutahya-seed";
import type {
  AccentTone,
  KotiaState,
  Meetup,
  MeetupCategory,
  NotificationSettings,
} from "../types/models";

export interface CreateMeetupPayload {
  title: string;
  description: string;
  category: MeetupCategory;
  dayLabel: string;
  dateKey: string;
  time: string;
  location: string;
  capacity: number;
  isPublic: boolean;
}

export type KotiaAction =
  | { type: "TOGGLE_JOIN_MEETUP"; meetupId: string }
  | { type: "CREATE_MEETUP"; payload: CreateMeetupPayload; generatedId?: string }
  | { type: "TOGGLE_JOIN_CLUB"; clubId: string }
  | { type: "TOGGLE_SAVE_PLACE"; placeId: string }
  | { type: "REDEEM_PERK"; perkId: string }
  | { type: "SEND_MESSAGE"; threadId: string; text: string; time?: string }
  | { type: "SET_LOCATION"; city: string; district: string }
  | { type: "TOGGLE_MY_AVAILABILITY" }
  | { type: "INVITE_FRIEND"; friendId: string }
  | { type: "TOGGLE_NOTIFICATION"; key: keyof NotificationSettings }
  | { type: "ADD_RECENT_SEARCH"; term: string }
  | { type: "CLEAR_RECENT_SEARCHES" };

const CATEGORY_BADGE_TONE: Record<MeetupCategory, AccentTone> = {
  Kahve: "teal",
  Doğa: "teal",
  Sanat: "peach",
  Müzik: "lavender",
  Bisiklet: "sky",
  Fotoğraf: "lavender",
  Oyun: "lavender",
};

const CATEGORY_DEFAULT_PHOTO: Record<MeetupCategory, Meetup["photo"]> = {
  Kahve: "hero-coffee-meetup",
  Doğa: "card-aizanoi",
  Sanat: "card-cini-workshop",
  Müzik: "place-konagim-cafe",
  Bisiklet: "club-frig-bike",
  Fotoğraf: "club-analog-photo",
  Oyun: "place-konagim-cafe",
};

export function computeRewardProgress(points: number): {
  activeTierIndex: number;
  fillFraction: number;
  levelNumber: number;
} {
  const count = MILESTONE_TIERS.length;
  let activeTierIndex = 0;
  for (let i = 0; i < count; i++) {
    if (points >= MILESTONE_TIERS[i]) {
      activeTierIndex = i;
    }
  }

  // Matches the 7 equal-column track layout from Figma (each column center at (i + 0.5) / 7)
  const colCenter = (idx: number) => (idx + 0.5) / count;
  let fillFraction = colCenter(activeTierIndex);

  if (activeTierIndex < count - 1) {
    const curr = MILESTONE_TIERS[activeTierIndex];
    const next = MILESTONE_TIERS[activeTierIndex + 1];
    if (points > curr) {
      const ratio = Math.min(1, (points - curr) / (next - curr));
      fillFraction = colCenter(activeTierIndex) + ratio * (colCenter(activeTierIndex + 1) - colCenter(activeTierIndex));
    }
  } else {
    fillFraction = 1;
  }

  return {
    activeTierIndex,
    fillFraction: Math.max(0.08, Math.min(1, fillFraction)),
    levelNumber: activeTierIndex + 1,
  };
}

export function kotiaReducer(state: KotiaState, action: KotiaAction): KotiaState {
  switch (action.type) {
    case "TOGGLE_JOIN_MEETUP": {
      const target = state.meetups.find((m) => m.id === action.meetupId);
      if (!target) return state;

      const joining = !target.isJoined;
      const userId = state.currentUser.id;
      const nextMeetups = state.meetups.map((m) => {
        if (m.id !== action.meetupId) return m;
        const alreadyIn = m.attendeeIds.includes(userId);
        const attendeeIds = joining
          ? alreadyIn
            ? m.attendeeIds
            : [...m.attendeeIds, userId]
          : m.attendeeIds.filter((id) => id !== userId);
        return { ...m, isJoined: joining, attendeeIds };
      });

      const deltaPts = joining ? target.rewardPoints : 0;
      return {
        ...state,
        meetups: nextMeetups,
        rewardPoints: state.rewardPoints + deltaPts,
        currentUser: {
          ...state.currentUser,
          meetupCount: Math.max(0, state.currentUser.meetupCount + (joining ? 1 : -1)),
        },
      };
    }

    case "CREATE_MEETUP": {
      const { payload } = action;
      const trimmedTitle = payload.title.trim();
      if (!trimmedTitle) return state;

      const id = action.generatedId ?? `meetup-custom-${Date.now()}`;
      const newMeetup: Meetup = {
        id,
        title: trimmedTitle,
        description:
          payload.description.trim() ||
          `${payload.location} çevresinde keyifli bir ${payload.category.toLowerCase()} buluşması!`,
        dayLabel: payload.dayLabel || "BUGÜN",
        dateKey: payload.dateKey || "2026-11-30",
        time: payload.time || "17.30",
        location: payload.location.trim() || "Germiyan Sokağı",
        venue: payload.location.trim() || "Germiyan Sokağı",
        distance: "350 m",
        category: payload.category,
        badgeTone: CATEGORY_BADGE_TONE[payload.category],
        hostId: state.currentUser.id,
        attendeeIds: [state.currentUser.id],
        capacity: Math.max(2, payload.capacity),
        isPublic: payload.isPublic,
        rewardPoints: 30,
        photo: CATEGORY_DEFAULT_PHOTO[payload.category],
        isJoined: true,
        coordinates: { latitude: 39.4209, longitude: 29.9802 },
        mapPos: { x: 50, y: 37 },
      };

      return {
        ...state,
        meetups: [state.meetups[0], newMeetup, ...state.meetups.slice(1)],
        rewardPoints: state.rewardPoints + 30,
        currentUser: {
          ...state.currentUser,
          meetupCount: state.currentUser.meetupCount + 1,
        },
      };
    }

    case "TOGGLE_JOIN_CLUB": {
      const target = state.clubs.find((c) => c.id === action.clubId);
      if (!target) return state;
      const joining = !target.isJoined;
      return {
        ...state,
        clubs: state.clubs.map((c) =>
          c.id === action.clubId
            ? { ...c, isJoined: joining, memberCount: Math.max(1, c.memberCount + (joining ? 1 : -1)) }
            : c
        ),
        rewardPoints: state.rewardPoints + (joining ? 20 : 0),
        currentUser: {
          ...state.currentUser,
          clubCount: Math.max(0, state.currentUser.clubCount + (joining ? 1 : -1)),
        },
      };
    }

    case "TOGGLE_SAVE_PLACE": {
      return {
        ...state,
        places: state.places.map((p) => (p.id === action.placeId ? { ...p, isSaved: !p.isSaved } : p)),
      };
    }

    case "REDEEM_PERK": {
      const target = state.perks.find((p) => p.id === action.perkId);
      if (!target || target.redeemedCode || state.rewardPoints < target.cost) return state;
      const suffix = target.id.slice(-4).toUpperCase();
      return {
        ...state,
        rewardPoints: state.rewardPoints - target.cost,
        perks: state.perks.map((p) =>
          p.id === action.perkId ? { ...p, redeemedCode: `KOTIA-${suffix}-20` } : p
        ),
      };
    }

    case "SEND_MESSAGE": {
      const text = action.text.trim();
      if (!text) return state;
      const now = new Date();
      const time =
        action.time ??
        `${String(now.getHours()).padStart(2, "0")}.${String(now.getMinutes()).padStart(2, "0")} ✓✓`;
      return {
        ...state,
        messages: [
          ...state.messages,
          {
            id: `msg-${Date.now()}-${state.messages.length}`,
            threadId: action.threadId,
            senderId: state.currentUser.id,
            senderName: state.currentUser.name,
            text,
            time,
            isMine: true,
          },
        ],
      };
    }

    case "SET_LOCATION": {
      return {
        ...state,
        selectedCity: action.city,
        selectedDistrict: action.district,
        currentUser: {
          ...state.currentUser,
          city: action.city,
        },
      };
    }

    case "TOGGLE_MY_AVAILABILITY": {
      return {
        ...state,
        myAvailable: !state.myAvailable,
        currentUser: {
          ...state.currentUser,
          isOnline: !state.myAvailable,
        },
      };
    }

    case "INVITE_FRIEND": {
      if (state.invitedFriendIds.includes(action.friendId)) return state;
      return {
        ...state,
        invitedFriendIds: [...state.invitedFriendIds, action.friendId],
      };
    }

    case "TOGGLE_NOTIFICATION": {
      return {
        ...state,
        notifications: {
          ...state.notifications,
          [action.key]: !state.notifications[action.key],
        },
      };
    }

    case "ADD_RECENT_SEARCH": {
      const cleaned = action.term.trim();
      if (!cleaned) return state;
      const deduped = [cleaned, ...state.recentSearches.filter((s) => s.toLowerCase() !== cleaned.toLowerCase())].slice(
        0,
        5
      );
      return { ...state, recentSearches: deduped };
    }

    case "CLEAR_RECENT_SEARCHES": {
      return { ...state, recentSearches: [] };
    }

    default:
      return state;
  }
}

export function searchKotia(state: KotiaState, rawQuery: string) {
  const q = rawQuery.trim().toLocaleLowerCase("tr-TR");
  if (!q) {
    return {
      meetups: state.meetups.filter((m) => !m.isPast).slice(0, 3),
      places: state.places.slice(0, 2),
      clubs: state.clubs.slice(0, 2),
    };
  }
  const match = (s: string) => s.toLocaleLowerCase("tr-TR").includes(q);
  return {
    meetups: state.meetups.filter(
      (m) => !m.isPast && (match(m.title) || match(m.location) || match(m.venue) || match(m.category))
    ),
    places: state.places.filter(
      (p) => match(p.name) || match(p.district) || match(p.category) || match(p.tag)
    ),
    clubs: state.clubs.filter((c) => match(c.name) || match(c.category) || match(c.description)),
  };
}
