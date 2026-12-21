import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const professionalGrooming: LibraryArticle = {
  slug: "professional-grooming",
  title: "Professional grooming, what to ask for",
  description:
    "How to send a Golden to a groomer without coming home shaved, and what a groomer’s note about skin or soreness is for.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["grooming-and-shedding", "shaving-a-golden", "nail-trims", "ear-hair"],
  sources: [s.akcGrooming],
  faqs: [
    {
      question: "Should a groomer shave a Golden?",
      answer:
        "Not for shedding or for heat. The grooming article, from the AKC’s coat guidance, says the outer coat is the jacket and a shaved double coat often grows back patchy. Tell the groomer you want the coat preserved, not clipped short. A veterinarian can order a clip for a medical mat or a skin treatment. That is a medical decision. A summer shave for convenience is not.",
    },
    {
      question: "What should they do instead?",
      answer:
        "A bath with a dog shampoo, a rinse that actually leaves, a brush that reaches the skin, nails, and the hair between the pads level with the pad. Feet, the sanitary area, and wispy hair under the ears can be tidied. That is a trim. It is not a shaved torso. The nail, paw, and ear-hair articles are the details worth saying out loud.",
    },
    {
      question: "Do I still have to brush at home?",
      answer:
        "Yes. The AKC rhythm this site uses is about weekly, daily in a heavy shed. A groomer cannot undo six weeks of mats in a way that is kind if the coat is felted to the skin. Brush the ears, the feathering, the collar, and the tail between visits.",
    },
    {
      question: "The groomer said the dog flinched. Now what?",
      answer:
        "Call your veterinarian and repeat what they saw: skin, a lump, a hip, an ear. The grooming article says that report is a reason to make the appointment. You do not have to diagnose it. You do have to pass it on.",
    },
  ],
  sections: [
    {
      heading: "Say Golden, and say what not to do",
      paragraphs: [
        "A groomer who mostly sees dogs that are clipped short may treat a Golden the same way unless you say otherwise. The sentence to use is the one in the coat article: this is a double coat, preserve it, do not clip the body. Bath, brush, nails, pads, and a tidy of feet and sanitary hair. Show them a photo of a Golden in coat if you need a picture. “Just a trim” is how people come home with a different dog.",
        "The AKC grooming guidance is a pin brush that reaches the skin, a bath about monthly for a companion dog unless the dog is dirty or swims, and nails that do not click. You can do some of that at home and hire the rest. The division of labor is fine. The shaved coat is not.",
      ],
      links: [
        { href: "/library/golden-retriever-haircut", label: "Golden Retriever haircut styles" },
        { href: "/library/grooming-and-shedding", label: "Grooming and shedding" },
        { href: "/library/shaving-a-golden", label: "Why shaving a Golden is not routine care" },
      ],
    },
    {
      heading: "What to mention before they start",
      paragraphs: [
        "Ears: do not pluck the canal unless a veterinarian has asked for it. The ear-hair article is that limit. Nails: a little at a time if the dog is new to it. Mats tight to the skin: stop and ask, do not scissor against the skin. The mat article is why. Tell them about a sore hip, a lump you are watching, or a fear of dryers. A note is kinder than a surprise.",
        "Ask them to show you one thing, such as how they hold a foot or how they check behind the ears. The coat article calls grooming information. A comment about irritated skin or a flinch is a veterinary reason, not a sales pitch for a medicated shampoo you did not ask your vet about.",
      ],
      links: [
        { href: "/library/ear-hair", label: "Ear hair and whether to pluck" },
        { href: "/library/nail-trims", label: "Nail trims" },
        { href: "/library/mats-and-feathering", label: "Mats behind the ears and in the feathering" },
      ],
    },
    {
      heading: "Between appointments",
      paragraphs: [
        "Brush weekly, or daily when the undercoat is blowing. Brush before any bath, including the one at the shop if the coat is already tangled, or warn them. Wet loose hair mats tighter. A dog who swims needs a freshwater rinse at home so the groomer is not the only person dealing with the lake.",
        "If the dog comes home sore, shaved in a patch you did not approve, or afraid of the door, say so before the next visit. You can change groomers. You cannot unclip a coat. Regrowth is the shaving article, and it is often uneven.",
      ],
      links: [
        { href: "/library/how-often-to-brush", label: "How often to brush a Golden Retriever" },
        { href: "/library/how-often-to-bathe", label: "How often to bathe a Golden Retriever" },
        { href: "/library/paw-care", label: "Paw care and pad cracks" },
        { href: "/library/best-muzzle-for-golden-retriever", label: "Best muzzle for a Golden Retriever" },
      ],
    },
  ],
};
