/**
 * The Golden Care Guide short videos shown on /care-guide.
 * To add a newly approved short: put the compressed MP4 (H.264, faststart) in
 * public/videos/care-guide/<id>.mp4 and its poster JPG in public/videos/care-guide/posters/<id>.jpg,
 * then add one entry to careGuideEpisodes below. Nothing else needs to change.
 */

export type CareGuideVideo = {
  /** File name without extension, e.g. "feel-the-ribs". Also used as the anchor on /care-guide (#video-<id>). */
  id: string;
  title: string;
  /** Small label above the title, e.g. "Episode 2". */
  label: string;
  /** One-line summary under the player. */
  summary: string;
  /** Longer description for VideoObject structured data. */
  description: string;
  /** Display length, m:ss. */
  duration: string;
  /** ISO 8601 length for structured data. */
  durationIso: string;
  /** Date the video was published on the site (YYYY-MM-DD). */
  uploadDate: string;
  /** Matching Health & Care guides. */
  guides: { href: string; title: string }[];
};

const dir = "/videos/care-guide";

export function careGuideVideoSrc(video: CareGuideVideo) {
  return `${dir}/${video.id}.mp4`;
}

export function careGuideVideoPoster(video: CareGuideVideo) {
  return `${dir}/posters/${video.id}.jpg`;
}

export function careGuideVideoAnchor(video: CareGuideVideo) {
  return `video-${video.id}`;
}

export const careGuideIntroVideo: CareGuideVideo = {
  id: "meet-the-golden-care-guide",
  title: "Meet the Golden Care Guide",
  label: "Intro",
  summary: "A short welcome, and what the Golden Care Guide shares each week.",
  description:
    "The Golden Care Guide welcomes Golden Retriever owners and shares natural care ideas, from soothing dry paws to coat and wellness tips, always as options to talk over with your vet.",
  duration: "0:25",
  durationIso: "PT25S",
  uploadDate: "2026-12-21",
  guides: [],
};

export const careGuideEpisodes: CareGuideVideo[] = [
  {
    id: "holiday-table-scraps",
    title: "Holiday Table Scraps",
    label: "Episode 1",
    summary: "Which holiday bites to skip, from turkey bones and gravy to chocolate.",
    description:
      "The Golden Care Guide explains which holiday table scraps are risky for Goldens, including turkey bones, rich gravy, cooked bones, alcohol and macadamia nuts, and suggests plain turkey breast as a gentler option.",
    duration: "0:33",
    durationIso: "PT33S",
    uploadDate: "2026-12-21",
    guides: [
      { href: "/library/holiday-foods", title: "Holiday foods that are dangerous for dogs" },
      { href: "/library/treats-and-table-scraps", title: "Treats and table scraps" },
    ],
  },
  {
    id: "feel-the-ribs",
    title: "Feel the Ribs: The Hands-On Body-Condition Check",
    label: "Episode 2",
    summary: "A gentle hands-on way to check your Golden's body condition under the coat.",
    description:
      "The Golden Care Guide shows a hands-on body-condition check: gently run your fingertips along your Golden's ribs under the coat, and compare the feel with the knuckles on the back of your hand.",
    duration: "0:30",
    durationIso: "PT30S",
    uploadDate: "2026-12-21",
    guides: [{ href: "/library/body-condition-score", title: "Body condition score, how to feel the ribs" }],
  },
  {
    id: "christmas-tree-water-tinsel-ornaments",
    title: "Christmas Tree Water, Tinsel & Ornaments",
    label: "Episode 6",
    summary: "Keeping curious Goldens safe around the tree, its water, tinsel and ornaments.",
    description:
      "The Golden Care Guide covers Christmas hazards for Goldens: tree water, tinsel, ribbons and small glass ornaments, and keeping the tree and decorations out of reach.",
    duration: "0:32",
    durationIso: "PT32S",
    uploadDate: "2026-12-21",
    guides: [{ href: "/library/holiday-foods", title: "Holiday foods that are dangerous for dogs" }],
  },
];

export const careGuideAllVideos: CareGuideVideo[] = [careGuideIntroVideo, ...careGuideEpisodes];

/** Videos to feature on a Health & Care article, keyed by page path. */
export const careGuideVideoPlacements: Readonly<Record<string, string[]>> = {
  "/library/holiday-foods": ["holiday-table-scraps", "christmas-tree-water-tinsel-ornaments"],
  "/library/treats-and-table-scraps": ["holiday-table-scraps"],
  "/library/body-condition-score": ["feel-the-ribs"],
};

export function careGuideVideosForPath(path: string): CareGuideVideo[] {
  return (careGuideVideoPlacements[path] ?? [])
    .map((id) => careGuideAllVideos.find((video) => video.id === id))
    .filter((video): video is CareGuideVideo => Boolean(video));
}
