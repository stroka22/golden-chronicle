import { sources } from "@/content/sources";
import type { GuideChapter } from "@/content/types";

export const theFirstWeek: GuideChapter = {
  slug: "the-first-week",
  chapter: 6,
  title: "The first week",
  summary:
    "Bringing your Golden home: the journey, the first night, simple routines, and keeping the first days calm, kind, and unhurried.",
  reviewed: "2026-12-08",
  readingMinutes: 3,
  healthNote: false,
  sections: [
    {
      heading: "The journey home",
      paragraphs: [
        "If you can, bring your Golden home at the start of a quiet few days. Take a helper, so one person can drive while the other comforts the puppy, along with towels, a leash, and paper towels for accidents. A secured crate or a helper’s lap both work for a short trip; ask the breeder or rescue for advice on a longer journey.",
      ],
    },
    {
      heading: "The first hours",
      paragraphs: [
        "When you arrive, carry your puppy straight to the spot where you want them to relieve themselves, wait, and praise quietly when they go. Then let them explore one or two safe rooms at their own pace. Keep visitors to a minimum for now. Everything is new, and a puppy who has just left their littermates needs calm far more than a welcome party.",
      ],
    },
    {
      heading: "The first night",
      paragraphs: [
        "Expect some crying. With the crate beside your bed, you can reassure your puppy with your voice and take them out when they need to go, calmly and without play, before settling them back down. The nights usually grow quieter as your puppy settles in.",
      ],
    },
    {
      heading: "Build a simple routine",
      paragraphs: [
        "Puppies learn fastest when life is predictable. Aim for regular mealtimes, frequent trips outside, especially after waking, eating, and playing, and plenty of naps. Young puppies sleep a great deal, and an overtired puppy is often a bitey one.",
      ],
      bullets: [
        "Begin gentle handling of paws, ears, and mouth, and a soft brush, a little at a time, with treats.",
        "Start using your puppy’s name and a few simple cues, rewarded generously.",
        "Teach children to sit on the floor for cuddles, and to let a sleeping puppy sleep.",
        "Book the first vet visit for the first days at home, or as your breeder or rescue advises.",
      ],
    },
    {
      heading: "Gentle socialization begins",
      paragraphs: [
        "The American Kennel Club (AKC) recommends gently exposing a Golden puppy to a wide variety of people, places, and situations between about seven weeks and four months of age. In the first week, keep it small and pleasant: new sounds at home, a visitor or two, a short car ride. Ask your vet when it will be safe to venture further.",
      ],
    },
    {
      heading: "Keep the first pages",
      paragraphs: [
        "The first photograph, the drive home, the first night: these are the opening lines of your Golden’s story, and they are easy to lose in the blur of a busy week. Write them down while they are fresh. Gotcha Day makes a natural first entry in a Chronicle.",
      ],
    },
  ],
  sources: [sources.akcGolden],
  library: ["crate-and-house-training", "puppy-socialization"],
  links: [
    {
      href: "/library/puppy-weeks-8-to-10",
      label: "A Golden puppy’s first weeks at home",
      description: "Weeks 8 to 10: a vet visit, a crate that is a bedroom, and socialization that is not a dog park.",
    },
    {
      href: "/library/puppy-diarrhea",
      label: "Puppy diarrhea in the first week",
      description: "Which stools can wait for the booked visit, and which ones are a same-day emergency.",
    },
  ],
};
