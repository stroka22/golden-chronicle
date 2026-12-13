import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const fallShedding: LibraryArticle = {
  slug: "fall-shedding",
  title: "Fall shedding",
  description:
    "The other coat blow: what the AKC means by a heavier shed once or twice a year, and why autumn is not guaranteed.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["shedding-season", "spring-shedding", "how-often-to-brush", "winter-exercise"],
  sources: [s.akcGrooming],
  faqs: [
    {
      question: "Do Goldens shed heavily in the fall?",
      answer:
        "Many do, and the AKC describes a heavier shed once or twice a year on top of moderate shedding all year. Fall is a common second time. Indoor heat and light can move it. Do not treat a quiet October as a broken dog, or a heavy October as the only month that matters.",
    },
    {
      question: "Is fall shedding the winter coat coming in?",
      answer:
        "People say that. The AKC account this site uses is a double coat that sheds moderately all year and blows undercoat once or twice a year. The undercoat loosens in clumps. The outer coat is the jacket you do not shave off “to help the new coat.” The winter article is why that jacket is insulation.",
    },
    {
      question: "How do I keep up?",
      answer:
        "Daily pin-brushing during the blow, to the skin, especially behind the ears, in the feathering, under the collar, and in the tail. The spring article is the same method in the other season. A rake that yanks is the wrong help. The brush article is the tool.",
    },
    {
      question: "We already shed in the spring. Is a fall blow extra?",
      answer:
        "“Once or twice a year” allows both. Two blows are not a disease. Bald spots, odor, and itch that wrecks sleep are not a second season. Call if the skin looks wrong under the loose hair.",
    },
  ],
  sections: [
    {
      heading: "The second blow, if you get one",
      paragraphs: [
        "The shedding-season article is the AKC line: moderate shedding through the year, and a heavier shed once or twice a year. Fall is when households notice the second one, as the light changes and the heat comes on. Some Goldens blow then. Some blew in late summer. Some who live in steady indoor climate do not read the equinox. Brush what is loose. Do not wait for a date.",
        "Clumps of undercoat are the blow. The spring article describes the same hair. This page exists because people search the season they are standing in.",
      ],
      links: [
        { href: "/library/shedding-season", label: "Shedding season and blowing coat" },
        { href: "/library/spring-shedding", label: "Spring shedding" },
      ],
    },
    {
      heading: "Brush before the winter mats",
      paragraphs: [
        "A coat that goes into cold weather full of loose undercoat mats when it gets wet. Daily brushing during the blow, with a pin brush that reaches the skin, is the AKC rhythm the grooming pages use. The ears, feathering, collar line, and tail are the places that felt first. Do that before you add sweaters, boots, or a long wet walk.",
        "Do not shave to “reset” the fall coat. The ASPCA’s winter guidance, used on the cold-exercise page, says the coat is insulation. The shaving article is the same refusal in summer. A tidy of feet so ice has less to hold is the paw article. A naked back is not.",
      ],
      links: [
        { href: "/library/how-often-to-brush", label: "How often to brush a Golden Retriever" },
        { href: "/library/winter-exercise", label: "Cold-weather exercise" },
        { href: "/library/shaving-a-golden", label: "Why shaving a Golden is not routine care" },
        { href: "/gear/best-brushes", label: "Best brushes and grooming tools for Golden Retrievers" },
      ],
    },
    {
      heading: "When fall hair is not the season",
      paragraphs: [
        "Itch, redness, a yeasty smell, or hair loss down to skin is the allergy and skin articles, not October. A senior who is also drinking more or losing weight needs the veterinary list in the senior-care article, not another brush. Shedding and illness can happen in the same month. Look at the skin while you are already there.",
        "Puppies changing from puppy coat to adult coat can look like a fall blow even in the wrong month. The puppy-coat article is that change. An adult blow is undercoat. They are not the same project, and both want a gentle brush rather than a shave.",
      ],
      links: [
        { href: "/library/allergies-and-itchy-skin", label: "Allergies and itchy skin" },
        { href: "/library/puppy-coat", label: "Puppy coat and the adult coat" },
      ],
    },
  ],
};
