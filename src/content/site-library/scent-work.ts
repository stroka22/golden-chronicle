import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const scentWork: LibraryArticle = {
  slug: "scent-work",
  title: "Scent work",
  description:
    "How the AKC describes scent work, why a hide is not a treat tossed in the grass, and what heat still limits.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["mental-exercise", "obedience", "training-basics", "summer-heat"],
  sources: [s.akcScentWork, s.aspcaHeat],
  faqs: [
    {
      question: "Is finding a treat the same as scent work?",
      answer:
        "No. A treat in a box is a game. AKC scent work asks the dog to find a target odor the handler has not seen hidden. The odors, the hides, and the titles are in the current regulations. This page will not list them.",
    },
    {
      question: "Is it easier on the joints than agility?",
      answer:
        "Sniffing is not a jump. A long search in heat, on hot pavement, or for a dog who is already lame is still a physical day. Ask your veterinarian before you enter. The heat rules do not turn off because the sport is nose work.",
    },
    {
      question: "Will it fix a shy Golden?",
      answer:
        "The AKC says scent work can help build confidence in a shy dog. It does not say a trial is a treatment for fear. If the dog is afraid of people, places, or noise, read the fear articles and go slowly. A title is optional.",
    },
  ],
  sections: [
    {
      heading: "The dog leads",
      paragraphs: [
        "The AKC says dogs’ sense of smell is between 10,000 and 100,000 times more acute than ours, and that scent work turns sniffing into a game based on the work of professional detection dogs. It also says neither the dog nor the handler knows where the target odor is hidden. The handler follows the dog.",
        "That is a different picture from obedience, where the handler is asking for a known position. Both can be worth doing. They are not the same skill.",
      ],
      links: [{ href: "/library/obedience", label: "Obedience" }],
    },
    {
      heading: "A kitchen game is not a trial",
      paragraphs: [
        "You can let a pet Golden use their nose without entering anything. Hide a toy they already love, in an easy place, and pay them for finding it. Keep it short. Do not hide food where a child or another pet will be surprised, and do not use a poison or a medicine as the “odor.”",
        "If you want the sport, read the current AKC regulations and the club’s premium list. Copied hide maps go stale.",
      ],
      links: [{ href: "/library/mental-exercise", label: "Mental exercise" }],
    },
    {
      heading: "Heat and sore dogs",
      paragraphs: [
        "The ASPCA’s hot-weather guidance is water, shade, and no over-exercise. A search in a closed car, a hot warehouse, or on noon asphalt is over-exercise. The summer-heat article is the longer version.",
        "A dog who is afraid of the search area is not “building confidence” by being dragged into it. Stop. The noise and fireworks articles are the fear pattern, even when the trigger is a room rather than a boom.",
      ],
      links: [
        { href: "/library/summer-heat", label: "Summer heat" },
        { href: "/library/noise-fear", label: "Noise fear" },
      ],
    },
  ],
};
