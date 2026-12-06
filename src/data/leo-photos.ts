/**
 * Real Leo photos only. To add one, put the original file in public/leo/ and
 * add an entry below with src "/leo/<filename>", meaningful non-empty alt text,
 * a factual caption, and the original width and height in pixels.
 * The logo and seal are not photographs. Leave this empty until photos exist.
 */
export type GalleryPhoto = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export const leoPhotos: readonly GalleryPhoto[] = [];
