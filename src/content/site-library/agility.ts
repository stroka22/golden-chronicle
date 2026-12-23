import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const agility: LibraryArticle = {
  slug: "agility",
  title: "Agility and joints",
  description:
    "Why repetitive jumping is a growth-plate and joint question for a Golden, and why this page will not set a jump height.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["exercise-needs", "stairs-and-growth-plates", "when-full-grown", "cruciate-ligament"],
  sources: [s.akcLargeBreed, s.akcPuppyExercise],
  faqs: [
    {
      question: "When can a Golden start jumping?",
      answer:
        "Ask your veterinarian about this dog. The AKC large-breed guidance says repetitive impact is thought to stress growth plates, and that fusion is often around 16 to 18 months in large dogs. The puppy-exercise article puts sustained leash jogging for large breeds at about 12 to 18 months and warns about hard surfaces while plates are soft. Looks are not a clearance. This page will not name a jump height or a title age.",
    },
    {
      question: "Are stairs and agility the same?",
      answer:
        "No. The exercise article says stairs in moderation, as ordinary house life, are not the same as agility jumps. Racing a ball up the stairs is the repetitive version. A sport that asks for repeated jumps is closer to that second thing. Get a written opinion before you enter.",
    },
    {
      question: "He already has a limp. Can we train through it?",
      answer:
        "No. Rest and call. Cruciate injury, elbow disease, and a sore paw can all look like “he’s just excited.” The limping article is the stop. Agility on a lame Golden is how a weekend becomes a surgery.",
    },
    {
      question: "Where are the rules?",
      answer:
        "With the organization whose trial you want to enter. They change. This site will not reprint jump heights or entry rules that will be wrong next season. Read the current premium list. Then ask your veterinarian whether this dog’s joints should do that work.",
    },
  ],
  sections: [
    {
      heading: "Repetition is the risk",
      paragraphs: [
        "Agility is a sport of turns and jumps. The AKC’s large-breed care article, quoted in the exercise guide, says repetitive impact on hard surfaces is thought to stress growth plates in dogs who are still growing. Those plates often fuse around 16 to 18 months in large breeds, later than in toy dogs. A Golden who looks finished in the doorway can still be a poor candidate for a jump grid. Ask the veterinarian who can see the dog.",
        "Adults are not exempt from joint injury. The cruciate article is a common hind-limb story. Tight turns and repetitive landing are a reason to build slowly and to stop when the dog is sore the next day. The overexercise article is that next morning.",
      ],
      links: [
        { href: "/library/exercise-needs", label: "Exercise needs through a Golden’s life" },
        { href: "/library/when-full-grown", label: "When is a Golden full grown?" },
        { href: "/library/stairs-and-growth-plates", label: "Stairs and growth plates" },
      ],
    },
    {
      heading: "Foundation is not a jump",
      paragraphs: [
        "Before any bar goes up, the useful skills are a recall, a settle, and a dog who can move with you without panic. The training-basics and marker articles are that work. They do not require impacts. A class that starts puppies over jumps is ahead of the growth-plate guidance.",
        "Weight matters. A lean dog lands more kindly than a heavy one. The body-condition article is the check. Do not feed a “sport dog” into a thicker body and call it muscle without hands on the ribs.",
      ],
      links: [
        { href: "/library/training-basics", label: "Training basics" },
        { href: "/library/marker-training", label: "Marker training" },
        { href: "/library/body-condition-score", label: "Body condition score" },
      ],
    },
    {
      heading: "Stop for a limp",
      paragraphs: [
        "One off step ends the session. Tell the instructor. Tell the veterinarian what the surface was and how many jumps, if you know. Do not “warm it out” next weekend. Human pain tablets are not a way to make a trial. They are a poisoning.",
        "If you want the rulebook, get it from the club. Limited registration, if your dog has it, still allows agility entries on the AKC’s own list, which is the registration article. Eligibility is not a medical clearance. The joints decide.",
      ],
      links: [
        { href: "/library/puppy-limping", label: "Limping in a Golden puppy" },
        { href: "/library/cruciate-ligament", label: "Cruciate ligament tears" },
        { href: "/library/akc-registration", label: "AKC registration, limited versus full" },
      ],
    },
  ],
};
