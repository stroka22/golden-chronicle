import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const whenIsAGoldenASenior: LibraryArticle = {
  slug: "when-is-a-golden-a-senior",
  title: "When a Golden becomes a senior",
  description:
    "Why AAHA will not give you a birthday for “senior,” and how to use the breed’s typical lifespan without pretending every dog ages on that clock.",
  stage: "senior",
  topic: "Senior years",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["senior-golden-care", "golden-retriever-lifespan", "pain-signs", "cognitive-dysfunction"],
  sources: [s.aahaLifeStage, s.aahaSeniorDefined, s.aahaSeniorCare, s.akcLifespan],
  faqs: [
    {
      question: "Is a Golden a senior at seven? At eight?",
      answer:
        "AAHA’s 2019 canine life-stage guidelines, which the 2023 senior-care guidelines repeat, define senior as the last 25 percent of a dog’s estimated lifespan through the end of life. There is no single birthday. The AKC’s typical range for the breed is about 10 to 12 years. Your veterinarian’s estimate for this dog is the one that sets the care plan. A stiff seven-year-old and a hiking nine-year-old can both be telling the truth.",
    },
    {
      question: "Why not use a human-years chart?",
      answer:
        "AAHA’s life-stage task force says not to. It defines stages by age and by characteristics, and it notes that large dogs do not age on the same schedule as small ones. A multiplier that turns every birthday into a human age is not the guideline. Function is: how this dog rises, walks, hears, and thinks compared with last year.",
    },
    {
      question: "What is the difference between senior and end of life?",
      answer:
        "AAHA lists them separately. Senior is the last quarter of the estimated lifespan. End of life is the terminal stage and depends on the diseases that dog actually has. A senior dog can be comfortable for years. Hospice is a later conversation, covered in its own article, when a disease is progressing and the plan shifts toward comfort.",
    },
    {
      question: "What should change when we start using the word?",
      answer:
        "More attention, not a different species. AAHA wants teams to stop treating decline as “just old age.” Weight, pain, teeth, vision, hearing, and behavior get asked about on purpose. The senior-care guide is the household version. The pain and cognitive articles are the two changes people miss.",
    },
  ],
  sections: [
    {
      heading: "AAHA refuses a single age",
      paragraphs: [
        "Families want a number. The 2023 AAHA senior-care guidelines, and the 2019 life-stage guidelines they cite, do not give one. Senior means the last 25 percent of that dog’s estimated lifespan, through the end of life. The estimate depends on breed and size. AAHA says the variation is large enough that it will not print one inclusive age for every mature adult and every senior. A veterinary team guesses a lifespan, often from what is typical for the breed, and then aims prevention at that dog.",
        "The AKC’s public lifespan material puts a Golden Retriever’s typical span at about 10 to 12 years. That is a range, not a contract, and it is not an instruction to declare every Golden a senior on a particular birthday. If a clinician uses a span in that neighborhood, the last quarter is the late part of the life, not the middle. Large dogs generally reach that late part sooner than toy dogs. This site’s life-stage guides start the senior shelf around eight because that is when many families notice the change. AAHA’s point is that the notice matters more than the candle.",
      ],
      links: [
        { href: "/library/golden-retriever-lifespan", label: "Golden Retriever lifespan" },
        { href: "/library/senior-golden-care", label: "Caring for a senior Golden Retriever" },
      ],
    },
    {
      heading: "The stages around the word",
      paragraphs: [
        "AAHA’s 2019 table is worth knowing so “senior” is not the only label. Puppy runs from birth until rapid growth slows, often about 6 to 9 months, later in a large breed. Young adult runs until physical and social maturity, which AAHA says happens in most dogs by 3 to 4 years. Mature adult runs from there until the last 25 percent of the estimated life. Senior is that last quarter. End of life is the terminal stage and depends on the specific disease. The borders fade. AAHA says they do not click on and off.",
        "A Golden at two is not a senior because they are calm one afternoon. A Golden at six with a new limp is not “too young for arthritis” because the chart has not caught up. The pain article is why a limp gets an exam at any age. The life-stage label is for planning vaccines, dental care, and screening. It is not a reason to ignore a change.",
      ],
    },
    {
      heading: "What to watch instead of the birthday",
      paragraphs: [
        "Compare the dog with last spring, the way the senior-care guide suggests. Stairs, the jump into the car, the length of a walk, hearing a cue from the kitchen, finding the water bowl in the dark. Write it down. Memory flattens slow change. AAHA’s senior guidelines exist partly because clients are taught, wrongly, that physical and mental decline is just age and therefore not worth a visit. The guidelines’ line is the opposite. Old age is not a disease. Untreated pain, dental disease, organ change, and cognitive dysfunction are.",
        "Frailty is a word AAHA uses for an older patient with less reserve: smaller insults cause bigger problems. You do not score it at home from an internet quiz. You mention “he doesn’t bounce back from a busy day the way he did” at the exam. That sentence is more useful than a human-years conversion.",
      ],
      links: [
        { href: "/library/pain-signs", label: "Pain signs owners miss" },
        { href: "/library/cognitive-dysfunction", label: "Canine cognitive dysfunction" },
      ],
    },
    {
      heading: "The visit that should start earlier than the crisis",
      paragraphs: [
        "Ask your veterinarian when they want this dog seen as a senior: which bloodwork, which dental plan, how often. Do not wait for the year everyone agrees the dog is old. A dog who is still hiking at nine still needs the teeth checked and the weight honest. A dog who is stiff at seven needs the pain conversation now. The hospice article is not this visit. It is the later one, when a disease is progressing and you are planning comfort and a crisis.",
        "Bring a list. Appetite, water, accidents in the house, staring, nighttime pacing, reluctance to be touched. The cognitive and pain articles tell you why those are not small talk. Your clinic’s answer, after they have examined the dog, outranks a percentage of lifespan calculated in the kitchen.",
      ],
      links: [
        { href: "/library/hospice-care", label: "Hospice care at home" },
        { href: "/knowledge/senior-comfort-and-mobility", label: "Senior comfort and mobility" },
      ],
    },
  ],
};
