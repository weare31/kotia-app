export type ImageAssetKey =
  | "avatar-ece"
  | "avatar-mert"
  | "avatar-idil"
  | "avatar-can"
  | "avatar-mini-sunglasses"
  | "hero-coffee-meetup"
  | "card-cini-workshop"
  | "card-aizanoi"
  | "club-analog-photo"
  | "club-frig-bike"
  | "place-konagim-cafe"
  | "place-macar-mansion"
  | "reward-gift-box";

export type AccentTone = "teal" | "lavender" | "peach" | "sky" | "lime";

export type MeetupCategory =
  | "Kahve"
  | "Doğa"
  | "Sanat"
  | "Müzik"
  | "Bisiklet"
  | "Fotoğraf"
  | "Oyun";

export interface UserProfile {
  id: string;
  name: string;
  shortName: string;
  handle: string;
  city: string;
  district: string;
  bio: string;
  avatar: ImageAssetKey;
  backdropColor: string;
  isOnline: boolean;
  availabilityLabel: string;
  availabilityNote: string;
  availabilityWindow: "Şu an" | "Bu akşam" | "Hafta sonu";
  meetupCount: number;
  clubCount: number;
  rating: string;
  interests: { label: string; tone: AccentTone }[];
}

export interface Meetup {
  id: string;
  title: string;
  heroTitle?: string;
  description: string;
  dayLabel: string;
  dateKey: string; // e.g., "2026-11-30"
  time: string;
  location: string;
  venue: string;
  distance: string;
  category: MeetupCategory;
  badgeTone: AccentTone;
  hostId: string;
  attendeeIds: string[];
  capacity: number;
  isPublic: boolean;
  rewardPoints: number;
  photo: ImageAssetKey;
  isFeatured?: boolean;
  isJoined: boolean;
  isPast?: boolean;
  coordinates: { latitude: number; longitude: number };
  mapPos: { x: number; y: number }; // 0..100 normalized for web vector map
}

export interface Club {
  id: string;
  name: string;
  shortName: string;
  category: string;
  filterKey: "Sanat" | "Doğa" | "Fotoğraf" | "Kahve";
  categoryTone: AccentTone;
  memberCount: number;
  cadence: string;
  description: string;
  photo: ImageAssetKey;
  memberAvatars: ImageAssetKey[];
  isFeatured?: boolean;
  isJoined: boolean;
  upcomingMeetupId?: string;
}

export interface Place {
  id: string;
  name: string;
  shortTitle: string;
  address: string;
  district: string;
  distance: string;
  hours: string;
  durationHint: string;
  rating: string;
  reviewCount: number;
  category: string;
  categoryTone: AccentTone;
  tag: string;
  isOpen: boolean;
  description: string;
  photo: ImageAssetKey;
  isCityDiscovery?: boolean;
  isWeeklySpot?: boolean;
  isRoute?: boolean;
  isSaved: boolean;
  upcomingMeetupId?: string;
  coordinates: { latitude: number; longitude: number };
  mapPos: { x: number; y: number };
}

export interface RewardPerk {
  id: string;
  title: string;
  subtitle: string;
  cost: number;
  tone: AccentTone;
  targetRoute: string;
  redeemedCode?: string;
}

export interface RewardMission {
  id: string;
  title: string;
  subtitle: string;
  points: number;
}

export interface ChatMessage {
  id: string;
  threadId: string;
  senderId: string;
  senderName: string;
  senderAvatar?: ImageAssetKey;
  text: string;
  time: string;
  isMine: boolean;
}

export interface CityOption {
  name: string;
  activeMeetups: number;
  activeClubs: number;
  districts: string[];
}

export interface NotificationSettings {
  availabilityAlerts: boolean;
  meetupReminders: boolean;
  clubAnnouncements: boolean;
}

export interface KotiaState {
  currentUser: UserProfile;
  myAvailable: boolean;
  selectedCity: string;
  selectedDistrict: string;
  rewardPoints: number;
  friends: UserProfile[];
  meetups: Meetup[];
  clubs: Club[];
  places: Place[];
  perks: RewardPerk[];
  missions: RewardMission[];
  messages: ChatMessage[];
  recentSearches: string[];
  notifications: NotificationSettings;
  invitedFriendIds: string[];
}
