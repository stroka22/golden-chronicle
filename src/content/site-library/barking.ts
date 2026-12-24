import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const barking: LibraryArticle = {
  slug: "barking",
  title: "Barking at the door",
  description:
    "Why a Golden’s door bark is often alarm, boredom, or a greeting, and why AVSAB says you do not need an aversive to change it.",
  stage: "all",
  topic: "Training",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["exercise-needs", "jumping", "alone-time", "noise-fear"],
  sources: [s.akcRightForYou, s.akcCrate, s.avsabHumaneTraining],
  faqs: [
    {
      question: "Is barking at the door normal?",
      answer:
        "A bark when someone arrives is ordinary. A Golden who cannot stop, who barks at every pass on the sidewalk, or who barks the whole time you are gone is a dog who needs a plan. The AKC’s fit-for-you guide ties boredom to barking, chewing, and a dog who cannot settle when activity is missing. Start with the day, not with a collar that shocks.",
    },
    {
      question: "Should I yell at him to be quiet?",
      answer:
        "No. Yelling is another loud noise, and it can be the attention the dog wanted. AVSAB’s 2021 position statement says reward-based methods should be used for ordinary training and for unwanted behavior, and that there is no evidence aversive methods are necessary. Pay the quiet. Do not punish the noise and hope the dog invents an alternative.",
    },
    {
      question: "He barks in the crate when I leave. Is that the door?",
      answer:
        "Maybe not. The AKC’s crate guidance says vocalizing can mean stress, anxiety, boredom, hunger, or a need to go outside, and that whining soon after the door closes is often stress, especially in a dog who has not learned to be alone. The alone article is that problem. A door bark while you are home is a different lesson.",
    },
    {
      question: "When is barking a medical or fear problem?",
      answer:
        "A new, relentless bark, a dog who seems painful, or barking with pacing and destruction when you leave. The noise article is storms and fireworks. The separation article is panic. Tell the veterinarian. Do not add a citronella collar to a dog who is afraid.",
    },
  ],
  sections: [
    {
      heading: "Name the bark before you train it",
      paragraphs: [
        "A Golden at the door may be announcing a person, asking to greet, or practicing a habit that has always made the door open. Those are different. Watch once. Does the barking stop when the person comes in and says hello? Does it continue until someone shouts? Does it happen when nobody is there? A note is the training plan.",
        "The AKC says a Golden without enough activity gets bored, and that boredom shows up as barking among other things. A dog who has not been out, and who then explodes at the mail slot, may need the walk before the cue. The exercise article is that half. Training a tired, under-walked dog to be silent at the door is a slow way to discover the walk was the missing piece.",
      ],
      links: [
        { href: "/library/golden-retriever-howling", label: "Golden Retriever howling" },
        { href: "/library/exercise-needs", label: "Exercise needs through a Golden’s life" },
        { href: "/library/jumping", label: "Jumping on people" },
      ],
    },
    {
      heading: "Teach a quiet that earns the hello",
      paragraphs: [
        "AVSAB says common problems are handled by arranging the environment and reinforcing the behavior you want. For the door, management is a leash or a gate so the dog cannot practice lunging at the glass, and a place to stand that is not the threshold. Ask for a sit or a mat before the door opens. Pay it. If the dog barks, wait. The greeting happens when the noise stops, even for a second at the start. The settle article is the mat.",
        "Do not open the door as the reward for the loudest bark. That is how the habit gets sturdy. The jumping article is the same greeting from the other end: four feet on the floor, then the hello. A Golden who is thrilled to see people will look “disobedient” if the only way to reach you is through you.",
      ],
      links: [
        { href: "/library/settle-and-place", label: "Settle and place" },
        { href: "/library/training-basics", label: "Training basics" },
      ],
    },
    {
      heading: "The bark you do not train through",
      paragraphs: [
        "The AKC crate article lists stress, anxiety, boredom, hunger, and a need to go out as reasons a dog vocalizes. If the soundtrack is the empty house, read the separation article before you work on a door cue. Punishment on top of panic makes the distress louder. AVSAB says there is no evidence aversive methods are necessary, including for unwanted behavior.",
        "Neighborhood quiet hours are a real constraint. A plan can include a white-noise room, a leash when deliveries come, and a walker so the dog is not saving eight hours of voice for 6 p.m. If you are angry enough to want a shock, stop and hire a reward-based trainer, and ask your veterinarian whether pain or anxiety belongs in the appointment. A Golden can learn a quieter door. The lesson has to be something the dog can do, not something that hurts.",
      ],
      links: [
        { href: "/library/separation-anxiety", label: "Separation anxiety" },
        { href: "/library/alone-time", label: "Teaching a Golden puppy to be alone" },
        { href: "/library/noise-fear", label: "Fear of noises" },
      ],
    },
  ],
};
