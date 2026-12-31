// Single source of truth for every Leo Says No Short shown on Golden Chronicle.
// Titles and upload dates come from the verified channel audit (Dec 10, 2026).
// uploadDate is set only where YouTube's feed confirmed it (the 15 newest);
// the five oldest Shorts have no verified date, so none is shown. Never infer one.
// Newest first. relatedGuide / relatedGear must be live site routes (see leo-videos.test.ts).
export const leoTopics = [
  "Holidays",
  "Food & Treats",
  "Walks",
  "Bath & Grooming",
  "Play & Fetch",
  "Reactions & Everyday",
] as const;

export type LeoTopic = (typeof leoTopics)[number];

export type LeoVideo = {
  id: string;
  title: string;
  url: string;
  topic: LeoTopic;
  /** ISO 8601 with offset. Omitted when the upload date is not verified. */
  uploadDate?: string;
  relatedGuide?: string;
  relatedGear?: string;
};

type LeoVideoInput = Omit<LeoVideo, "url">;

const catalog: readonly LeoVideoInput[] = [
  {
    id: "acrsbv7UA_8",
    title: "My Dog vs. The Squirrel: Operation Squirrel 🐿️ #shorts",
    topic: "Play & Fetch",
    uploadDate: "2026-12-10T14:08:51+00:00",
    relatedGuide: "/library/recall",
  },
  {
    id: "hth_C-UhwlU",
    title: "My Dog vs. The Dog on TV 📺🐕 #shorts",
    topic: "Reactions & Everyday",
    uploadDate: "2026-12-09T13:27:08+00:00",
    relatedGuide: "/library/barking",
  },
  {
    id: "0UJ4GTmXAzc",
    title: "POV: your dog is the reason you only have one sock 🧦",
    topic: "Reactions & Everyday",
    uploadDate: "2026-12-08T12:11:23+00:00",
    relatedGear: "/gear/amazon-picks",
  },
  {
    id: "F43S7Licrhw",
    title: "POV: your dog vs. the inflatable Christmas reindeer 🦌",
    topic: "Holidays",
    uploadDate: "2026-12-07T14:09:42+00:00",
    relatedGear: "/gear/christmas-gifts",
  },
  {
    id: "8Q17epiHrxE",
    title: "Meet the REAL Leo 🐾 The golden retriever behind Leo Says No!",
    topic: "Reactions & Everyday",
    uploadDate: "2026-12-06T08:49:50+00:00",
  },
  {
    id: "sTGjfhXNIVw",
    title: "POV: your dog thinks the Christmas tree is a ball tree",
    topic: "Holidays",
    uploadDate: "2026-12-05T20:20:44+00:00",
    relatedGuide: "/library/puppy-proofing",
    relatedGear: "/gear/christmas-gifts",
  },
  {
    id: "u75S0e3LdKM",
    title: "POV: your wet dog waits until you're on the couch to shake",
    topic: "Bath & Grooming",
    uploadDate: "2026-12-05T13:04:23+00:00",
    relatedGuide: "/library/how-often-to-bathe",
    relatedGear: "/gear/best-brushes",
  },
  {
    id: "U0vWMnoPGEw",
    title: "POV: your dog goes on strike during the walk",
    topic: "Walks",
    uploadDate: "2026-12-04T12:49:28+00:00",
    relatedGuide: "/library/loose-leash-walking",
    relatedGear: "/gear/best-harnesses",
  },
  {
    id: "Vomr49VdOhY",
    title: "POV: your dog joins the staff meeting",
    topic: "Reactions & Everyday",
    uploadDate: "2026-12-02T12:54:28+00:00",
    relatedGuide: "/library/settle-and-place",
  },
  {
    id: "xWDEDCj_FbY",
    title: "POV: you fake a throw and he makes you go get it",
    topic: "Play & Fetch",
    uploadDate: "2026-11-30T12:23:57+00:00",
    relatedGuide: "/library/repetitive-fetch",
    relatedGear: "/gear/christmas-gifts",
  },
  {
    id: "7hfG1kxiJX4",
    title: "POV: your dog orders for you at the drive-thru",
    topic: "Food & Treats",
    uploadDate: "2026-11-29T13:16:10+00:00",
    relatedGuide: "/library/treats-and-table-scraps",
  },
  {
    id: "se6wtBoULx4",
    title: "POV: he finishes dinner and starts a hunger PSA",
    topic: "Food & Treats",
    uploadDate: "2026-11-28T10:36:25+00:00",
    relatedGuide: "/library/how-much-to-feed-an-adult",
  },
  {
    id: "f_Y1LNq2qX8",
    title: "POV: you say \"treat\" and he's already sitting",
    topic: "Food & Treats",
    uploadDate: "2026-11-27T11:17:45+00:00",
    relatedGuide: "/library/training-basics",
  },
  {
    id: "z5lvONLbh7s",
    title: "Golden retriever runs full Thanksgiving snack surveillance 🦃🐾",
    topic: "Holidays",
    uploadDate: "2026-11-26T14:11:20+00:00",
    relatedGuide: "/library/holiday-foods",
  },
  {
    id: "vW5lKvmJxO0",
    title: "POV: you call him for turkey and he's been at the table since Tuesday",
    topic: "Holidays",
    uploadDate: "2026-11-26T12:23:20+00:00",
    relatedGuide: "/library/holiday-foods",
  },
  {
    id: "MSQNZGj65Sc",
    title: "POV: your dog hears the doorbell... on TV",
    topic: "Reactions & Everyday",
    relatedGuide: "/library/barking",
  },
  {
    id: "mdZZr0mGov0",
    title: "POV: you say \"vet\" and he's suddenly unavailable",
    topic: "Reactions & Everyday",
    relatedGuide: "/library/choosing-a-veterinarian",
  },
  {
    id: "G-BcEQkwl4s",
    title: "POV: golden retriever hears \"walk\"... then sees the rain",
    topic: "Walks",
    relatedGuide: "/library/loose-leash-walking",
  },
  {
    id: "pocH_GtvxaA",
    title: "Golden retriever hears cheese wrapper 🧀 #goldenretriever #shorts",
    topic: "Food & Treats",
    relatedGuide: "/library/counter-surfing",
  },
  {
    id: "SBQ9CahA2p0",
    title: "He heard the word bath 🛁 #goldenretriever #shorts",
    topic: "Bath & Grooming",
    relatedGuide: "/library/how-often-to-bathe",
    relatedGear: "/gear/best-brushes",
  },
];

export const leoVideos: readonly LeoVideo[] = catalog.map((video) => ({
  ...video,
  url: leoShortUrl(video.id),
}));

export const leoChannel = {
  name: "Leo Says No",
  handle: "@LeoSaysNo",
  url: "https://www.youtube.com/@LeoSaysNo",
} as const;

export function leoShortUrl(id: string) {
  return `https://www.youtube.com/shorts/${id}`;
}

/** Clean vertical cover (Brian's TikTok/IG/FB cover art), saved at public/images/leo-thumbs/<id>.jpg. */
export function leoThumbnailPath(id: string) {
  return `/images/leo-thumbs/${id}.jpg`;
}

/** Absolute URL of the vertical cover, for structured data. */
export function leoThumbnailUrl(id: string) {
  return `https://www.goldenchronicle.com${leoThumbnailPath(id)}`;
}

export function getLeoVideo(id: string): LeoVideo {
  const video = leoVideos.find((item) => item.id === id);
  if (!video) throw new Error(`Unknown Leo video id: ${id}`);
  return video;
}

/** One matching Short embedded in a high-value guide, keyed by page path. */
export const leoClipPlacements: Readonly<Record<string, string>> = {
  "/gear/christmas-gifts": "F43S7Licrhw",
  "/gear/best-brushes": "SBQ9CahA2p0",
  "/gear/best-harnesses": "U0vWMnoPGEw",
  "/library/loose-leash-walking": "U0vWMnoPGEw",
  "/library/holiday-foods": "z5lvONLbh7s",
  "/library/counter-surfing": "pocH_GtvxaA",
  "/library/how-often-to-bathe": "SBQ9CahA2p0",
  "/library/barking": "MSQNZGj65Sc",
  "/library/training-basics": "f_Y1LNq2qX8",
  "/library/how-much-to-feed-an-adult": "se6wtBoULx4",
  "/library/can-golden-retrievers-eat-peanut-butter": "pocH_GtvxaA",
  "/library/golden-retriever-pooping-blood": "mdZZr0mGov0",
};
