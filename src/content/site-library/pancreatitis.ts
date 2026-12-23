import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const pancreatitis: LibraryArticle = {
  slug: "pancreatitis",
  title: "Pancreatitis in dogs",
  description:
    "Why Merck treats a fatty stolen meal as a risk, not a cause you can prove from the kitchen, and why a fast is not a home treatment.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["holiday-foods", "vomiting-and-diarrhea", "obesity", "common-poisons"],
  sources: [s.merckPancreatitis],
  faqs: [
    {
      question: "Are Goldens a high-risk breed?",
      answer:
        "Merck’s list of breeds with a higher prevalence does not include Golden Retrievers. It names Miniature Schnauzers, Yorkshire Terriers, Cocker Spaniels, Dachshunds, Poodles, and sled dogs, among others. A Golden can still get pancreatitis. Not being on the list is not a free pass for table scraps.",
    },
    {
      question: "What does a severe case look like?",
      answer:
        "Merck lists loss of appetite, vomiting, weakness, abdominal pain, dehydration, and diarrhea. Milder disease may be only a poor appetite, lethargy, and diarrhea, or no obvious sign. You will not grade it at home. Vomiting plus a painful belly is a same-day call.",
    },
    {
      question: "Should I withhold food for a few days?",
      answer:
        "Merck says resting the pancreas by withholding food and water for three to four days is only recommended when the dog is vomiting uncontrollably. That is hospital care, with fluids, not a bowl you remove and a dog you watch. Do not start a fast because a website said the pancreas needs a rest.",
    },
    {
      question: "Is a low-fat diet the cure?",
      answer:
        "In mild cases, Merck says dogs are usually switched to a low-fat diet and low-fat treats, and that underlying risks should be treated. Which food, and for how long, is the veterinarian’s instruction after they have decided this is pancreatitis. A grocery “low fat” bag chosen the night of the vomiting is not that plan.",
    },
  ],
  sections: [
    {
      heading: "The pancreas starts digesting itself",
      paragraphs: [
        "Merck calls pancreatitis the most common disease of the exocrine pancreas in dogs. It can be brief or lasting, and either form can be severe. For most cases no specific cause is found. Eating trash, a large amount of table scraps, or other inappropriate food is believed to be a common risk in dogs. Trauma, some drugs, high blood triglycerides, and excess adrenal hormone are also on that list. “Believed” is Merck’s word. A stolen ham is a clue for the history. It is not proof you can make without the clinic.",
        "The holiday-foods article is the plate. The poisons article is the foods that are toxic even in a small bite. Pancreatitis is the inflammatory illness that can follow a rich meal and can also appear when the meal was boring. Both still get a call if the dog is vomiting and painful.",
      ],
      links: [
        { href: "/library/holiday-foods", label: "Holiday foods" },
        { href: "/library/common-poisons", label: "Chocolate, xylitol, and other poisons" },
      ],
    },
    {
      heading: "How it is named, and how sick dogs are treated",
      paragraphs: [
        "Merck says the history, especially a dietary indiscretion, plus vomiting and abdominal pain, may suggest the diagnosis. Blood tests, radiographs, ultrasound, or biopsies confirm it. Treatment is supportive care. Hospitalization may be required. Early care helps prevent complications. Anti-nausea medicine and pain medicine are typical, because the dog is assumed to hurt. Severely ill dogs get intravenous fluids. The outlook in mild cases is good. In severe cases it is uncertain, and it is poor if organs fail.",
        "That is a description of a hospital plan. It is not a shopping list. The vomiting article is the line between one episode and a dog who needs to be in the car.",
      ],
      links: [
        { href: "/library/vomiting-and-diarrhea", label: "Vomiting and diarrhea: when it is urgent" },
        { href: "/library/collapse-emergencies", label: "Bloat, heatstroke, and collapse" },
      ],
    },
    {
      heading: "After a mild case",
      paragraphs: [
        "If the veterinarian sends the dog home on a low-fat food, follow that food, including the treats. A “little” cheese is how the next episode starts. Merck says mild, long-running pancreatitis should be watched for complications, including diabetes and a failure to produce digestive enzymes. Ask what drinking more, weight loss, or greasy stool should prompt.",
        "Weight is a separate risk you can see. The obesity article is the chart. It does not treat an inflamed pancreas tonight. It is the month after, if the clinic says the body condition is part of the plan.",
      ],
      links: [
        { href: "/library/obesity", label: "Obesity as a disease" },
        { href: "/library/treats-and-table-scraps", label: "Treats and table scraps" },
      ],
    },
  ],
};
