import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const lifeStages: LibraryArticle = {
  slug: "life-stages",
  title: "Puppy, adolescent, adult, senior",
  description:
    "The age bands this site uses to file articles, and the AAHA definition of senior that is not a single birthday.",
  metaTitle: "Dog Life Stages: Puppy, Adult & Senior Ages · Golden Chronicle",
  metaDescription:
    "At what age is a dog an adult, and when is it a senior? The puppy, adolescent, adult, and senior age bands used here, and AAHA’s definition of senior.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["when-is-a-golden-a-senior", "when-full-grown", "when-do-goldens-calm-down", "exercise-by-age"],
  sources: [s.aahaLifeStage, s.aahaSeniorCare, s.akcLifespan, s.akcAdolescent],
  faqs: [
    {
      question: "When is a Golden a senior on this site?",
      answer:
        "The library label says about eight years and on, so you can find the senior articles. That is a filing band. AAHA’s life-stage guidelines, repeated in the 2023 senior-care guidelines, define senior as the last 25 percent of a dog’s estimated lifespan through the end of life. There is no single birthday. The AKC’s typical range for the breed is about 10 to 12 years. Your veterinarian’s estimate for this dog sets the care plan.",
    },
    {
      question: "Is adolescence a separate medical stage?",
      answer:
        "Not in AAHA’s senior math, and not as a library stage of its own. The AKC’s adolescent page says the stretch is individual, often from about eight months toward two years, and that it does not switch on overnight. The calm-down article quotes a second range, 5 months through 18 months, that some dogs skip. Behavior and growth plates are not the same clock.",
    },
    {
      question: "When is the dog full grown?",
      answer:
        "The full-grown article keeps three clocks apart: growth plates often around 16 to 18 months in large dogs, fill-out of the body after height, and GRCA’s “about two years” for breeding maturity. None of those is the day the dog becomes calm.",
    },
    {
      question: "Should I use a human-years chart?",
      answer:
        "AAHA’s life-stage task force says not to. Large dogs do not age on the same schedule as small ones. Function is the measure: how this dog rises, walks, hears, and thinks compared with last year.",
    },
  ],
  sections: [
    {
      heading: "Labels for finding articles, and a clinical definition",
      paragraphs: [
        "This library files Golden articles as puppy, adult, or senior so a reader can browse. The senior label on those pages is about eight years and on. That is not a diagnosis, and it is not AAHA’s definition. AAHA’s 2019 canine life-stage guidelines, which the 2023 senior-care guidelines repeat, define senior as the last 25 percent of estimated lifespan through the end of life. The senior article on this site already says the AKC’s typical range for the breed is about 10 to 12 years, and that a stiff seven-year-old and a hiking nine-year-old can both be telling the truth.",
        "End of life, in those same guidelines, is a later stage that depends on the disease the dog actually has. A senior can be comfortable for years. Hospice is its own article when the plan shifts to comfort.",
      ],
      links: [
        { href: "/library/when-is-a-golden-a-senior", label: "When a Golden becomes a senior" },
        { href: "/library/golden-retriever-lifespan", label: "How long do Golden Retrievers live?" },
        { href: "/library/hospice-care", label: "Hospice questions" },
      ],
    },
    {
      heading: "Puppy and the teenage stretch",
      paragraphs: [
        "Puppy, on this site, means the growing dog: vaccines, housetraining, short exercise, and a body that is not finished. The full-grown article is why “looks big” is not a jogging clearance. Growth plates in large dogs often fuse around 16 to 18 months. Ask your veterinarian before repetitive running and jumping.",
        "Adolescence is the AKC’s word for the months when dogs seem to forget what they were taught. Often from about eight months toward two years. Another AKC article puts a defiant phase from 5 months through 18 months and says some dogs skip it. The calm-down article is that behavior. It is not a library stage, and it is not the same day the bones finish.",
      ],
      links: [
        { href: "/library/when-full-grown", label: "When is a Golden full grown?" },
        { href: "/library/when-do-goldens-calm-down", label: "When do Goldens calm down?" },
        { href: "/library/exercise-by-age", label: "Daily exercise by age" },
      ],
    },
    {
      heading: "Adult is the long middle",
      paragraphs: [
        "The adult years are the ones the exercise and feeding articles describe as a week you repeat: real outings, a lean body, teeth, ears, and a veterinarian who sees the dog while it is mostly well. Nothing magical happens at age two except that breeding maturity and final orthopedic numbers, in GRCA’s code, generally wait until about then. A pet does not become low-maintenance on that birthday.",
        "Use the bands to find a page. Use the dog in front of you, and your veterinarian, to decide what the year needs. A chart that turns every birthday into a human age is the thing AAHA tells clinicians not to use.",
      ],
      links: [
        { href: "/library/exercise-needs", label: "Exercise needs through a Golden’s life" },
        { href: "/library/wellness-visit-checklist", label: "How to use a wellness visit" },
      ],
    },
  ],
};
