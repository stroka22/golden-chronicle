import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const tracking: LibraryArticle = {
  slug: "tracking",
  title: "Tracking",
  description:
    "What the AKC says a Tracking Dog title asks the dog to follow, and why one pass is not a search-and-rescue deployment.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["scent-work", "search-and-rescue", "obedience", "exercise-needs"],
  sources: [s.akcTracking, s.akcTrackingStart, s.akcLimited],
  faqs: [
    {
      question: "Is tracking the same as scent work?",
      answer:
        "No. AKC tracking tests ask the dog to follow a human scent trail outdoors. Scent work, on the AKC’s other page, asks the dog to find a hidden target odor. The scent-work article is that sport. Do not train one from the other’s map.",
    },
    {
      question: "How many passes earn a title?",
      answer:
        "The AKC says that unlike agility and obedience, which require a dog to qualify three times, a tracking title is earned by completing one track successfully. The Tracking Dog track they describe is about 440 to 500 yards, with three to five changes of direction, aged 30 minutes to two hours. Other titles are in the current regulations. This page will not copy them.",
    },
    {
      question: "Can any dog enter?",
      answer:
        "The AKC tracking introduction says the sport is for purebred or mixed-breed dogs. Read the current eligibility rules before you enter. A friendly Golden is not automatically ready for a long trail in the heat.",
    },
  ],
  sections: [
    {
      heading: "Follow the person, not a hide",
      paragraphs: [
        "The AKC describes tracking tests as a way for dogs to show they can recognize and follow human scent. The handler follows the dog. The Tracking Dog title, as that getting-started page describes it, is one successful track of about 440 to 500 yards, three to five turns, laid by a person and aged from 30 minutes to two hours, ending at an article the tracklayer left.",
        "The same pages say a dog’s sense of smell is on the order of 100,000 times a human’s, which is why telling a dog to stop being nosy does not work. That figure is the AKC’s. It is not a training plan.",
      ],
      links: [{ href: "/library/scent-work", label: "Scent work" }],
    },
    {
      heading: "One pass, then the rulebook",
      paragraphs: [
        "One successful track earns each title the AKC is contrasting with agility and obedience. That is easier to count and harder to fake: the track is long, outside, and aged. Heat, footing, and a dog who is not fit still apply. The exercise article is the limit. A title is not a reason to ignore a limp.",
        "Regulations change. Read the current tracking rules before you lay a practice track from an old diagram.",
      ],
      links: [{ href: "/library/exercise-needs", label: "Exercise needs" }],
    },
    {
      heading: "Not a rescue deployment",
      paragraphs: [
        "The AKC notes that scent skills are used in emergency search-and-rescue. A Tracking Dog title is not membership on a team. The search-and-rescue article is why a pet sport and a deployment are different commitments.",
        "Limited registration, on the AKC’s page, still allows tracking among other performance events. Papers are not the skill.",
      ],
      links: [
        { href: "/library/search-and-rescue", label: "Search and rescue" },
        { href: "/library/akc-registration", label: "Limited registration" },
      ],
    },
  ],
};
