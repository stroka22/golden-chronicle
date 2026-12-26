import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const doGoldensSmell: LibraryArticle = {
  slug: "do-goldens-smell",
  heroImage: {
    src: "/images/articles/golden-retriever-fresh-bath-towel-coat.webp",
    alt: "A happy Golden Retriever wrapped in a cream cotton towel after a fresh bath in a sunlit mudroom",
    caption: "A freshly bathed Golden wrapped in a warm towel.",
  },
  title: "Do Golden Retrievers smell?",
  description:
    "A clean Golden still smells like a dog. When an odor is the coat, the ears, the mouth, or a bath that never dried.",
  metaTitle: "Do Golden Retrievers Smell? Causes & Fixes · Golden Chronicle",
  metaDescription:
    "Yes, Golden Retrievers smell like dogs. A damp double coat, ears, teeth, or anal glands can make it stronger. When odor is normal, and when to call a vet.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-25",
  related: ["how-often-to-bathe", "ear-infections", "dental-care", "grooming-and-shedding"],
  sources: [s.akcGrooming, s.akcDoubleCoat],
  faqs: [
    {
      question: "Is the breed supposed to be odorless?",
      answer:
        "No. No source used here calls any breed odor-free. A Golden has a double coat that sheds and holds water. Regular brushing and a bath when the dog is dirty are the AKC grooming habits. Perfume is not one of them.",
    },
    {
      question: "Why does the smell come back a day after a bath?",
      answer:
        "Often the coat was not dried, especially the feathering and the ears, or the smell was never the coat. Ears, teeth, skin folds, and a rolled-in compost pile are the usual leftovers. Bathing daily to chase a medical odor will dry the skin and miss the cause.",
    },
    {
      question: "Does a fishy smell mean the anal glands?",
      answer:
        "It can. It can also be an ear or a dental problem. The anal-gland article is why you do not express glands from a blog because the room smells. Call the clinic if the odor is new and strong.",
    },
  ],
  sections: [
    {
      heading: "Dog, not detergent",
      paragraphs: [
        "The AKC’s grooming guidance for a Golden is a weekly brush, more often when the coat is blowing, and a bath with a dog shampoo when the dog needs one. That routine manages dirt and loose hair. It does not produce a scentless animal. If an ad promised a Golden who does not smell, it was selling a wish.",
        "A wet double coat holds odor. Dry the dog down to the skin after swimming or a bath. The shaving article explains why cutting the coat off is not the shortcut.",
        "Before buying a stronger shampoo, part the coat and smell the skin, then check the ears, the mouth, and the rear. A dog who rolled in something, or who came in wet and stayed damp underneath, is a different problem from a clean, dry Golden whose odor keeps coming back. The second one belongs with the clinic.",
      ],
      links: [
        { href: "/library/how-often-to-bathe", label: "Bathing" },
        { href: "/library/grooming-and-shedding", label: "Grooming and shedding" },
      ],
    },
    {
      heading: "Smell that belongs to a veterinarian",
      paragraphs: [
        "A yeasty or sweet ear, a rotten mouth, or a dog who smells fine except when they sit down is not a shampoo problem. The ear, dental, and anal-gland articles are those three. Skin that is red and smelly is the hot-spot and pyoderma pages.",
        "Do not pour peroxide, alcohol, or a human acne product into an ear or onto a stain to “fix the smell.” The deskunking page is the same refusal for a skunk.",
      ],
      links: [
        { href: "/library/ear-infections", label: "Ear infections" },
        { href: "/library/dental-care", label: "Dental care" },
        { href: "/library/anal-glands", label: "Anal glands" },
      ],
    },
    {
      heading: "What not to add to the coat",
      paragraphs: [
        "Cologne, essential oils, and “dog perfume” are not grooming. Some of them irritate skin and a few are outright hazards. If you cannot name the product to your veterinarian, do not put it on the dog.",
        "A Golden who rolls in something dead needs a bath, not a diagnosis. A Golden who smells when they have been clean and dry needs the clinic.",
      ],
      links: [
        { href: "/library/deskunking", label: "Skunks and mud" },
        { href: "/gear/best-high-velocity-dog-dryers", label: "Owner Consensus: high-velocity dog dryers for Golden Retrievers" },
      ],
    },
  ],
};
