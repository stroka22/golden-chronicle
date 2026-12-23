import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const puppyMonths4To6: LibraryArticle = {
  slug: "puppy-months-4-to-6",
  title: "A Golden puppy at 4 to 6 months",
  description:
    "Adult teeth finish, the vaccine series usually does too, and the dog is big enough to practice bad habits at full speed. How to use these months.",
  stage: "puppy",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["puppy-months-3-to-4", "core-vaccines", "bite-inhibition", "training-basics"],
  sources: [s.akcTeething, s.akcPuppyTimeline, s.akcPuppyExercise, s.aahaLifeStage, s.aahaCore],
  faqs: [
    {
      question: "Should all the baby teeth be gone by 6 months?",
      answer:
        "The AKC says that by about six months the baby teeth should have fallen out and the adult set, about 42 teeth, should be in. If a baby tooth remains, tell your veterinarian. Dr. Jerry Klein notes they may need to be removed. Swallowing a shed tooth is common. Pulling one at home is not the plan.",
    },
    {
      question: "Is my Golden done with vaccines at 6 months?",
      answer:
        "Often the puppy series of distemper, adenovirus, and parvovirus has finished around 16 weeks, and rabies has been given on the legal schedule. AAHA still describes a follow-up dose within about a year for several antigens. Your clinic’s reminder is the schedule. “Finished the puppy series” is not “finished with veterinary care.”",
    },
    {
      question: "Can we run now that the puppy looks grown?",
      answer:
        "Not yet. AAHA still calls this age a puppy for a large breed, because rapid growth often continues toward 6 to 9 months or later. The AKC’s jogging guidance for large breeds is about 12 to 18 months. Looking leggy is not closed growth plates.",
    },
    {
      question: "Why is the puppy less obedient than at 4 months?",
      answer:
        "The AKC’s Golden timeline calls roughly 6 to 18 months the teenage phase and says families under-prepare for it. The skills are not gone. The world got more interesting. Raise the reward, shorten the distance, and keep the long line. The teenage-training guide starts at that door.",
    },
  ],
  sections: [
    {
      heading: "A bigger dog with unfinished manners",
      paragraphs: [
        "Four to six months is when a Golden puppy starts to look like a small adult and still thinks like a puppy. AAHA’s life-stage table keeps “puppy” until rapid growth slows, often 6 to 9 months and later in large breeds. The useful surprise is the mouth and the legs arriving together. The AKC says that by about six months the baby teeth should be gone. Until then, sore gums and a heavier jaw mean mouthing hurts more. The same rules from the teething months still apply: teeth on skin end the game, a legal chew gets the mouth, children do not play hand games.",
        "Check the mouth when you brush or lift a lip. Retained baby teeth, a swelling, or a puppy who stops eating are veterinary, not “wait for the birthday.” The bite-inhibition article is the habit you want in place before the adult teeth are the ones doing the damage.",
      ],
      links: [
        { href: "/library/bite-inhibition", label: "Mouthing and bite inhibition after teething" },
        { href: "/library/puppy-months-3-to-4", label: "A Golden puppy at 3 to 4 months" },
      ],
    },
    {
      heading: "The vaccine card and the new freedom",
      paragraphs: [
        "AAHA’s core series for a puppy 16 weeks or younger is built to finish around that age for distemper, adenovirus, and parvovirus, with rabies on the legal schedule and leptospirosis as a core antigen in the current guidelines. Many families hear “last puppy shot” and open the world the same afternoon. Ask your veterinarian what “protected for the places you actually go” means for this puppy. Dog parks full of unknown dogs are still a poor first celebration. A known class, a quiet sidewalk, and dogs you know are the step.",
        "Keep the record. Boarding, class, and groomers will ask. The core-vaccine article explains what “core” means and what it does not promise. Socialization does not stop because the series ended. The AKC timeline still wants new sounds, people, and surfaces, at a distance the puppy can handle.",
      ],
      links: [
        { href: "/library/core-vaccines", label: "Core vaccines for a Golden puppy" },
        { href: "/library/socialization-and-vaccines", label: "Socialization during the vaccine series" },
        { href: "/puppy-guide/vet-visits-and-vaccines", label: "Vet visits and vaccines" },
      ],
    },
    {
      heading: "Proof the skills before the teenage months",
      paragraphs: [
        "The AKC’s published Golden timeline calls about 2 to 6 months the stretch for kindergarten and basic obedience, and about 6 to 18 months the teenage phase families do not train for. Use 4 to 6 months to make sit, down, place, leave it, and come work outside the kitchen. Come stays on a long line. Greetings stay four on the floor. A cue that only works when you are holding cheese in a quiet room will collapse at the front door of a full-sized dog.",
        "Management is still allowed. Gates, a leash in the house, and shoes in a closet prevent the rehearsals you cannot out-train in the moment. The training-basics article is the method. The teenage guide is the next season. If the puppy growls over a chew or freezes when you reach for a toy, stop the DIY week and read the resource-guarding article. Size makes that problem urgent sooner.",
      ],
      links: [
        { href: "/library/training-basics", label: "Training basics for a Golden Retriever" },
        { href: "/knowledge/training-the-teenage-golden", label: "Training the teenage Golden" },
        { href: "/library/resource-guarding", label: "Resource guarding in Golden Retrievers" },
        { href: "/library/recall", label: "Recall for a Golden who loves everyone" },
        { href: "/gear/best-harnesses", label: "Best harnesses, leashes and car restraints for Golden Retrievers" },
      ],
    },
    {
      heading: "Growth is not an athletic program",
      paragraphs: [
        "Walks get longer because the bladder does. Mileage does not. The AKC still puts large-breed jogging at about 12 to 18 months. Stairs as a fitness plan, repetitive ball chasing on pavement, and weekend hikes that leave the puppy unable to settle are the injuries people schedule by accident. Play on grass. Stop while the puppy wants a little more. Feed for a lean puppy, not a roly-poly one. The feeding article and the growing-exercise guide are the pair.",
        "If the puppy is limping, slow to sit, or sore after a play date, rest and call the clinic. Do not add a joint supplement from a shelf and keep throwing the ball. Six months is a checkpoint, not a finish line. The dog in front of you is about to become harder to physically manage and just as worth the short daily lessons.",
      ],
      links: [
        { href: "/knowledge/exercise-while-growing", label: "Exercise while growing" },
        { href: "/library/feeding-by-life-stage", label: "Feeding a Golden by life stage" },
        { href: "/library/repetitive-fetch", label: "Fetch, shoulders, and repetition" },
      ],
    },
  ],
};
