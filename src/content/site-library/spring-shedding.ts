import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const springShedding: LibraryArticle = {
  slug: "spring-shedding",
  title: "Spring shedding",
  description:
    "Why a Golden’s heavy shed is often blamed on spring, and what the AKC actually says about a coat that blows once or twice a year.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["shedding-season", "fall-shedding", "how-often-to-brush", "do-goldens-shed"],
  sources: [s.akcGrooming],
  faqs: [
    {
      question: "Do Goldens blow their coat every spring?",
      answer:
        "Not on a promise. The AKC grooming guidance, quoting GRCA education, describes moderate shedding all year and a heavier shed once or twice a year. Indoor light, heat, and hormones can move the timing. Spring is when many people notice it. It is not a contract.",
    },
    {
      question: "What should I do when the undercoat lets go?",
      answer:
        "Brush daily with a pin brush during the heavy shed, which is the AKC rhythm the coat article uses. Work to the skin. The ears, feathering, collar, and tail mat first. A weekly brush in a blow is how the house fills up.",
    },
    {
      question: "Will a bath start the shed?",
      answer:
        "A bath loosens hair you then have to brush out. Brush before the bath. Wet loose hair mats tighter. The bathing article is the rinse. A bath is not a cure for shedding, and shaving is not spring care.",
    },
    {
      question: "The shed looks patchy. Is that normal?",
      answer:
        "Clumps of undercoat can look dramatic and still be a blow. Bald skin, a yeasty smell, redness, or scratching that interrupts sleep is not a season. Call. The grooming article separates a coat blow from skin disease.",
    },
  ],
  sections: [
    {
      heading: "Spring is a common time, not the only time",
      paragraphs: [
        "People search “spring shedding” because the sofa explodes when the light changes. The AKC’s account, used throughout the grooming pages, is moderate hair all year and a heavier shed once or twice a year, sometimes called blowing coat. A house with air conditioning and central heat may not follow a neat spring-and-fall calendar. The shedding-season article is that full picture. This page is the spring search.",
        "The undercoat loosens in clumps. Guard hair is not supposed to dump the same way. You will see it on the brush, the baseboards, and dark clothes. That is the coat working. It is not a failure of brushing you skipped in February, though skipping the brush makes the week worse.",
      ],
      links: [
        { href: "/library/shedding-season", label: "Shedding season and blowing coat" },
        { href: "/library/do-goldens-shed", label: "Do Golden Retrievers shed?" },
      ],
    },
    {
      heading: "Daily, to the skin",
      paragraphs: [
        "During the blow, daily brushing is the AKC rhythm the coat article quotes. A pin brush reaches past the outer coat better than a bristle brush that skates. Lift sections so you see skin. Five focused minutes on the ears, the collar line, and the backs of the legs beat a Sunday marathon you dread.",
        "The fall article is the other time people expect a blow. If your dog blows in March and again in October, that matches “once or twice a year.” If your dog blows in June because the house is a certain temperature, that also matches the indoor-calendar warning. Brush the dog you have.",
      ],
      links: [
        { href: "/library/how-often-to-brush", label: "How often to brush a Golden Retriever" },
        { href: "/library/fall-shedding", label: "Fall shedding" },
        { href: "/library/choosing-a-brush", label: "Choosing a brush for a Golden" },
        { href: "/gear/best-brushes", label: "Best brushes and grooming tools for Golden Retrievers" },
      ],
    },
    {
      heading: "What spring shedding is not",
      paragraphs: [
        "It is not a reason to shave. The shaving article is the double coat you would be removing, including the insulation you still want. It is not a reason to buy a whitening shampoo for a pale dog. It is not bald patches or a smell. Those are a veterinary visit.",
        "A puppy’s coat change can look like a messy shed and is the puppy-coat article, not the adult blow. An intact female’s hormones can shift timing. Write down when it happened if you are trying to predict next year. The prediction will still be approximate.",
      ],
      links: [
        { href: "/library/shaving-a-golden", label: "Why shaving a Golden is not routine care" },
        { href: "/library/puppy-coat", label: "Puppy coat and the adult coat" },
      ],
    },
  ],
};
