import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const cognitiveDysfunction: LibraryArticle = {
  slug: "cognitive-dysfunction",
  title: "Canine cognitive dysfunction",
  description:
    "What DISHAA means, why AAHA says the signs are easy to blame on age, and why a veterinarian has to rule other diseases out first.",
  metaTitle: "Canine Cognitive Dysfunction in Dogs: Signs · Golden Chronicle",
  metaDescription:
    "Canine cognitive dysfunction signs are easy to blame on age. What DISHAA means, and why a veterinarian should rule other diseases out first.",
  stage: "senior",
  topic: "Senior years",
  published: "2026-12-08",
  updated: "2026-12-25",
  related: ["when-is-a-golden-a-senior", "pain-signs", "house-training-an-adult", "senior-golden-care"],
  sources: [s.aahaCcd, s.aahaCcdGuidelines2026, s.aahaSeniorCare, s.merckBehavior],
  faqs: [
    {
      question: "What does DISHAA stand for?",
      answer:
        "AAHA and a 2026 working-group summary use DISHAA for the behavior changes linked with canine cognitive dysfunction: disorientation, impaired social interactions, sleep disturbances, house soiling and losses of learning or memory, activity changes, and anxiety or fear. It is a checklist for the history, not a diagnosis you assign at home.",
    },
    {
      question: "My old Golden paces at night. Is that dementia?",
      answer:
        "It can be one sign, and it can be pain, a sensory loss, organ disease, or something in the brain that is not cognitive dysfunction. AAHA says cognitive dysfunction may be a diagnosis of exclusion: exam, neurologic exam, bloodwork, and urine come first. An MRI is sometimes recommended to look for a tumor or other structural disease. Do not skip the visit because the pattern “fits.”",
    },
    {
      question: "Are there stages?",
      answer:
        "A 2026 guideline summary published by AAHA describes three: mild, when changes are subtle and easy to call old age; moderate, when they interfere with the day and the household has to adapt; and severe, when the dog needs help with basic functions. The grade is the veterinarian’s, using what you observe. It is not a score you total from a blog.",
    },
    {
      question: "Can anything help?",
      answer:
        "The same summary says there is no definitive cure, and that finding the problem early still matters because some supports, including therapeutic diets discussed with a veterinarian, are aimed at cognitive function. This page does not name a diet or a drug. Ask what your clinic recommends for this dog, and how you will know if it is helping.",
    },
  ],
  sections: [
    {
      heading: "The signs people file under old age",
      paragraphs: [
        "Canine cognitive dysfunction is a brain disease of older dogs, not a mood and not ordinary grumpiness. AAHA’s senior-care section says the signs are easy to miss because families attribute them to age, and that early recognition matters. The acronym clinicians use is DISHAA: disorientation, changes in social interaction, sleep-wake changes, loss of house training and other learned behaviors, activity changes, and more anxiety. In dogs, AAHA says the signs reported most often include sleeping in the day and restlessness at night, less interaction, getting lost in a familiar house, and anxiety.",
        "A 2026 summary of new diagnostic guidelines, published by AAHA from a JAVMA working group, keeps DISHAA and adds a warning from neurologist Natasha Olby: these need to be old dogs, the history has to fit, and a neurologic exam is part of the judgment. Assuming the label because a Golden stared at a wall once is how other diseases get ignored. Pain, organ disease, and brain tumors can look similar. The pain article is the overlap you should not skip.",
      ],
      links: [
        { href: "/library/pain-signs", label: "Pain signs owners miss" },
        { href: "/library/when-is-a-golden-a-senior", label: "When a Golden becomes a senior" },
      ],
    },
    {
      heading: "What to write down before the visit",
      paragraphs: [
        "AAHA notes that questionnaires filled out by owners are used to screen and to follow change, and that one of them, CADES, has been studied as a way to track progression. You do not need the form’s name to be useful. You need dates. When did the nighttime pacing start? Does the dog get stuck behind the door they have used for years? Do they fail to greet a person they know? Have housetraining accidents returned in a dog who was reliable? Is anxiety new, especially in the evening?",
        "Merck’s behavior chapter uses a similar cluster and the same DISHAA letters, and it lists house soiling among the signs that can come with cognitive dysfunction. The house-training article is why a new puddle in a senior is a medical question before it is a scolding. Film a short clip if you can do it kindly. AAHA says videos help when the odd behavior will not happen in the exam room.",
      ],
      links: [
        { href: "/library/house-training-an-adult", label: "House training an adult rescue Golden" },
        { href: "/library/senior-golden-care", label: "Caring for a senior Golden Retriever" },
      ],
    },
    {
      heading: "The workup is the diagnosis",
      paragraphs: [
        "AAHA is direct: cognitive dysfunction may be a diagnosis of exclusion. History, physical exam, neurologic exam, bloodwork, and urinalysis come before the label. An MRI is recommended when the clinician needs to rule out structural disease. The 2026 guideline summary describes two levels. Level one is history and clinical signs. Level two adds brain MRI and a spinal-fluid cell count. Olby’s point, as AAHA reports it, is that a full workup is ideal and often impractical because of cost or because anesthesia is unsafe. The veterinarian decides which dog needs more than a careful exam. You decide to show up with an honest history.",
        "The same 2026 summary describes three grades. Mild: subtle, infrequent, often blamed on age, and the dog mostly functions. Moderate: more frequent, in the way of daily life, and the household has to change routines. Severe: obvious, and the dog needs help even with basic functions. Those grades are for monitoring, not for a family to announce. They do tell you why “he’s just old” is a poor chart.",
      ],
    },
    {
      heading: "Living with it while you wait for a plan",
      paragraphs: [
        "Keep the day predictable. Same door, same meal times, a night light if vision is also fading, and a quiet bed that does not move. Do not rearrange the furniture the week the dog is getting lost. Ask the clinic before you add a supplement or a new food. The 2026 summary says there is no definitive treatment and that early support, including diets studied for cognitive function, is still worth a conversation with the veterinarian who knows this dog. No product on a shelf is a diagnosis.",
        "Safety changes with confusion. A dog who startles, paces, or no longer signals to go out can fall, soil the house, or slip out a door. Block stairs if they are unsteady. Supervise near pools. The hospice article is the next conversation if comfort, not a search for a cure, is becoming the goal. Until then, the useful act is the appointment, with your notes, before another season of nights goes by unexplained.",
        "Keep those notes with dates: pacing at night, accidents in the house, or getting stuck behind a door. A free Chronicle to keep all your Golden's records and memories in one safe place.",
      ],
      links: [
        { href: "/library/hospice-care", label: "Hospice care at home" },
        { href: "/knowledge/quality-of-life-and-saying-goodbye", label: "Quality of life and saying goodbye" },
        { href: "/chronicles", label: "Create your Chronicle." },
      ],
    },
  ],
};
