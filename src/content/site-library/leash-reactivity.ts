import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const leashReactivity: LibraryArticle = {
  slug: "leash-reactivity",
  title: "Reactivity on walks",
  description:
    "Why barking and lunging on a leash are not one diagnosis, and how the AKC says to make space instead of forcing a hello.",
  stage: "all",
  topic: "Training",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["leash-greetings", "loose-leash-walking", "recall", "barking"],
  sources: [s.akcLeashAggression, s.akcDogGreetings, s.merckBehavior, s.avsabHumaneTraining],
  faqs: [
    {
      question: "Is leash reactivity the same as aggression?",
      answer:
        "Not by the look of it. The AKC’s leash article, as the greetings page already uses it, separates three ideas. Aggression, in the definition that article quotes, is behavior used to make a trigger go away. Reactivity is arousal that looks excessive, such as barking or lunging. Frustration is what happens when the leash blocks a goal, including a greeting the dog wants. The same display can come from different motives. Describe what you saw. Do not pick a label at home and train from it.",
    },
    {
      question: "He is friendly. Why does the leash make him worse?",
      answer:
        "Friendly is not the same as comfortable with a stranger’s dog at the end of a tight line. The AKC says most adult dogs are selective about strange dogs, and that letting your dog greet every dog you see can lead to longer-term problems. A tight line also stops the dog from using the space he would use off leash. Make space. Do not march him into the greeting to prove he is nice.",
    },
    {
      question: "Should I let him say hello so he gets it out of his system?",
      answer:
        "No. The AKC says most adult dogs do not want to be greeted by strange dogs, and that an uninvited greeting can end in a lunge, a fight, or a dog who is nervous afterward. Ask the other handler. If you do not know the dog, cross the street.",
    },
    {
      question: "When do I stop and call someone?",
      answer:
        "If the dog growls, snaps, or has bitten, or if you are afraid of the next dog, the AKC says to get a professional: a behavior consultant, a trainer with experience in this problem, or a veterinary behaviorist. There is no single plan. Also call your veterinarian if the behavior is new. Merck notes that pain lowers the threshold for fear and aggression.",
    },
  ],
  sections: [
    {
      heading: "Name the walk before you correct it",
      paragraphs: [
        "A Golden who barks and lunges looks like one problem and may be three. The leash-greetings article is the longer version of the AKC’s split: aggression, reactivity, and frustration. A dog who wants to say hello and cannot is not the same student as a dog who wants the other dog to leave. Both can bark. Training them as if they were the same dog makes one of them worse.",
        "Film a pass from the side if you can do it safely. Note the distance where the barking starts, whether the dog’s weight goes forward or back, and whether he can take food. That note is what you bring to a trainer. A slogan about dominance is not.",
      ],
      links: [
        { href: "/library/golden-retriever-growling", label: "Golden Retriever growling" },
        { href: "/library/leash-greetings", label: "Other dogs on the leash" },
        { href: "/library/loose-leash-walking", label: "Loose-leash walking" },
      ],
    },
    {
      heading: "Distance is the training, at the start",
      paragraphs: [
        "The AKC’s practical line is space. Cross the street. Turn around before the explosion. A Golden who is already barking is not in a learning moment. Pay him for looking at you while the other dog is still far enough that he can think. The recall article is the cue you use to leave, not a trick you proof in the middle of a lunge.",
        "Do not yank, shout, or use a prong or a shock because the breed is supposed to be friendly and this display embarrasses you. AVSAB’s position, used throughout the training pages, is that aversive methods are not necessary. Pain also belongs on the list. Merck notes that pain lowers the threshold. A new lunge gets a veterinary look, not a harsher collar.",
      ],
      links: [
        { href: "/library/recall", label: "Recall" },
        { href: "/library/pain-signs", label: "Pain signs owners miss" },
      ],
    },
    {
      heading: "Hellos are a separate sport",
      paragraphs: [
        "Play with known, healthy, compatible dogs is a different plan from a sidewalk hello. The AKC says most puppies are social and most adults become selective. An uninvited greeting on a tight line is how a sociable Golden learns that other dogs predict a fight or a frustrated yank. Ask, or skip it.",
        "If you are afraid, hire help before you “socialize it out” at a dog park. The park is the place the socialization article says to avoid for puppies, and it is a poor classroom for a dog who already lunges. The greetings article is the rest of the passing skill. This page is the search that calls it reactivity.",
      ],
      links: [
        { href: "/library/socialization-and-vaccines", label: "Socialization during the vaccine series" },
        { href: "/library/barking", label: "Barking at the door" },
      ],
    },
  ],
};
