import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const urinaryTractInfections: LibraryArticle = {
  slug: "urinary-tract-infections",
  title: "Urinary tract infections",
  description:
    "Why frequent, painful, or bloody urine needs a culture, and why Merck says an untreated bladder infection can climb.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["senior-incontinence", "house-training-an-adult", "senior-golden-care", "puppy-diarrhea"],
  sources: [s.merckUrine],
  faqs: [
    {
      question: "What does a bladder infection look like?",
      answer:
        "Merck lists frequent urination, painful urination, accidents in the house, and sometimes blood. Some dogs show nothing, especially if they also have diabetes, kidney disease, or excess steroid hormone. A new puddle in a previously reliable Golden is a reason to call, not a reason to scold.",
    },
    {
      question: "Are females more likely to get one?",
      answer:
        "Merck says female dogs are more likely than males to get urinary infections, and that older intact males are more likely to get prostate infections. A male Golden who strains still gets the same visit. Anatomy changes the odds. It does not clear the dog.",
    },
    {
      question: "Can I use a leftover antibiotic?",
      answer:
        "No. Merck says the veterinarian usually cultures the urine so the bacteria are identified, then treats, and may retest to be sure the infection is gone. A leftover pill skips the culture and the recheck. This page will not name a drug.",
    },
    {
      question: "He is drinking a lot and the urine looks dilute. Is that a bladder infection?",
      answer:
        "Maybe not. Merck lists very dilute urine among factors that make infection easier, and it lists increased thirst and urination with kidney infection and with longer-term kidney trouble. Drinking more is a veterinary sign on its own. Do not decide it is “just a UTI” or “just old age.”",
    },
  ],
  sections: [
    {
      heading: "Bacteria, usually from the outside in",
      paragraphs: [
        "Merck says most urinary infections in dogs are bacteria that enter through the urethra. Poor flow, a bladder that does not empty, very dilute urine, sugar in the urine, and a weak immune system raise the chance. Untreated infection can move to the kidneys or contribute to stones. That is why “she is just peeing a little more” is not a week to watch.",
        "A bladder infection inflames the bladder. The signs are frequency, pain, accidents, and sometimes blood. The house-training article is for a dog who was never taught or who is marking. Blood and straining are not a training problem.",
      ],
      links: [
        { href: "/library/house-training-an-adult", label: "House training an adult rescue Golden" },
        { href: "/library/senior-incontinence", label: "Leaking in an older Golden" },
      ],
    },
    {
      heading: "The sample is the diagnosis",
      paragraphs: [
        "Merck says the clinic usually collects urine for analysis and culture. Repeated infections get a search for stones, tumors, or a structural problem. Ask how they want the sample collected. A puddle wiped off the floor is a poor culture. Ask when they will recheck, and keep that appointment even if the accidents stopped.",
        "Kidney infection is the climb up the tract. Merck lists pain near the kidneys, fever, vomiting, a poor appetite, and more thirst and urine. Some long infections are quiet except for the thirst. Very sick dogs may need more than a pill. Severe disease can be life-threatening. If the dog is vomiting and will not get up, that is the same-day hospital, not tomorrow’s culture.",
      ],
      links: [
        { href: "/library/vomiting-and-diarrhea", label: "Vomiting and diarrhea: when it is urgent" },
        { href: "/library/senior-bloodwork", label: "Senior bloodwork, questions to ask" },
      ],
    },
    {
      heading: "What not to add while you wait",
      paragraphs: [
        "Do not start cranberry, a human urinary drug, or a diet change as the treatment. Do not restrict water to stop the puddles. Call, describe the urine, and go. If you can collect a sample the way the clinic asked, bring it. If you cannot, do not delay the visit to perfect the jar.",
        "A senior who leaks at night may have an infection, pain, confusion, or a weak sphincter. The incontinence article is why you do not pick one of those from the laundry. The first test is still the urine.",
      ],
      links: [
        { href: "/library/cognitive-dysfunction", label: "Canine cognitive dysfunction" },
        { href: "/library/pain-signs", label: "Pain signs owners miss" },
      ],
    },
  ],
};
