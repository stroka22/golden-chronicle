import { sources } from "@/content/sources";
import type { Article } from "@/content/types";

export const crateAndHouseTraining: Article = {
  slug: "crate-and-house-training",
  title: "Crate and house training, kindly",
  summary:
    "How to make a crate a calm den rather than a cage, and how routine, timing, and quiet praise help a Golden puppy learn where to go.",
  stage: "puppy",
  reviewed: "2026-12-08",
  readingMinutes: 3,
  sections: [
    {
      heading: "Why a crate helps",
      paragraphs: [
        "Used well, a crate gives a puppy a safe, quiet place to rest, and gives you a way to prevent accidents and chewing when you cannot watch. It is a bedroom, not a jail. A crate should never be used as punishment, and a puppy should not spend most of the day in one.",
        "The American Kennel Club describes Goldens as eager to please and relatively easy to train. That makes the first weeks at home a good time to build habits that last.",
      ],
      links: [
        { href: "/gear/best-crates", label: "Best crates and gates for Golden Retrievers" },
      ],
    },
    {
      heading: "Make the crate a good place to be",
      paragraphs: ["A few small choices make a big difference:"],
      bullets: [
        "Choose a crate with room to stand, turn around, and lie down. A divider lets an adult-sized crate grow with your puppy.",
        "Put it where the family is, not in a far-off room. A crate near your bed can help a new puppy settle at night.",
        "Add soft bedding, unless your puppy chews it, and a safe chew toy.",
        "Feed meals in the crate with the door open, and toss treats inside for your puppy to find.",
        "Start with short, calm stays while you are nearby, and build up slowly.",
      ],
      links: [
        { href: "/gear/best-dog-beds", label: "Dog bed picks for Golden Retrievers: sizes, foam and covers" },
        { href: "/library/crate-size", label: "Choosing the right crate size" },
      ],
    },
    {
      heading: "House training is mostly timing",
      paragraphs: [
        "Puppies learn where to go by going in the right place, again and again, and being rewarded for it. Take your puppy out to the same spot:",
      ],
      bullets: [
        "right after waking up, including from naps;",
        "after meals and big drinks of water;",
        "after play or excitement;",
        "whenever they come out of the crate;",
        "last thing before bed.",
      ],
    },
    {
      heading: "Reward, supervise, repeat",
      paragraphs: [
        "When your puppy goes in the right place, praise quietly and offer a small treat right away, outside, not after you come back in. Indoors, keep your puppy where you can see them. When you cannot, use the crate or a puppy-safe pen.",
        "Accidents will happen. If you catch one in progress, calmly scoop your puppy up and take them outside. If you find one later, simply clean it up; punishment after the fact teaches a puppy to fear going in front of you, not where to go. A cleaner made for pet accidents helps remove the smell that draws a puppy back to the same spot.",
      ],
    },
    {
      heading: "Nights, setbacks, and patience",
      paragraphs: [
        "Young puppies may need a trip outside during the night. Keep these trips quiet and boring, with no play, and go straight back to bed.",
        "Progress is rarely a straight line, and every puppy is different. If your puppy suddenly has many more accidents, seems to strain, or needs to go far more often than usual, call your veterinarian, because a health problem can look like a training problem.",
      ],
    },
  ],
  sources: [sources.akcGolden, sources.avmaPetOwners],
  links: [
    {
      href: "/library/house-training-an-adult",
      label: "House training an adult rescue Golden",
      description: "The same timing and rewards, when the dog is grown and the early history is a kennel, a yard, or a blank.",
    },
  ],
};
