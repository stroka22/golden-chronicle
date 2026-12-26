import { rescues, rescuesPath, type RescueListing } from "@/content/rescues";

/** Real directory ids only. Never invent a rescue name or URL. */
export const SPOTLIGHT_RESCUE_IDS = ["grrmf", "love-a-golden", "ragom"] as const;

export type RescueSpotlight = Pick<RescueListing, "id" | "name" | "websiteUrl" | "areaServed" | "homeState">;

export function rescueSpotlights(): RescueSpotlight[] {
  return SPOTLIGHT_RESCUE_IDS.map((id) => {
    const rescue = rescues.find((entry) => entry.id === id);
    if (!rescue) throw new Error(`Rescue directory is missing ${id}`);
    return {
      id: rescue.id,
      name: rescue.name,
      websiteUrl: rescue.websiteUrl,
      areaServed: rescue.areaServed,
      homeState: rescue.homeState,
    };
  });
}

export { rescuesPath };
