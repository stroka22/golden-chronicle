import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const howOftenToBathe: LibraryArticle = {
  slug: "how-often-to-bathe",
  title: "How often to bathe a Golden Retriever",
  description:
    "Why the AKC’s companion rhythm is about once a month, when a swim or a mud day changes that, and why the rinse matters more than the soap.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["grooming-and-shedding", "how-often-to-brush", "ear-infections", "shaving-a-golden"],
  sources: [s.akcGrooming, s.akcDoubleCoat],
  faqs: [
    {
      question: "How often should a pet Golden be bathed?",
      answer:
        "The AKC grooming article says companion Goldens benefit from about a monthly bath. Therapy dogs are bathed before visits. Show dogs are groomed before shows. A dog who swims, rolls in something foul, or truly smells gets a bath or at least a freshwater rinse sooner. Monthly is the baseline, not a fine for being early when the dog is dirty.",
    },
    {
      question: "Can I bathe more often?",
      answer:
        "The AKC’s double-coat grooming guidance says bathing too often can strip natural oils and dry the skin. If you need more baths because of allergies or a skin infection, that schedule belongs to your veterinarian, with a shampoo they choose. Do not invent a medicated routine from a store shelf.",
    },
    {
      question: "Do I brush first?",
      answer:
        "Yes. The AKC says always brush before the bath. Loose hair mats when it is wet. Wet the coat to the skin, use a dog shampoo, and rinse twice because a Golden’s coat holds soap. Soap left in the coat itches.",
    },
    {
      question: "What about the ears after a bath or a swim?",
      answer:
        "Dry what you can see. Do not probe the canal. Hanging, coated ears hold moisture, and the ear article is why swimmers see the clinic more often. A freshwater rinse after a pool, lake, or ocean keeps chlorine, salt, and pond debris from sitting on the skin.",
    },
  ],
  sections: [
    {
      heading: "About once a month, unless the dog wrote a different plan",
      paragraphs: [
        "GRCA’s education director, quoted in the AKC’s Golden grooming article, says home companions benefit from a monthly soaking. The same article raises the rate for a reason: therapy visits, the show ring, a swim, or a dog who found something rotten. The number is a rhythm for a clean pet, not a rule against bathing a muddy dog on a Tuesday.",
        "The double-coat article on the AKC site adds the other edge. Bathing too often can deplete skin oils and dry the coat. Shampoo when the dog is dirty or smells, with a dog shampoo, and rinse until you think you are done and then rinse again. If you are bathing weekly because the dog itches, the itch is the problem. The allergy article is the next read, and the veterinarian chooses the shampoo.",
      ],
      links: [
        { href: "/library/golden-retriever-afraid-of-water", label: "Golden Retriever afraid of water" },
        { href: "/library/grooming-and-shedding", label: "Grooming and shedding" },
        { href: "/library/faq-bathing", label: "How often do Goldens need a bath?" },
        { href: "/library/allergies-and-itchy-skin", label: "Allergies and itchy skin" },
      ],
    },
    {
      heading: "The order that keeps the bath from making mats",
      paragraphs: [
        "Brush first. The AKC is explicit. Then wet through to the skin before the shampoo. A Golden’s coat sheds water, so a splash on the back is not a wet undercoat. Talbott, in that article, also mentions a conditioner to cut static. Rinse twice. The double coat holds soap, and leftover soap is an itch. Towel dry. A few minutes of running around, if the dog is safe and not overheated, lets the coat air. A dog dryer, cooler than a human dryer, blown against the lay of the hair and followed by the brush, finishes the job without scorching the coat.",
        "Human shampoo, human conditioner, and a hot human dryer are the three shortcuts that cause the problems people then try to solve with another bath. Use products made for dogs. Keep the dryer moving. If the skin is already broken or the dog has a hot spot, stop and call the clinic before you soak it.",
      ],
      links: [
        { href: "/library/golden-retriever-conditioner", label: "Golden Retriever conditioner" },
        { href: "/library/how-often-to-brush", label: "How often to brush a Golden Retriever" },
        { href: "/library/hot-spots", label: "Hot spots" },
        { href: "/library/best-shampoo-for-golden-retrievers", label: "Best shampoo for Golden Retrievers" },
        { href: "/gear/best-high-velocity-dog-dryers", label: "Owner Consensus: high-velocity dog dryers for Golden Retrievers" },
        { href: "/gear/best-brushes", label: "Best brushes and grooming tools for Golden Retrievers" },
      ],
    },
    {
      heading: "Water the dog did not ask for",
      paragraphs: [
        "Swimming is not a bath. Chlorine, salt, and pond water sit in the undercoat. Rinse with fresh water afterward and dry the ears you can see. The swimming and ear articles are the pair. A dog who swims several times a week may need that rinse every time and a full shampoo less often than you think, unless the coat smells or the veterinarian has a skin plan.",
        "Do not bathe as a treatment for heat. The summer-heat article follows the AVMA: room-temperature towels and a clinic, not a cold plunge. And do not shave the dog because bath day feels endless. The coat you are washing is the coat that should stay. The shaving article is why.",
      ],
      links: [
        { href: "/library/swimming-safety", label: "Swimming safety for Golden Retrievers" },
        { href: "/library/ear-infections", label: "Ear infections in Golden Retrievers" },
        { href: "/library/shaving-a-golden", label: "Why shaving a Golden is not routine care" },
        { href: "/library/summer-heat", label: "Summer heat and Golden Retrievers" },
      ],
    },
  ],
};
