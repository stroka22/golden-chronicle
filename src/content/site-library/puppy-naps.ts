import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const puppyNaps: LibraryArticle = {
  slug: "puppy-naps",
  title: "Sleep and overtired puppies",
  description:
    "Why a Golden puppy who will not settle may need a nap, and what the AKC’s exercise guidance actually says about rest.",
  stage: "puppy",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["exercise-needs", "exercise-by-age", "bite-inhibition", "night-waking"],
  sources: [s.akcPuppyExercise, s.akcLargeBreed],
  faqs: [
    {
      question: "How many naps, and how long?",
      answer:
        "This page will not print a count or a minute total. The AKC’s puppy-exercise article describes puppies who nap in the middle of the room between bursts of chaos, and who rest on their own during free play. Your puppy’s day should have quiet on purpose. If you want a schedule, ask the veterinarian who has seen this dog.",
    },
    {
      question: "He will not lie down. Does he need more exercise?",
      answer:
        "Often the opposite. The exercise-needs article, using the AKC’s large-breed guidance, says a frantic, bitey puppy is frequently overtired. The bite-inhibition article lists overtired among the reasons a biting spell continues. A nap, a chew, or a shorter outing beats another lap of the yard.",
    },
    {
      question: "Is the five-minutes-per-month walk a rule?",
      answer:
        "The AKC puppy-exercise article reports a walk guideline of about five minutes times the puppy’s age in months, once or twice a day, on forgiving ground. It is a starting point those authors cite, not a Golden prescription and not a reason to skip rest. The exercise articles on this site still say to ask your veterinarian before you turn any chart into mileage.",
    },
    {
      question: "Should I crate the puppy for a nap?",
      answer:
        "If the crate is already a rest place, yes. The night-waking article is the AKC’s limit: the crate is not a punishment, and a puppy who panics in it needs a closer, shorter version. A gated room where they already sleep is the same idea. Do not shut the door and leave the house for the first time as the nap plan.",
    },
  ],
  sections: [
    {
      heading: "Play comes in bursts",
      paragraphs: [
        "The AKC’s article on puppy exercise describes the ordinary pattern: a puppy gnaws, then plops down for a nap, then runs again. It also says that in free play a puppy will rest when they are tired. That is not the same as a person throwing a ball until the puppy is glassy. The exercise-needs article is the limit on repetitive impact while growth plates are open. The large-breed guidance it cites is why jogging is not the nap’s replacement.",
        "Stop while the puppy still wants a little more, then make the next thing quiet. Water. A chew. A crate or a pen they already accept. If you keep the game going because the puppy looks willing, you will often meet the bitey version an hour later.",
      ],
      links: [
        { href: "/library/golden-retriever-puppy-hiccups", label: "Golden Retriever puppy hiccups" },
        { href: "/library/exercise-needs", label: "Exercise needs through a Golden’s life" },
        { href: "/knowledge/exercise-while-growing", label: "Exercise while growing" },
      ],
    },
    {
      heading: "The bitey hour is often a tired hour",
      paragraphs: [
        "The bite-inhibition article already quotes the AKC on why a biting spell continues: the dog needs to move, or they are overtired, or they need a toilet trip, or they are hungry or thirsty. Goldens add enthusiasm. A puppy who cannot take a treat gently, who zooms and then cannot lie down, is a puppy who needs the day shortened, not a tougher game.",
        "Put the nap where the trouble starts. Before dinner. After a guest. After the walk. You do not have to call it a protocol. You have to make the room dull enough that sleep is possible: lights down, no new people, a chew if chewing helps them settle. The night article is what to do if the same puppy is still loud at 2 a.m.",
      ],
      links: [
        { href: "/library/bite-inhibition", label: "Bite inhibition" },
        { href: "/library/night-waking", label: "Night waking in puppies" },
        { href: "/library/exercise-by-age", label: "Daily exercise by age" },
        { href: "/gear/best-crates", label: "Best crates and gates for Golden Retrievers" },
        { href: "/gear/best-dog-beds", label: "Best dog beds for Golden Retrievers: sizes, foam and covers" },
      ],
    },
    {
      heading: "A walk chart is not a sleep chart",
      paragraphs: [
        "The same AKC exercise article describes a commonly cited walk length of about five minutes for each month of age, once or twice a day, preferably on grass or packed sand, and not in the hour after a meal. Use it as a ceiling to discuss with your veterinarian, not as a quota you must hit before the puppy is allowed to sleep. A short sniff and a long nap is a complete morning.",
        "Forced roadwork, stairs as exercise, and ball throwing that does not stop are the things the large-breed and exercise articles already warn against. Rest is the other half of that warning. A puppy who is sore, limping, or unwilling to get up from a nap needs the limping article and a call, not a theory about growth.",
      ],
      links: [
        { href: "/library/puppy-limping", label: "Limping in a Golden puppy" },
        { href: "/library/exercise-by-age", label: "Daily exercise by age" },
      ],
    },
  ],
};
