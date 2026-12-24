import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const doGoldensLikeWater: LibraryArticle = {
  slug: "do-goldens-like-water",
  title: "Do Goldens like water?",
  description:
    "Many do. The breed story is not a swimming test, and a puppy who is thrown in does not learn to like it.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["swimming-safety", "when-puppies-can-swim", "ear-infections", "dock-diving"],
  sources: [s.akcSwimming],
  faqs: [
    {
      question: "Do all Goldens swim?",
      answer:
        "No. The swimming article says many love water and many is not all. A bloodline is not a lesson. A Golden who has never seen a pool does not inherit a map of the steps. Some wade and refuse the deep end. That dog is still a Golden.",
    },
    {
      question: "Should I throw him in so he learns?",
      answer:
        "No. The American Kennel Club’s swimming guidance, as that article uses it, starts with a vest and an entry the dog chooses. Tossing a dog off a dock can create fear or a dog who panics and climbs you. Teach the exit before the middle.",
    },
    {
      question: "When can a puppy swim?",
      answer:
        "This site will not invent a week. Puppies can be introduced gently and should not swim for exercise the way an adult might. Short, warm, supervised paddles. If the puppy shivers, leave. The puppy-swim article is that introduction.",
    },
    {
      question: "Does swimming replace a walk?",
      answer:
        "A swim can be part of the day. It is not a reason to skip the rest of the dog’s life, and it is a reason to dry the ears. The ear article is why a swimmer who shakes and smells needs a veterinarian, not another lap.",
    },
  ],
  sections: [
    {
      heading: "A retrieving history is not a personal preference",
      paragraphs: [
        "Golden Retrievers were developed to work in water. The swimming article says that plainly, and then says the next true thing: many love to swim, many does not mean all, and a bloodline is not a lesson. Assume your dog needs to learn the exit before the middle. Pools, canals, and boat ladders are where dogs drown in sight of their people.",
        "If you want a dog who will swim, meet the adult dogs and watch them near water. Do not buy a puppy on a caption. If you do not want a wet dog in the house, hear that many Goldens will find the water anyway, and plan the towels.",
      ],
      links: [
        { href: "/library/golden-retriever-afraid-of-water", label: "Golden Retriever afraid of water" },
        { href: "/library/swimming-safety", label: "Swimming safety for Golden Retrievers" },
        { href: "/library/when-puppies-can-swim", label: "When a Golden puppy can swim" },
      ],
    },
    {
      heading: "Liking water is not the same as being safe in it",
      paragraphs: [
        "The AKC approach the swimming article follows is a flotation vest, fitted at home, and a first experience that is fun rather than scary. Do not pull the dog in. Start where they can stand. You are in the water if the water is deep enough to matter. End while it is still a game.",
        "Natural water adds cold, current, drop-offs, algae, and wildlife. The algae article and the swimming article’s cautions are the posted signs you obey. A dog who loves the lake does not get a longer session because of that love.",
      ],
      links: [
        { href: "/library/harmful-algae", label: "Algae and lakes" },
        { href: "/library/dock-diving", label: "Dock diving with a Golden Retriever" },
      ],
    },
    {
      heading: "After the fun",
      paragraphs: [
        "Rinse chlorine, salt, and pond water. Dry the ears you can see without pushing anything down the canal. The ear-infection article is the dog who swims and then smells. One paddle is not a diagnosis. Ignoring a smelly ear is.",
        "A Golden who is afraid of water is allowed to stay afraid. Forcing a retrieve off a dock is how a dislike becomes a panic. Shallow, chosen, and over is a complete swim day.",
      ],
      links: [
        { href: "/library/ear-infections", label: "Ear infections in Golden Retrievers" },
        { href: "/library/how-often-to-bathe", label: "How often to bathe a Golden Retriever" },
        { href: "/library/best-dog-pool-for-golden-retrievers", label: "Best dog pool for Golden Retrievers" },
      ],
    },
  ],
};
