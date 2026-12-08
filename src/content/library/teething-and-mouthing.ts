import { sources } from "@/content/sources";
import type { Article } from "@/content/types";

export const teethingAndMouthing: Article = {
  slug: "teething-and-mouthing",
  title: "Teething and mouthing: living with a retriever’s mouth",
  summary:
    "Goldens were bred to carry things, and puppies explore the world with their teeth. How to teach a soft mouth, get through teething, and keep your puppy and your shoes safe.",
  stage: "puppy",
  reviewed: "2026-12-08",
  readingMinutes: 2,
  sections: [
    {
      heading: "A mouth made for carrying",
      paragraphs: [
        "The American Kennel Club (AKC) describes the Golden as a breed built to retrieve waterfowl for hours on end. Carrying things is part of who they are, and many Goldens greet the people they love with a toy, a shoe, or a sock held proudly in their mouth.",
        "Puppies take this further. They explore everything with their mouths, including hands, sleeves, and furniture. That is normal. The goal is not to stop a puppy using their mouth, but to teach them what to chew and how gently to touch people.",
      ],
    },
    {
      heading: "Getting through teething",
      paragraphs: [
        "During the early months, puppies lose their baby teeth and grow their adult teeth, and chewing helps. Offer a few safe chew toys with different textures, and rotate them so they stay interesting. Some puppies enjoy a chilled, damp washcloth to chew while you supervise.",
        "If you notice a baby tooth that has not fallen out beside an adult tooth, or bleeding or swelling that worries you, mention it to your veterinarian.",
      ],
    },
    {
      heading: "Teaching a soft mouth",
      paragraphs: ["Gentle, consistent responses work better than scolding:"],
      bullets: [
        "When teeth meet skin, pause the game and go still for a moment, then offer a toy instead.",
        "Praise and keep playing when your puppy chooses the toy.",
        "Avoid rough games with hands, which teach that hands are toys.",
        "Notice when bitiness rises. An overtired puppy is often the mouthiest puppy, and a nap in a quiet crate can help more than any correction.",
      ],
    },
    {
      heading: "Protecting puppy and home",
      paragraphs: [
        "Puppy-proof the way you would for a toddler. Tuck away cords, keep shoes, socks, and children’s toys off the floor, and store medications, cleaning products, and foods that are unsafe for dogs out of reach. Choose toys that suit a growing retriever’s size, supervise chews, and throw away toys once they start to break apart.",
        "If you think your puppy has swallowed something they should not have, call your veterinarian promptly rather than waiting to see what happens.",
      ],
    },
    {
      heading: "Start tooth care early",
      paragraphs: [
        "AKC recommends that a Golden’s teeth be brushed often. Teething is a good time to get your puppy used to having their mouth handled: short, gentle touches, a finger along the gums, and a reward afterward. Use a toothpaste made for dogs, and ask your vet to show you how at a puppy visit.",
      ],
    },
  ],
  sources: [sources.akcGolden, sources.avmaPetOwners],
  links: [
    {
      href: "/library/bite-inhibition",
      label: "Mouthing and bite inhibition after teething",
      description: "What to do when the adult teeth are in and the mouth is still on skin, sleeves, and children’s arms.",
    },
  ],
};
