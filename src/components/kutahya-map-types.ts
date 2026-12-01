import type { AccentTone, ImageAssetKey } from "@/types/models";

export interface MapPinItem {
  id: string;
  kind: "meetup" | "place" | "route";
  label: string;
  title: string;
  subtitle: string;
  meta: string;
  tone: AccentTone;
  photo: ImageAssetKey;
  detailRoute: string;
  coordinates: { latitude: number; longitude: number };
  mapPos: { x: number; y: number };
}

export interface KutahyaMapProps {
  pins: MapPinItem[];
  selectedPinId: string | null;
  onSelectPin: (pinId: string) => void;
  recenterSignal: number;
}
