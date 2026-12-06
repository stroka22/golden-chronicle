export type LeoVideo = {
  id: string;
  title: string;
};

export const leo = {
  channelUrl: "https://www.youtube.com/@LeoSaysNo",
  tagline: "Real dog. Real personality. Animated adventures.",
  trailer: {
    id: "8Q17epiHrxE",
    title: "Meet the REAL Leo 🐾 The golden retriever behind Leo Says No!",
  },
  shorts: [
    { id: "u75S0e3LdKM", title: "POV: your wet dog waits until you're on the couch to shake" },
    { id: "Vomr49VdOhY", title: "POV: your dog joins the staff meeting" },
    { id: "se6wtBoULx4", title: "POV: he finishes dinner and starts a hunger PSA" },
    { id: "z5lvONLbh7s", title: "Golden retriever runs full Thanksgiving snack surveillance" },
    { id: "vW5lKvmJxO0", title: "POV: you call him for turkey and he's been at the table since Tuesday" },
  ],
} as const satisfies {
  channelUrl: string;
  tagline: string;
  trailer: LeoVideo;
  shorts: readonly LeoVideo[];
};

export function embedUrl(id: string) {
  return `https://www.youtube-nocookie.com/embed/${id}`;
}

export function shortUrl(id: string) {
  return `https://www.youtube.com/shorts/${id}`;
}

export function thumbnailUrl(id: string) {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}
