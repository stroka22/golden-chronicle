import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const bonesAndChews: LibraryArticle = {
  slug: "bones-and-chews",
  title: "Bones, antlers, and broken teeth",
  description:
    "Why WSAVA says to avoid bones and very hard chews, and why the AVMA still wants a brush instead of an antler.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["dental-chews-and-brushing", "dental-care", "treats-and-table-scraps", "counter-surfing"],
  sources: [s.wsavaTreats, s.avmaDental],
  faqs: [
    {
      question: "Are raw bones safer than cooked bones?",
      answer:
        "WSAVA says cooked and raw bones can cause serious damage. A raw label is not the safety test. Splinters, obstructions, and broken teeth happen with both. This page will not name a bone that is fine for a Golden.",
    },
    {
      question: "What about antlers and hooves?",
      answer:
        "WSAVA says to avoid very hard chews such as antlers and hooves, and chews with sharp edges. The dental article’s practical test matches that warning: if you cannot dent it with a fingernail, it can likely crack a tooth. A slab fracture is a worse dental problem than the tartar you were trying to scrape off.",
    },
    {
      question: "He has always chewed them and been fine.",
      answer:
        "That is luck so far, not a study. A Golden who retrieves will also try to finish a chew in one swallow. The AVMA warns that pieces a dog can gulp are a choking and obstruction risk. Stay in the room. Take the chew away when it is small enough to swallow.",
    },
    {
      question: "If I skip bones, how do I clean the teeth?",
      answer:
        "Brush. The AVMA calls regular brushing the single most effective thing you can do between professional cleanings, and it says to talk with your veterinarian before you rely on a chew, a diet, or a water additive. A chew is optional. It is not a cleaning.",
    },
  ],
  sections: [
    {
      heading: "Hard is the problem",
      paragraphs: [
        "The World Small Animal Veterinary Association’s treat guidance says bones, cooked or raw, can cause serious damage, and that excessively hard chews such as antlers and hooves, and chews with sharp edges, should be avoided. That is the rule for this page. “Natural,” “long-lasting,” and “he likes it” are not exceptions.",
        "The AVMA’s dental advice is the other half. A chew that breaks teeth is a bad trade. Pieces that can be gulped are a choking and obstruction risk, which is a particular talent in a breed that swallows first. Antlers, hooves, and some nylon bones show up in the dental article as causes of slab fractures. If you cannot dent the object with a fingernail, do not hand it to the dog.",
      ],
      links: [
        { href: "/library/best-chew-toys-for-golden-retrievers", label: "Best chew toys for Golden Retrievers" },
        { href: "/library/dental-care", label: "Dental care for a Golden Retriever" },
        { href: "/library/dental-chews-and-brushing", label: "Dental chews and brushing" },
      ],
    },
    {
      heading: "A chew is also food",
      paragraphs: [
        "WSAVA counts chews, supplements, and the food you hide a pill in as treats. They should stay at or under about 10 percent of the day’s calories and should not replace the meal. One impressive chew can be the whole budget. The treats article is that arithmetic. A Golden does not get a second dinner because the chew was labeled dental.",
        "Raw animal chews add the pathogen question the raw-diet article already covers. Cooked bones add splinters. Neither version is the brushing the AVMA wants. If the dog is on a food your veterinarian prescribed, ask before a grocery chew undoes it.",
      ],
      links: [
        { href: "/library/treats-and-table-scraps", label: "Treats and table scraps" },
        { href: "/library/raw-diets", label: "Raw diets" },
        { href: "/library/best-toys-for-golden-retrievers", label: "Best toys for Golden Retrievers" },
      ],
    },
    {
      heading: "When the chew already went wrong",
      paragraphs: [
        "A broken tooth, bleeding from the mouth, pawing at the face, or a dog who suddenly drops food is an exam. Do not buy a softer chew and call it treated. The AVMA wants a veterinarian to look at teeth and gums, and sooner for those signs. A piece that was swallowed and is now vomiting or a painful belly is the urgent vomiting article, not a wait.",
        "Puppies are not the exception. The dental article says adult teeth are in place well before the dog looks finished growing, and that you take away anything you would worry about if a piece broke off. Offer a chew your veterinarian is comfortable with, and stay while it lasts.",
      ],
      links: [
        { href: "/library/vomiting-and-diarrhea", label: "Vomiting and diarrhea: when it is urgent" },
        { href: "/library/puppy-naps", label: "Sleep and overtired puppies" },
        {
          href: "/library/golden-retriever-destructive-chewing",
          label: "Golden Retriever chewing everything",
        },
      ],
    },
  ],
};
