/**
 * Free-tier Chronicle caps. Keep these aligned with the database triggers: the original
 * supabase/migrations/20261206095044_registry_v1.sql and 20261208120000_keepsake_photos.sql set
 * 100 photographs and 10 films, and supabase/migrations/20261215120000_raise_chronicle_limits.sql
 * raises them to the numbers below. The keepsake book stays at 100 pages.
 */
export const registryConfig = {
  bucket: "chronicle-media",
  photoBucket: "chronicle-photos",
  photosPerChronicle: 500,
  photoLibraryPerChronicle: 500,
  maxLibraryPhotoBytes: 8 * 1024 * 1024,
  photoLongEdge: 2400,
  /** Small copy of each library photograph for grids and cards. Stored next to the original. */
  thumbLongEdge: 640,
  thumbQuality: 0.78,
  videosPerChronicle: 50,
  maxPhotoBytes: 50 * 1024 * 1024,
  /**
   * Films up to 200 MiB. Needs supabase/migrations/20261219170000_raise_film_size_limit.sql
   * (bucket chronicle-media file_size_limit and media_byte_size_check) applied first; the
   * organization is on the Pro plan, which allows files above 50 MB.
   */
  maxVideoBytes: 200 * 1024 * 1024,
  maxVideoSeconds: 60,
  signedUrlSeconds: 60 * 60 * 6,
  maxSections: 40,
  maxEvents: 300,
  maxHealthRecords: 300,
  maxSectionChars: 8000,
  maxEventChars: 4000,
  maxHealthChars: 8000,
  maxNameChars: 80,
  maxSlugChars: 80,
  maxLocationChars: 120,
  maxDedicationChars: 280,
  maxCaptionChars: 280,
  maxTitleChars: 120,
} as const;

export const siteConfig = {
  name: "Golden Chronicle",
  tagline: "Everything Golden Retriever",
  description: "Guides, tools, stories and gear for Golden Retriever lovers.",
  url: process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://www.goldenchronicle.com",
} as const;

export const photoContentTypes = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
} as const;

export const videoContentTypes = {
  "video/mp4": "mp4",
  "video/webm": "webm",
  "video/quicktime": "mov",
} as const;

export type PhotoContentType = keyof typeof photoContentTypes;
export type VideoContentType = keyof typeof videoContentTypes;
export type MediaKind = "photo" | "video";
export type ChronicleStatus = "living" | "in_loving_memory";
export type DateKind = "birth" | "adoption";
export type ChroniclePrivacy = "private" | "link" | "public";
