import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const puppyWitchingHour: LibraryArticle = {
  slug: "puppy-witching-hour",
  title: "Puppy biting in the evening",
  description:
    "The hour when a Golden puppy bites everything is often overtired, under-slept, or both. More play is usually the wrong next game.",
  stage: "puppy",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["bite-inhibition", "puppy-naps", "night-waking", "exercise-needs"],
  sources: [s.akcPuppyBiting, s.akcPuppyExercise, s.avsabHumaneTraining],
  faqs: [
    {
      question: "Why is it always before dinner?",
      answer:
        "The bite-inhibition article, using the AKC, lists the ordinary reasons a biting spell continues: the dog needs to move, or they are overtired, or they need a toilet trip, or they are hungry or thirsty. Evening stacks those. A Golden adds enthusiasm. Check the toilet and the dinner, then assume overtired before you assume naughty.",
    },
    {
      question: "Should I play harder to tire him out?",
      answer:
        "No. The exercise articles say a frantic, bitey puppy is often an overtired puppy, and the AKC’s puppy-exercise piece describes puppies who nap between bursts. Another lap of zooming makes the mouth worse. A nap, a chew, and a dull room do more.",
    },
    {
      question: "Is evening biting aggression?",
      answer:
        "Mouthing in a puppy is the bite-inhibition lesson: skin is not a toy, and the pressure matters. It is not a verdict that the adult will be aggressive. It is also not something you laugh off when it hurts. End the game. Do not wrestle a puppy who is already too high.",
    },
    {
      question: "When does the hour stop?",
      answer:
        "This page will not name a week. It fades as sleep gets more reliable and the dog learns an off switch. The nap article and the settle article are that work. If the biting is getting harder, or the puppy seems painful or ill, call the veterinarian instead of waiting for a phase to pass.",
    },
  ],
  sections: [
    {
      heading: "The evening mouth is often a tired mouth",
      paragraphs: [
        "Families name it the witching hour because it arrives on a schedule: after the afternoon, before dinner, when the puppy who was charming at noon cannot keep his teeth to himself. The AKC’s bite-inhibition guidance, as the biting article uses it, puts overtired on the same list as needing to move, toilet, eat, or drink. Goldens add a greeting style that uses the mouth. The combination looks like a personality. It is often a missed nap.",
        "The puppy-exercise article describes the ordinary pattern: chaos, then a nap in the middle of the room, then more chaos. If your evening has only the chaos, you skipped the nap. Put it in on purpose, before the biting starts, not after everyone is bleeding.",
      ],
      links: [
        { href: "/library/golden-retriever-zoomies", label: "Golden Retriever zoomies" },
        { href: "/library/bite-inhibition", label: "Bite inhibition" },
        { href: "/library/puppy-naps", label: "Sleep and overtired puppies" },
      ],
    },
    {
      heading: "A short list before you decide he is bad",
      paragraphs: [
        "Toilet. Dinner on time, with part of the food used as training pay so the mouth has a job that is not your sleeve. Water. Then a crate or a pen the puppy already accepts, lights down, a chew if chewing helps him settle. The night-waking article is the same idea at 2 a.m. Do not start a fetch game to “get the energy out.”",
        "If he bites, end the interaction. Stand up, leave the puppy with a safe chew, and come back when the mouth is softer. The AKC notes that people forget to pay the dog who is already lying there. A calm minute that nobody notices will not repeat.",
      ],
      links: [
        { href: "/library/night-waking", label: "Night waking in puppies" },
        { href: "/library/settle-and-place", label: "Settle and place" },
      ],
    },
    {
      heading: "What the hour is not",
      paragraphs: [
        "It is not a reason to pinch a muzzle, shout, or hold the puppy down. AVSAB’s position, used on the training pages, is reward-based work, not a correction that teaches the hands are dangerous. It is not a reason to skip socialization either. A class earlier in the day, when the puppy can still think, is the puppy-class article. The evening is for sleep.",
        "Pain, an ear, a sore mouth, or diarrhea can make a puppy unreasonable. If the evening is also illness, the limping and diarrhea articles are the calls. A phase is what is left after those are ruled out.",
      ],
      links: [
        { href: "/library/puppy-classes", label: "Puppy classes" },
        { href: "/library/puppy-limping", label: "Limping in a Golden puppy" },
        { href: "/library/puppy-diarrhea", label: "Puppy diarrhea in the first week" },
      ],
    },
  ],
};
