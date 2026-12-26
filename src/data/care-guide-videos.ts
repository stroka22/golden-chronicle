/**
 * The Golden Care Guide short videos shown on /care-guide.
 * To add a newly approved short: put the compressed MP4 (H.264, faststart) in
 * public/videos/care-guide/<id>.mp4 and its poster JPG in public/videos/care-guide/posters/<id>.jpg,
 * then add one entry to careGuideEpisodes below. Nothing else needs to change.
 *
 * Topic videos still waiting on approval (Episodes 8-21) are listed in careGuideUpcomingTopics.
 * Each /care-guide topic points at its video id (videoId in src/content/care-guide.ts). Until the
 * matching entry exists in careGuideEpisodes, that topic shows a "coming soon" thumbnail.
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
    id: "senior-comfort-at-home",
    title: "Senior Comfort at Home",
    label: "Episode 3",
    summary: "Rugs on slippery floors, an easy-in bed, and shorter walks more often for senior Goldens.",
    description:
      "The Golden Care Guide shares small home tweaks for senior Goldens: non-slip runner rugs on slick hardwood or tile, a low, supportive easy-in bed near the family, and shorter, gentler walks more often, with a vet check-in if a senior seems stiff or slower getting up.",
    duration: "0:33",
    durationIso: "PT33S",
    uploadDate: "2026-12-25",
    guides: [
      { href: "/library/senior-golden-care", title: "Caring for a senior Golden Retriever" },
      { href: "/library/arthritis", title: "Arthritis in dogs" },
    ],
  },
  {
    id: "winter-paws-salt-ice-melt",
    title: "Winter Paws: Salt, Ice Melt & the Post-Walk Wipe",
    label: "Episode 4",
    summary: "A quick 60-second paw wipe after winter walks to clear road salt and ice melt.",
    description:
      "The Golden Care Guide explains how road salt and ice melt can dry out a Golden's pads, and shows a quick 60-second wipe with a warm damp towel after every walk, paying attention between the toes and pads, plus trimming long feathering between the pads to help stop ice balls.",
    duration: "0:40",
    durationIso: "PT40S",
    uploadDate: "2026-12-25",
    guides: [
      { href: "/library/winter-paws", title: "Winter paws, salt, and ice melt" },
      { href: "/library/paw-care", title: "Paw care and pad cracks" },
    ],
  },
  {
    id: "fireworks-and-loud-noises",
    title: "New Year's Eve Fireworks: A Calm-Night Plan",
    label: "Episode 5",
    summary: "A cozy safe spot, ID tags and closed doors ready before the fireworks start.",
    description:
      "The Golden Care Guide shares a calm-night plan for fireworks: set up a cozy safe spot inside with a soft bed, a favorite chew and gentle background sound, check ID tags and that doors and gates are closed before dark, and ask your vet ahead of time about calming options if fireworks really stress your Golden.",
    duration: "0:31",
    durationIso: "PT31S",
    uploadDate: "2026-12-25",
    guides: [
      { href: "/library/fireworks", title: "Fireworks and the Fourth of July" },
      { href: "/library/noise-fear", title: "Fear of thunderstorms and fireworks" },
    ],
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
  {
    id: "how-cold-is-too-cold-for-a-walk",
    title: "How Cold Is Too Cold for a Walk?",
    label: "Episode 7",
    summary: "The shiver, paw-lift and slow-down signs that say it's time to head home.",
    description:
      "The Golden Care Guide explains that a Golden's thick double coat helps in winter but isn't a permission slip to stay out as long as you like, and covers the signs to watch for, such as shivering, lifting a paw off the snow, slowing down or trying to curl up, plus shorter walks and a warm spot inside.",
    duration: "0:43",
    durationIso: "PT43S",
    uploadDate: "2026-12-25",
    guides: [
      { href: "/library/winter-exercise", title: "Cold-weather exercise" },
      { href: "/library/do-golden-retrievers-need-a-winter-coat", title: "Do Golden Retrievers need a winter coat?" },
    ],
  },
];

export const careGuideAllVideos: CareGuideVideo[] = [careGuideIntroVideo, ...careGuideEpisodes];

/** Videos to feature on a Health & Care article, keyed by page path. */
export const careGuideVideoPlacements: Readonly<Record<string, string[]>> = {
  "/library/holiday-foods": ["holiday-table-scraps", "christmas-tree-water-tinsel-ornaments"],
  "/library/treats-and-table-scraps": ["holiday-table-scraps"],
  "/library/body-condition-score": ["feel-the-ribs"],
  "/library/senior-golden-care": ["senior-comfort-at-home"],
  "/library/arthritis": ["senior-comfort-at-home"],
  "/library/winter-paws": ["winter-paws-salt-ice-melt"],
  "/library/paw-care": ["winter-paws-salt-ice-melt"],
  "/library/fireworks": ["fireworks-and-loud-noises"],
  "/library/noise-fear": ["fireworks-and-loud-noises"],
  "/library/winter-exercise": ["how-cold-is-too-cold-for-a-walk"],
  "/library/do-golden-retrievers-need-a-winter-coat": ["how-cold-is-too-cold-for-a-walk"],
};

export function careGuideVideosForPath(path: string): CareGuideVideo[] {
  return (careGuideVideoPlacements[path] ?? [])
    .map((id) => careGuideAllVideos.find((video) => video.id === id))
    .filter((video): video is CareGuideVideo => Boolean(video));
}

/** Seasonal and bonus shorts, shown in the "Seasonal & bonus shorts" strip on /care-guide. */
export const careGuideSeasonalVideoIds: readonly string[] = [
  "winter-paws-salt-ice-melt",
  "fireworks-and-loud-noises",
  "christmas-tree-water-tinsel-ornaments",
  "how-cold-is-too-cold-for-a-walk",
];

export const careGuideSeasonalVideos: CareGuideVideo[] = careGuideSeasonalVideoIds
  .map((id) => careGuideAllVideos.find((video) => video.id === id))
  .filter((video): video is CareGuideVideo => Boolean(video));

export function careGuideVideoById(id: string): CareGuideVideo | undefined {
  return careGuideAllVideos.find((video) => video.id === id);
}

/**
 * Claire shorts planned for Care Guide topics that are not published yet.
 * The key is the video id the topic card looks for; the value is the working episode title,
 * shown on the "coming soon" thumbnail.
 *
 * To publish one after Brian approves it:
 *   1. add public/videos/care-guide/<id>.mp4 and public/videos/care-guide/posters/<id>.jpg
 *   2. add its entry to careGuideEpisodes above
 *   3. delete its line here
 * If a finished video ends up with a different file name, change the id here and the matching
 * videoId in src/content/care-guide.ts.
 */
export const careGuideUpcomingTopics: Readonly<Record<string, string>> = {
  "overtired-puppy-naps": "The Overtired Puppy: Naps Are Training Too", // Episode 8
  "sniff-walks-nose-work": "Sniff Walks: Letting the Nose Do the Work", // Episode 9
  "fresh-food-diets": "Fresh Food Diets",
  "home-cooked-diets": "Home-Cooked Diets",
  "feeding-by-life-stage": "Feeding by Life Stage",
  supplements: "Before You Add a Supplement",
  "grooming-and-shedding": "Grooming & Shedding",
  "how-often-to-brush": "Brushing Without the Wrestling Match",
  "how-often-to-bathe": "Bath Day: Why the Rinse Matters Most",
  "dental-care": "Teeth: Starting a Brushing Routine",
  "exercise-needs": "Exercise Needs",
  "weight-exercise-and-lean-living": "Weight & Lean Living",
  "life-stages": "Life Stages",
  "wellness-visit-checklist": "Getting the Most From a Wellness Visit",
};
