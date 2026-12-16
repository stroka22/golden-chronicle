import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const foxtails: LibraryArticle = {
  slug: "foxtails",
  title: "Foxtails and grass awns",
  description:
    "Why UC Davis says a foxtail cannot back out on its own, where they enter a Golden, and why a sudden sneeze or headshake after a dry-grass walk is a same-day call.",
  stage: "all",
  topic: "Safety",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["ear-infections", "puppy-limping", "summer-heat", "grooming-and-shedding"],
  sources: [s.ucdavisFoxtails],
  faqs: [
    {
      question: "What is a foxtail?",
      answer:
        "UC Davis describes foxtails as spiked seed heads on some grasses. The shape is built to burrow into soil. In a dog, that same shape moves inward and does not reverse. They are especially dangerous once they have dried and hardened, often in summer, and cases are seen in other months in warm climates.",
    },
    {
      question: "Where do they go?",
      answer:
        "Most often the nose, mouth, ears, and eyes. They also pierce skin. A limp, a sudden headshake, sneezing that will not stop, or a dog who will not stop licking one spot after a walk in dry grass belongs on that list. Signs also fit other diseases, so the history of the walk matters.",
    },
    {
      question: "Can I pull it out?",
      answer:
        "UC Davis says a foxtail that is easy to reach can come out with tweezers, and that you must get the whole seed. Leftover pieces still migrate. If the area is red, swollen, or you are not sure you got it all, call. Embedded foxtails are a veterinary removal, not a soak.",
    },
    {
      question: "Will it dissolve?",
      answer:
        "No. UC Davis says the only treatment is removal. The deeper it goes, the more likely surgery is needed to find it. Early is easier.",
    },
  ],
  sections: [
    {
      heading: "A seed that only travels one direction",
      paragraphs: [
        "Foxtails are spiked seed clusters on certain weeds and wild grasses. UC Davis names foxtail grasses, barley, and millets in Northern California, on trails, roadsides, yards, and fields. The problem is not limited to one state. Anywhere those grasses dry out, a Golden’s feathering is a collection net. The seed is barbed. Once it is in tissue it cannot back out. Over time it can migrate, and UC Davis says that migration can reach lungs, brain, and other organs. That is the reason a “little grass thing” in the toe is not a wait-and-see.",
        "Dogs are affected more often than cats in that account. Short-coated dogs are not safe, and a Golden’s coat hides the seed against the skin until it is already in.",
      ],
    },
    {
      heading: "The signs depend on the door it used",
      paragraphs: [
        "Nose or throat: sneezing, snorting, nasal discharge, gagging, pawing at the head. Ear: headshaking and a head tilt, which owners file under the ear-infection article. Paw: a limp and licking. Eye: blinking and swelling. UC Davis says those signs also belong to other diseases, so the walk you took matters. Tell the clinic you were in dry grass.",
        "If infection follows, the dog may be tired, feverish, swollen, or off food. Abscesses and open sores happen. Do not start a leftover antibiotic and hope the seed dissolves. It will not.",
      ],
      links: [
        { href: "/library/ear-infections", label: "Ear infections in Golden Retrievers" },
        { href: "/library/puppy-limping", label: "Limping in a Golden puppy" },
      ],
    },
    {
      heading: "Prevention is the path, and the check after it",
      paragraphs: [
        "UC Davis’s prevention is to keep the dog out of the grass that grows them. That means a leash on the weedy trail, a yard that is mowed before it goes to seed, and a check when you get home. Part the coat between the toes, in the ears you can see, in the armpits, and in the feathering. The brushing article is a good excuse for the same search. If you find a seed on the surface, remove the whole thing. If the dog is already sneezing or limping, you are past the tweezer stage.",
        "Summer is the dangerous season in that account, and it is also the heat article’s season. A long coat is not a reason to skip the check, and it is not a reason to shave the dog. The shaving article stands. A foxtail in a clipped dog still migrates.",
      ],
      links: [
        { href: "/library/grooming-and-shedding", label: "Grooming and shedding" },
        { href: "/library/summer-heat", label: "Summer heat and Golden Retrievers" },
        { href: "/library/shaving-a-golden", label: "Why shaving a Golden is not routine care" },
        {
          href: "/library/golden-retriever-eating-grass",
          label: "Golden Retriever eating grass",
        },
      ],
    },
  ],
};
