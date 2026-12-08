/**
 * Free-tier Chronicle caps. Keep these aligned with
 * supabase/migrations/20261206095044_registry_v1.sql.
 */
export const registryConfig = {
  bucket: "chronicle-media",
  photoBucket: "chronicle-photos",
  photosPerChronicle: 100,
  photoLibraryPerChronicle: 100,
  maxLibraryPhotoBytes: 8 * 1024 * 1024,
  photoLongEdge: 2400,
  videosPerChronicle: 10,
  maxPhotoBytes: 50 * 1024 * 1024,
  maxVideoBytes: 50 * 1024 * 1024,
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
