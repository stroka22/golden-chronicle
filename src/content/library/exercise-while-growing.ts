import { sources } from "@/content/sources";
import type { Article } from "@/content/types";

export const exerciseWhileGrowing: Article = {
  slug: "exercise-while-growing",
  title: "Exercise while growing: protecting young joints",
  summary:
    "Young Goldens need daily exercise, but growing joints do best with moderate, self-paced activity. What that looks like, what to postpone, and what to ask your vet.",
  stage: "adolescent",
  reviewed: "2026-12-08",
  readingMinutes: 2,
  sections: [
    {
      heading: "Growing bodies, big enthusiasm",
      paragraphs: [
        "A young Golden will happily keep going long after they should stop. That enthusiasm is part of their charm, and it is why the people around them need to set sensible limits while bones and joints are still developing.",
        "The American Kennel Club (AKC) recommends consulting a veterinarian before starting strenuous or high-impact activities that might stress a Golden’s bones and joints. The Golden Retriever Club of America (GRCA) lists overfeeding, neutering before maturity, and “possibly certain types of exercise” among the environmental factors that may increase the risk and severity of hip dysplasia. That careful wording is a good reason to be moderate rather than a reason to worry.",
      ],
    },
    {
      heading: "What moderate, self-paced exercise looks like",
      paragraphs: [
        "Self-paced means your dog can slow down, sniff, and stop whenever they like. Good choices for a growing Golden include:",
      ],
      bullets: [
        "free play in a safe, fenced area, with breaks for rest;",
        "sniffing walks at the dog’s pace, on varied, forgiving ground;",
        "swimming in calm, safe water, always supervised;",
        "short, low retrieves on soft ground, rolling the ball rather than throwing it high;",
        "play with a friendly, well-matched dog;",
        "training games and puzzles that work the mind as well as the body.",
      ],
    },
    {
      heading: "What to postpone or limit",
      paragraphs: [
        "Forced, repetitive exercise is the kind to be careful with, because a young dog cannot choose to stop. Talk to your vet before starting:",
      ],
      bullets: [
        "long runs or bike rides with your dog alongside, especially on pavement;",
        "repeated jumping, high leaps for flying discs, and sharp twisting turns;",
        "full-height agility jumps or other high-impact sports;",
        "long sessions on stairs or steep hills.",
      ],
    },
    {
      heading: "Watch the dog, not the clock",
      paragraphs: [
        "Every Golden is different, so let your dog’s body tell you when enough is enough. Lagging behind, lying down mid-walk, or seeming stiff after rest are signs to call it a day.",
        "Limping, ongoing stiffness, or reluctance to climb stairs or jump into the car are reasons to see your veterinarian rather than to wait and see. Ask your vet, too, when your Golden is mature enough to begin more demanding activities.",
      ],
    },
    {
      heading: "Lean and active go together",
      paragraphs: [
        "A lean body puts less load on growing joints. GRCA notes that regular, moderate exercise and weight control are important in managing dogs with hip dysplasia, even those without symptoms. Those same habits serve every young Golden well.",
      ],
    },
  ],
  sources: [sources.akcGolden, sources.grcaParents, sources.avmaPetOwners],
  related: ["healthy-growth-puppy-feeding"],
  links: [
    {
      href: "/library/running",
      label: "Running with a Golden Retriever",
      description: "When the AKC says a dog is old enough to run, and how to build distance without cooking a double coat.",
    },
    {
      href: "/library/repetitive-fetch",
      label: "Fetch, shoulders, and repetition",
      description: "Why a Golden will chase a ball longer than the joints can afford, and how to keep the throws short.",
    },
    {
      href: "/library/puppy-limping",
      label: "Limping in a Golden puppy",
      description: "Why a limp in a growing Golden is an exam, and why jogging is not the treatment.",
    },
  ],
};
