/**
 * YouTube video IDs for Leo Says No Shorts shown on Leo's Corner.
 * Leave this list empty until real IDs are added. Do not invent IDs.
 */
export const leoShortVideoIds: readonly string[] = [];

export const leoChannel = {
  name: "Leo Says No",
  handle: "@LeoSaysNo",
  url: "https://www.youtube.com/@LeoSaysNo",
} as const;

export function leoShortUrl(id: string) {
  return `https://www.youtube.com/shorts/${id}`;
}

export function leoThumbnailUrl(id: string) {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}
