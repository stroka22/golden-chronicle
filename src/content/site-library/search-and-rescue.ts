import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const searchAndRescue: LibraryArticle = {
  slug: "search-and-rescue",
  title: "Search and rescue",
  description:
    "Why a tracking title is not a deployment, and why this page will not list teams or invent a fitness test.",
  stage: "adult",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["tracking", "service-dogs-and-esas", "exercise-needs", "recall"],
  sources: [s.akcTracking],
  faqs: [
    {
      question: "Can I certify my Golden for search and rescue online?",
      answer:
        "No. The AKC notes that scent skills are used in emergency search-and-rescue. It does not sell a deployment. Teams set their own standards. A vest, a tracking title, and a webpage certificate are not a callout.",
    },
    {
      question: "Is a friendly Golden qualified because of the breed?",
      answer:
        "No. Friendliness is not a search skill. Most family Goldens will never do this work, and should not be taken to a scene because they are friendly. The service-dog article is the same kind of line: individual training, not a reputation.",
    },
    {
      question: "Where do I start if I am serious?",
      answer:
        "With a real team in your area, and with a veterinarian who has looked at this dog’s joints, heart, and fitness. This site will not print a mileage plan or a list of groups. The tracking article is the pet sport. It is the nearer door, and it is still not a rescue team.",
    },
  ],
  sections: [
    {
      heading: "A job, not a hobby title",
      paragraphs: [
        "The AKC tracking pages say a dog’s nose is used in emergency search-and-rescue, and they offer a sport in which a dog follows a human scent trail. Those are related skills and different commitments. A Tracking Dog title is one successful track under test rules. A search team asks a dog and a handler to train for years and to be called out.",
        "This page will not invent the hours, the test, or the teams. If a site sells a SAR certificate for a Golden, treat it the way the service-dog article treats a bought vest.",
      ],
      links: [
        { href: "/library/tracking", label: "Tracking" },
        { href: "/library/service-dogs-and-esas", label: "Service dogs" },
      ],
    },
    {
      heading: "The dog has to be sound",
      paragraphs: [
        "Long searches are exercise. The exercise article’s limits still apply: heat, pavement, and a dog who lags. Growth plates in large dogs often fuse around 16 to 18 months. A puppy is not a SAR prospect you condition with mileage.",
        "Recall has to work around distractions before you are in the woods with other people. The recall article is that skill. A Golden who greets every stranger is a liability on a scene, not a qualification.",
      ],
      links: [
        { href: "/library/exercise-needs", label: "Exercise needs" },
        { href: "/library/recall", label: "Recall" },
      ],
    },
    {
      heading: "What a pet owner should do",
      paragraphs: [
        "Teach a reliable recall, a settle, and nose games at home. The scent-work article is a sport with hides, not a trail. Either one is a fair hobby. Neither one puts you on a deployment roster.",
        "If you want the work, contact a team and expect them to say no to a dog who is not fit, not trained, or not suited. That refusal is the system working.",
      ],
      links: [{ href: "/library/scent-work", label: "Scent work" }],
    },
  ],
};
