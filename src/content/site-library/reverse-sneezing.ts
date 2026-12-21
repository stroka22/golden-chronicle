import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const reverseSneezing: LibraryArticle = {
  slug: "reverse-sneezing",
  title: "Reverse sneezing",
  description:
    "What VCA says a reverse sneeze looks like, why an occasional episode is usually not an emergency, and when to call.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["collapse-emergencies", "chronic-ear-disease", "foxtails", "wellness-visit-checklist"],
  sources: [s.vcaReverseSneeze],
  faqs: [
    {
      question: "Is reverse sneezing a Golden Retriever problem?",
      answer:
        "VCA says smaller dogs and flat-faced breeds tend to be more affected. A Golden is neither. A Golden can still have an episode. Breed is not the diagnosis.",
    },
    {
      question: "Should I stick my fingers down the throat?",
      answer:
        "No. VCA describes the episode as the dog pulling air in, standing still, and extending the head and neck, usually for seconds to a minute. It suggests a calm stroke of the neck or head, or offering something to lick or drink so the dog swallows. Do not grab the tongue.",
    },
    {
      question: "When is it not a reverse sneeze?",
      answer:
        "If the dog is not normal before and after, if the gums look pale, if the belly swells, or if the dog collapses, that is the collapse article, not a snort. A foxtail in the nose is also a different emergency.",
    },
  ],
  sections: [
    {
      heading: "What VCA says it is",
      paragraphs: [
        "VCA Animal Hospitals describes reverse sneezing, also called paroxysmal respiration, as a dog rapidly pulling air in through the nose. A regular sneeze pushes air out. The dog makes a loud snorting sound, stands still, extends the head and neck, and takes repeated forceful breaths inward. Most episodes last from a few seconds to a minute. The dog is typically normal before and after.",
        "VCA says occasional episodes are usually harmless, and that it is very rare for a dog to be harmed during the attack. Alarming is not the same word as dangerous. Film a short clip if you can do it without wrestling the dog. The veterinarian can tell a snort from a cough better from a video than from a description.",
      ],
    },
    {
      heading: "Causes they will and will not name",
      paragraphs: [
        "VCA says the exact cause is often unknown. Irritation of the nose, sinuses, or the back of the throat can trigger an episode. The list of possibles includes nasal mites, secretions, foreign bodies such as seeds or grasses, pollen, allergies, smoke, odors, masses, or an elongated soft palate.",
        "That list is why “it is just a Golden thing” is a bad sentence. A grass awn does not announce itself as a harmless snort. The foxtail article is the summer version of a foreign body.",
      ],
      links: [{ href: "/library/foxtails", label: "Foxtails" }],
    },
    {
      heading: "What to do, and what the clinic still checks",
      paragraphs: [
        "VCA says most cases need no medicine. During an episode, gently stroke the neck or head, or offer a lick or a drink. The episode usually ends on its own. Do not start an antihistamine from a human cabinet because a webpage listed the category. If the veterinarian prescribes something, that is their plan.",
        "Diagnosis, VCA says, is history and signs, after other causes are ruled out: infection, collapsing trachea, nasal tumors or polyps, and foreign bodies. Blood tests, allergy tests, or radiographs are sometimes used. Call if episodes are new, are getting longer, or the dog is not himself between them.",
      ],
      links: [
        { href: "/library/golden-retriever-gagging", label: "Golden Retriever gagging" },
        { href: "/library/collapse-emergencies", label: "Collapse" },
        { href: "/library/wellness-visit-checklist", label: "The wellness visit" },
      ],
    },
  ],
};
