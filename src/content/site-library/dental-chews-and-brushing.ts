import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const dentalChewsAndBrushing: LibraryArticle = {
  slug: "dental-chews-and-brushing",
  title: "Dental chews and brushing",
  description:
    "Why the AVMA still calls brushing the home step that matters, and why a hard chew is a broken tooth waiting for a Golden who swallows the rest.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["dental-care", "treats-and-table-scraps", "obesity", "senior-golden-care"],
  sources: [s.avmaDental, s.wsavaTreats],
  faqs: [
    {
      question: "If I give a dental chew every day, can I skip brushing?",
      answer:
        "No. The AVMA calls regular brushing the single most effective thing you can do between professional cleanings. It says to talk with your veterinarian before you rely on a chew, a diet, or a water additive, because a dental claim on a label is not proof of useful work.",
    },
    {
      question: "How hard is too hard?",
      answer:
        "The dental-care article already uses the practical test: if you cannot dent the chew with a fingernail, it can likely crack a tooth. WSAVA says to avoid excessively hard chews such as antlers and hooves, and chews with sharp edges, and that bones, cooked or raw, can cause serious damage.",
    },
    {
      question: "Do chews count as food?",
      answer:
        "Yes. WSAVA counts chews in the treat budget, which should stay at or under about 10 percent of the day’s calories. A chew that is also a large meal is how a dental habit becomes a weight problem. The treats article is that arithmetic.",
    },
    {
      question: "He gulps the end of the chew. Is that fine?",
      answer:
        "No. The AVMA warns that pieces a dog can gulp are a choking and obstruction risk. Stay in the room. Take the chew away when it is small enough to swallow. A Golden who retrieves for a living will try to finish the job in one piece.",
    },
  ],
  sections: [
    {
      heading: "Brushing is the job. The chew is optional.",
      paragraphs: [
        "The dental-care article is the full reason: periodontal disease is the common problem, much of it under the gumline, and by about three years the AVMA says a pet will very likely have some early evidence if nothing is done. Brushing with toothpaste made for dogs, daily if you can and several times a week if that is the real life, is the home step they call most effective. Human toothpaste is not a substitute, because dogs swallow it.",
        "A chew does not go under the gumline the way a brush and a professional cleaning do. If you use one, it is in addition to brushing, chosen with your veterinarian, not instead of the brush or instead of the dental procedure the mouth actually needs.",
      ],
      links: [
        { href: "/library/best-dog-toothpaste-and-toothbrush", label: "Best dog toothpaste and toothbrush" },
        { href: "/library/dental-care", label: "Dental care for a Golden Retriever" },
      ],
    },
    {
      heading: "What a chew is allowed to be",
      paragraphs: [
        "Size it so it cannot be inhaled. Supervise. Remove it when it is a swallowable nub. The fingernail test is the hardness rule already on the dental page. WSAVA is stricter about a category: bones and very hard chews are on the avoid list, including antlers and hooves. “Natural” is not the safety test. A slab fracture is a worse dental problem than the tartar you were trying to polish off.",
        "Calories count. A daily chew can be the treat budget for the whole day, which means the training treats come out of dinner or the dog gains weight. The obesity article is why that is not a side issue in this breed.",
      ],
      links: [
        { href: "/library/treats-and-table-scraps", label: "Treats and table scraps" },
        { href: "/library/obesity", label: "Obesity as a disease" },
      ],
    },
    {
      heading: "When the mouth is already sore",
      paragraphs: [
        "Bad breath, dropping food, chewing on one side, or a broken tooth is an exam, not a new chew. The AVMA wants a veterinarian to look at teeth and gums at least yearly, and sooner for those signs. A senior whose mouth hurts may need the texture of the food changed after that exam. The senior feeding article is that conversation. Do not soften the diet forever and call the tooth solved.",
        "Anesthesia for a dental is a real discussion in an older Golden. It is a discussion with the clinic that has the bloodwork, not a reason to substitute a chew for a cleaning the dog needs.",
      ],
      links: [
        { href: "/library/feeding-a-senior", label: "Feeding a senior Golden" },
        { href: "/library/senior-golden-care", label: "Caring for a senior Golden Retriever" },
      ],
    },
  ],
};
