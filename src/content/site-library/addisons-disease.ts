import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const addisonsDisease: LibraryArticle = {
  slug: "addisons-disease",
  title: "Addison’s disease",
  description:
    "What Merck says Addison’s disease is, which breeds that page actually names, and why a waxing-and-waning Golden needs a clinic rather than a theory.",
  metaTitle: "Addison’s Disease in Dogs: Symptoms & Care · Golden Chronicle",
  metaDescription:
    "Addison’s disease in dogs: repeated vomiting, diarrhea, and weight loss, why it can look like a stomach bug, how vets diagnose it, and lifelong care.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-25",
  related: ["vomiting-and-diarrhea", "collapse-emergencies", "senior-bloodwork", "common-health-issues"],
  sources: [s.merckAdrenal],
  faqs: [
    {
      question: "Are Golden Retrievers a breed Merck lists for Addison’s?",
      answer:
        "Not in the sentence on the owner page this article uses. Merck says the condition may be inherited in Standard Poodles, West Highland White Terriers, Great Danes, Bearded Collies, Portuguese Water Dogs, and a variety of other breeds, and that it can be seen in any breed, sex, or age. It is most common in young, female, adult dogs. “Any breed” includes a Golden. It is not a reason to add Goldens to a list the manual did not print.",
    },
    {
      question: "What does it look like?",
      answer:
        "Merck’s signs include repeated episodes of vomiting and diarrhea, loss of appetite, dehydration, and a gradual loss of body condition. Weight loss is often severe. Signs can be hard to see while the disease is developing. Shock and evidence of kidney failure can show up suddenly. That sudden version is an emergency, not a wait-until-Monday stomach bug.",
    },
    {
      question: "Can I test for it at home?",
      answer:
        "No. Merck says a veterinarian confirms it by evaluating adrenal function, including blood cortisol before and after a stimulating hormone. That is a clinic test. Do not start a steroid you have left from another illness to see if the dog perks up.",
    },
    {
      question: "Is it curable?",
      answer:
        "Merck says lifelong hormone replacement is necessary, by mouth or by injection, with laboratory values checked so the dose can be adjusted. This page will not name a drug or a dose. An adrenal crisis needs a hospital: intravenous fluids to restore fluid, salt, and sugar. That is their description of emergency care, not a home plan.",
    },
  ],
  sections: [
    {
      heading: "A hormone shortage, not a personality",
      paragraphs: [
        "Merck’s owner page describes Addison’s disease, hypoadrenocorticism, as a deficiency of adrenal gland hormones. It is most common in young to middle-aged dogs. The cause is usually not known. An autoimmune process that destroys some of the dog’s own tissue is likely. The gland can also be damaged by other conditions, including medicines used to treat Cushing’s disease and cancer elsewhere in the body. That is a reason not to give leftover steroids because a dog seems flat.",
        "The page explains the two shortages in plain language. Less aldosterone changes sodium and potassium. Potassium can build up, and in severe cases the heart may slow or beat irregularly. Merck notes that some dogs have a heart rate of 50 beats per minute or lower and can become weak or go into shock. Less cortisol means moderately low blood sugar. Some dogs have atypical disease: low cortisol with normal sodium, potassium, and chloride. You cannot sort those at the kitchen counter.",
      ],
      links: [
        { href: "/library/vomiting-and-diarrhea", label: "Vomiting and diarrhea: when it is urgent" },
        { href: "/library/collapse-emergencies", label: "Bloat, heatstroke, and collapse" },
      ],
    },
    {
      heading: "The dog who is sick, then fine, then sick",
      paragraphs: [
        "Repeated vomiting and diarrhea, a poor appetite, dehydration, and weight loss that does not match the food are the signs Merck lists. They overlap a dozen more common problems, including the dietary indiscretion a Golden is good at. The difference that should make you stubborn is the repeat, the weight, and a dog who crashes. Bring a note of how many episodes, not a diagnosis you found because the breed is popular.",
        "A simple log helps that visit: the date, whether there was vomiting or diarrhea, how the appetite was, and whether the dog bounced back. Repeated episodes that look like a stomach bug, especially in a young or middle-aged dog, are worth showing the clinic. Do not settle the outlook from a forum. Merck says treatment is lifelong once the diagnosis is confirmed, and labs are used to adjust it.",
        "Ask the clinic whether bloodwork, including electrolytes, belongs in the visit. The senior-bloodwork article is the habit of asking what a test would change. Addison’s is not only a senior disease. Merck’s “young, female, adult” sentence is why a three-year-old who keeps having “stomach bugs” still gets the question.",
      ],
      links: [
        { href: "/library/senior-bloodwork", label: "Senior bloodwork, questions to ask" },
        { href: "/library/common-health-issues", label: "Common health issues in Golden Retrievers" },
      ],
    },
    {
      heading: "Crisis is the hospital. Maintenance is the clinic.",
      paragraphs: [
        "Merck calls an adrenal crisis a medical emergency: intravenous fluids to restore fluid, salt, and sugar, with hormone replacement often started while the dog is stabilized. Weakness, collapse, or a dog who cannot get up is the collapse article’s car ride. Do not offer food, a sports drink, or a human pill on the way.",
        "If the diagnosis is confirmed, Merck says treatment is lifelong and that labs are used to adjust it. Ask what vomiting, a change in thirst, or a suddenly quieter dog should make you call. Do not stretch a dose because the dog looks bright. The Poodle comparison mentions this disease because Merck names Standard Poodles. A Golden is still a dog who can have it. The individual bloodwork is the only list that matters.",
      ],
      links: [
        { href: "/library/golden-vs-standard-poodle", label: "Golden Retriever vs Standard Poodle" },
        { href: "/library/choosing-a-veterinarian", label: "Choosing a veterinarian" },
        { href: "/library/cushings-disease", label: "Cushing’s disease in Golden Retrievers" },
        { href: "/library/hypothyroidism", label: "Hypothyroidism in Golden Retrievers" },
      ],
    },
  ],
};
