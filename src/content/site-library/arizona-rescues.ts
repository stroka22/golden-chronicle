import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const arizonaRescues: LibraryArticle = {
  slug: "arizona-rescues",
  title: "Golden Retriever rescues and clubs in Arizona",
  description:
    "Which groups this site’s December 2026 rescue directory already lists for Arizona, and which GRCA member clubs are on the breeder guide.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["grca-care", "adopting-a-golden-retriever", "choosing-a-breeder-or-rescue", "puppy-scams"],
  sources: [s.grcaCare],
  faqs: [
    {
      question: "Is this an endorsement of these groups?",
      answer:
        "No. The names are the groups already on this site’s rescue directory. Some came from the GRCA CARE list. Some were checked on their own sites and were not on that list. Golden Chronicle does not place dogs.",
    },
    {
      question: "What if the list is empty or short?",
      answer:
        "Use the rescue directory and choose Arizona. It is the same data, including groups that serve the state from somewhere else and the note when nobody does. Do not add a group from a social post because this page is short.",
    },
    {
      question: "Does a club mean the breeders are approved?",
      answer:
        "No. GRCA does not publish a national list of approved breeders. A member club may offer a puppy referral. The breeder guide is how to read that, and the parent-test article is still hips, elbows, heart, and eyes.",
    },
  ],
  sections: [
    {
      heading: "Rescues based in Arizona",
      paragraphs: [
        "The rescue directory on this site, checked in December 2026, lists 3 groups based in Arizona. A name here is the group already stored in that directory. It is not an endorsement, and it is not a promise the group has a dog today.",
        "Start on the group’s own site. Expect an application. Ask what veterinary care is already done. The adoption article is that process. The CARE article is what affiliation does and does not promise.",
      ],
      bullets: [
        "Rescue A Golden of Arizona — Arizona.",
        "Southern Arizona Golden Retriever Rescue — Southern Arizona.",
        "Arizona Golden Rescue — Arizona.",
      ],

      links: [
        { href: "/golden-retriever-rescues", label: "Rescue directory" },
        { href: "/library/grca-care", label: "GRCA CARE" },
      ],
    },
    {
      heading: "Groups that serve Arizona from elsewhere",
      paragraphs: [
        "1 group based elsewhere says it serves Arizona. Confirm the service area on the group’s site before you apply. A directory line can be narrower than a rumor.",
      ],
      bullets: [
        "Companion Golden Retriever Rescue — serves Arizona, based in Utah",
      ],

      links: [{ href: "/library/adopting-a-golden-retriever", label: "Adopting a Golden" }],
    },
    {
      heading: "Clubs are not rescues",
      paragraphs: [
        "GRCA member clubs recorded for Arizona on this site’s breeder guide, checked December 7, 2026, are below. A club is not a rescue and not a list of approved breeders. The guide links each club’s own site.",
        "If you are buying a puppy, the scam article is the payment-app pattern. A club website and a clearance you can look up are the opposite of that.",
      ],
      bullets: [
        "Palo Verde Golden Retriever Club, Tucson",
        "Valle del Sol Golden Retriever Club, Phoenix",
      ],

      links: [
        { href: "/golden-retriever-breeders", label: "Finding a breeder" },
        { href: "/library/parent-health-tests", label: "Parent health tests" },
      ],
    },
  ],
};
