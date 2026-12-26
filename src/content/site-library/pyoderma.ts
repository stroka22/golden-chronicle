import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const pyoderma: LibraryArticle = {
  slug: "pyoderma",
  heroImage: {
    src: "/images/articles/golden-retriever-after-bath-wrapped-in-towel.webp",
    alt: "An owner drying a freshly bathed Golden Retriever with a white towel in a bright bathroom",
    caption: "A Golden being dried with a towel after a bath.",
  },
  title: "Pyoderma and skin infections",
  description:
    "What a bacterial skin infection is in a dog, why Merck says the trigger underneath matters more than another week of the same medicine, and how hot spots fit.",
  metaTitle: "Pyoderma in Dogs: Bacterial Skin Infection · Golden Chronicle",
  metaDescription:
    "Canine bacterial skin infection, or pyoderma: what it is, why the trigger underneath matters more than another round of medicine, and how hot spots fit in.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["hot-spots", "allergies-and-itchy-skin", "food-allergy-vs-environmental", "flea-and-tick-prevention"],
  sources: [s.merckPyoderma, s.akcHotSpots],
  faqs: [
    {
      question: "Is a hot spot a pyoderma?",
      answer:
        "Merck includes acute moist dermatitis, the hot spot, under surface pyoderma. The hot-spot article is the sudden oozing patch. Pyoderma is the broader word for bacterial infection of the skin, from that surface problem to deeper infection. The name does not tell you the cause.",
    },
    {
      question: "Why does it come back?",
      answer:
        "Merck says the most common reasons a bacterial pyoderma returns include failing to find the underlying trigger, a treatment that was too short or the wrong drug, and not rechecking the dog. Allergies, including flea, environmental, and food allergy, are on the list of common triggers. A refill without a recheck is how that list stays unfinished.",
    },
    {
      question: "Can I use a leftover antibiotic?",
      answer:
        "No. Merck notes that drug-resistant staph has made guessing an antibiotic harder, and that culture is how a systemic drug should be chosen when one is needed. This page will not name a drug or a dose. Call the clinic that can see the skin.",
    },
    {
      question: "Will a bath fix it?",
      answer:
        "A medicated bath may be part of what the veterinarian prescribes. It is not a substitute for finding the itch or the parasite underneath. The bathing article is how often a healthy Golden is washed. A dog with pus and hair loss is a different schedule, written by the clinic.",
    },
  ],
  sections: [
    {
      heading: "Infection is often the second problem",
      paragraphs: [
        "Merck describes pyoderma as a bacterial skin infection. In dogs the usual organism it names is Staphylococcus pseudintermedius. Surface disease includes hot spots, infections in skin folds, and a redness with lots of bacteria but little else to see. Superficial infection is common enough that Merck calls it the most common reason antibiotics are used in small-animal practice. That sentence is a warning about use, not a reason to start a bottle.",
        "The same page lists allergies, flea, atopic, and food, among the most common triggers of superficial pyoderma. Parasites and other skin diseases sit on that list too. A Golden who is itchy all year and then “gets a skin infection every August” is telling you the infection is not the whole story. The allergy article and the food-versus-environment article are the longer sorting. The flea article is why you do not skip prevention because you have not seen a flea.",
      ],
      links: [
        { href: "/library/hot-spots", label: "Hot spots" },
        { href: "/library/allergies-and-itchy-skin", label: "Allergies and itchy skin" },
        { href: "/library/flea-and-tick-prevention", label: "Flea and tick prevention" },
      ],
    },
    {
      heading: "What you should not decide from the color",
      paragraphs: [
        "Pustules, collarettes of scale, and a smell can be infection. They can also be other diseases that look similar, which is why the hot-spot article sends you to the clinic instead of a kitchen antiseptic. Merck says the trunk and belly are the most common places. Feet, folds, and the face still count. Take a photo, note how fast it spread, and go.",
        "Do not shave the dog to “let it breathe.” A local clip around a lesion is a treatment a clinic may do. A body shave is the shaving article, and it is not a cure for pyoderma.",
      ],
      links: [
        { href: "/library/shaving-a-golden", label: "Why shaving a Golden is not routine care" },
        { href: "/library/how-often-to-bathe", label: "How often to bathe a Golden Retriever" },
      ],
    },
    {
      heading: "The recheck is the treatment",
      paragraphs: [
        "Merck is blunt about recurrence: the trigger was missed, the drug was wrong or too short, a steroid was in the way, or nobody looked again. Ask when to come back, and come back even if the hair is growing. Stopping early because the dog looks better is one of the ways resistant infections get selected. If your veterinarian wants a culture, that is the alternative to guessing.",
        "While you wait, stop the dog from chewing the spot open. A cone or a shirt the clinic approves does that. It does not identify the allergy. The food-trial rules live in the allergy article. A new bag of food on the same day as an antibiotic is how you will never know which change mattered.",
      ],
      links: [
        { href: "/library/food-allergy-vs-environmental", label: "Food allergy and environmental allergy" },
        { href: "/library/ear-infections", label: "Ear infections in Golden Retrievers" },
      ],
    },
  ],
};
