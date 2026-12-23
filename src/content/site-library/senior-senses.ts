import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const seniorSenses: LibraryArticle = {
  slug: "senior-senses",
  title: "Blindness and hearing loss",
  description:
    "How to live with a Golden who sees or hears less, and which changes still need an exam instead of a rearranged house.",
  stage: "senior",
  topic: "Senior years",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["senior-eye-exams", "cataracts-and-nuclear-sclerosis", "cognitive-dysfunction", "senior-golden-care"],
  sources: [s.merckLens, s.grcaGrpu],
  faqs: [
    {
      question: "He bumps into things but seems happy. Is the vision gone?",
      answer:
        "Maybe partly. Merck notes that dogs use hearing and smell to cover for poor vision, so owners miss the start. Bumping, hesitating in dim light, or staying closer are reasons for an eye exam, not proof the loss is complete or permanent. Cataracts, nuclear sclerosis, and pigmentary uveitis are different problems.",
    },
    {
      question: "Should I move the furniture to help?",
      answer:
        "Keep it where he already knows it. Moving the couch to “open a path” makes a familiar room new. Add night lights. Do not rearrange and then decide the dog is suddenly worse.",
    },
    {
      question: "How do I know he cannot hear?",
      answer:
        "He may sleep through a cue he used to answer, startle when touched, or stop coming unless you are in front of him. Sudden deafness, a head tilt, or a painful ear is not ordinary aging. The ear articles are the painful versions. A gradual change still gets mentioned at the next visit.",
    },
    {
      question: "Is confusion the same as blindness?",
      answer:
        "No. The cognitive article is a dog who seems lost in a familiar room even when the eyes have been checked. You can have both. Do not pick the kinder label and skip the exam.",
    },
  ],
  sections: [
    {
      heading: "Vision first, because some of it hurts",
      paragraphs: [
        "A cloudy eye, a red eye, or a dog who hesitates on the stairs needs the senior-eye article and a veterinarian, not only a night light. GRCA’s pigmentary uveitis alert is why a Golden’s eye can look ordinary to you and still be in trouble, and why glaucoma can be painful. Merck’s cataract page is the lens that blocks light, and the warning not to confuse it with ordinary hardening of an older lens.",
        "If an ophthalmologist has already said the vision will not return, then the house project is fair: lights, a stable floor plan, a voice before a hand, and no silent approach from behind. That is kindness after a diagnosis. It is not a substitute for one.",
      ],
      links: [
        { href: "/library/senior-eye-exams", label: "Eye exams, including after age seven" },
        { href: "/library/cataracts-and-nuclear-sclerosis", label: "Cataracts and nuclear sclerosis" },
        { href: "/knowledge/eyes-and-pigmentary-uveitis", label: "Eyes and pigmentary uveitis" },
      ],
    },
    {
      heading: "Hearing, and the startle",
      paragraphs: [
        "A dog who does not hear you coming can bite from surprise. The senior-care guide already says to speak before you touch a sleeping dog and to approach from the front. Use that. Stamp a foot if vibration gets their attention and a shout does not. Do not sneak up with a hug.",
        "Painful ears, a head tilt, and a sudden stop in hearing are medical. The ear-infection and hematoma articles are the flap and the canal. Wax you can see is not a hearing test.",
      ],
      links: [
        { href: "/library/ear-infections", label: "Ear infections in Golden Retrievers" },
        { href: "/library/senior-golden-care", label: "Caring for a senior Golden Retriever" },
      ],
    },
    {
      heading: "The overlap with the mind",
      paragraphs: [
        "Night pacing, staring, and a dog who cannot find the door can be vision, hearing, pain, or cognitive dysfunction. The cognitive article says not to apply that label yourself. Film a short clip. Mention the senses in the same sentence as the behavior so the clinic does not treat a blind dog as a confused one, or the reverse.",
        "Keep the walks. A dog who sees less can still sniff a familiar block on a leash. The exercise article is how short those walks may need to be if the joints are the other problem. New trails and off-leash parks are a poor idea while you are still learning what he can perceive.",
      ],
      links: [
        { href: "/library/cognitive-dysfunction", label: "Canine cognitive dysfunction" },
        { href: "/library/exercise-needs", label: "Exercise needs through a Golden’s life" },
      ],
    },
  ],
};
