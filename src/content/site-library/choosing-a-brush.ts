import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const choosingABrush: LibraryArticle = {
  slug: "choosing-a-brush",
  title: "Choosing a brush for a Golden",
  description:
    "Why the AKC grooming guidance favors a pin brush that reaches the skin, and why a tool that yanks is the wrong one.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["grooming-and-shedding", "how-often-to-brush", "mats-and-feathering", "shedding-season"],
  sources: [s.akcGrooming],
  faqs: [
    {
      question: "Pin brush or bristle brush?",
      answer:
        "The grooming article, following the AKC’s Golden coat guidance, says a pin brush reaches the coat better than a bristle brush, which tends to skate over the top. You want to see skin in sections. A brush that only shines the outer hair has not done the job.",
    },
    {
      question: "Do I need an undercoat rake?",
      answer:
        "A rake can pull loose undercoat during a blow, and it can also yank. The mat article’s rule still applies: dry yanking breaks hair and teaches the dog that the brush predicts pain. If the tool grabs and the dog leaves, it is the wrong tool or the wrong pressure. A pin brush and a comb will do the weekly job. You do not need a drawer of rakes.",
    },
    {
      question: "How often do I use it?",
      answer:
        "About weekly in ordinary weeks, and daily during a heavy shed, which is the AKC rhythm the coat article quotes. Five minutes on the ears, the collar line, and the backs of the legs beats a monthly battle.",
    },
    {
      question: "What if I hit a mat?",
      answer:
        "Mist, hold the hair between the mat and the skin, and stop if it is tight to the skin. Do not cut it out with scissors. The mat article is that stop. A brush is not a blade.",
    },
  ],
  sections: [
    {
      heading: "The test is whether you can see skin",
      paragraphs: [
        "A Golden’s coat is a dense double coat. The AKC grooming guidance used on this site wants a thorough brush that gets past the outer hair. A pin brush does that better than a bristle brush that skates. Work in the direction the hair grows, then lift a section. If you never see skin, you are polishing the top.",
        "Line the places that mat: behind the ears, the feathering on the chest and the backs of the thighs, under the collar, and the tail. The brush you choose has to fit those spots, not only the broad ribcage. A huge paddle that cannot get behind an ear is the wrong only tool.",
      ],
      links: [
        { href: "/library/grooming-and-shedding", label: "Grooming and shedding" },
        { href: "/library/how-often-to-brush", label: "How often to brush a Golden Retriever" },
      ],
    },
    {
      heading: "Shed season is more brushing, not a harsher tool",
      paragraphs: [
        "During a coat blow the undercoat lets go in clumps. Daily brushing keeps it in the brush instead of the air. A slicker or a rake can help if the dog accepts it and you are not scraping skin. The shedding article is the calendar, which indoor dogs do not always follow. The tool does not change the fact that the coat sheds.",
        "If a tool pulls mats tighter, stop. Spray a light mist, which the grooming article recommends for tangles, and use a comb on the edge of the mat. Yanking is how dogs decide grooming is punishment.",
      ],
      links: [
        { href: "/library/shedding-season", label: "Shedding season and blowing coat" },
        { href: "/library/mats-and-feathering", label: "Mats behind the ears and in the feathering" },
      ],
    },
    {
      heading: "Buy one brush you will use",
      paragraphs: [
        "This page will not name a brand or a price. A pin brush, a metal comb, and the willingness to stop are enough for a companion Golden. Replace a brush when the pins are bent or the cushion is flat. A dirty brush is just redistributing hair.",
        "Puppies learn the tool in short sessions, which is the puppy-coat article. An adult who was never brushed can learn the same way. Let them leave. A groomer can show you one pass behind the ear. That demonstration is worth more than a set sold as “the Golden kit.”",
      ],
      links: [
        { href: "/library/best-dog-grooming-kit-for-golden-retrievers", label: "Best dog grooming kit for a Golden Retriever" },
        { href: "/library/puppy-coat", label: "Puppy coat and the adult coat" },
        { href: "/library/do-goldens-shed", label: "Do Golden Retrievers shed?" },
        { href: "/gear/best-brushes", label: "Best brushes and grooming tools for Golden Retrievers" },
      ],
    },
  ],
};
