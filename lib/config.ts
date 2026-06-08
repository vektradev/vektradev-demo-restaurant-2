import { aurum } from "@/content/aurum/config";
import type { RestaurantConfig } from "./types";

/**
 * Active restaurant for this deployment.
 * Re-skin = point this at another content/<slug>/config — nothing else changes.
 */
export const restaurant: RestaurantConfig = aurum;

export function getRestaurant(): RestaurantConfig {
  return restaurant;
}
