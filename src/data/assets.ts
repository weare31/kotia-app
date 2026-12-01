import type { ImageSourcePropType } from "react-native";
import type { ImageAssetKey } from "@/types/models";

export const IMAGE_ASSETS: Record<ImageAssetKey, ImageSourcePropType> = {
  "avatar-ece": require("../../assets/images/avatar-ece.jpg"),
  "avatar-mert": require("../../assets/images/avatar-mert.jpg"),
  "avatar-idil": require("../../assets/images/avatar-idil.jpg"),
  "avatar-can": require("../../assets/images/avatar-can.jpg"),
  "avatar-mini-sunglasses": require("../../assets/images/avatar-mini-sunglasses.jpg"),
  "hero-coffee-meetup": require("../../assets/images/hero-coffee-meetup.jpg"),
  "card-cini-workshop": require("../../assets/images/card-cini-workshop.jpg"),
  "card-aizanoi": require("../../assets/images/card-aizanoi.jpg"),
  "club-analog-photo": require("../../assets/images/club-analog-photo.jpg"),
  "club-frig-bike": require("../../assets/images/club-frig-bike.jpg"),
  "place-konagim-cafe": require("../../assets/images/place-konagim-cafe.jpg"),
  "place-macar-mansion": require("../../assets/images/place-macar-mansion.jpg"),
  "reward-gift-box": require("../../assets/images/reward-gift-box.png"),
};
