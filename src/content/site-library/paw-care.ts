import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const pawCare: LibraryArticle = {
  slug: "paw-care",
  heroImage: {
    src: "/images/articles/golden-retriever-paw-held-gently-living-room.webp",
    alt: "A relaxed Golden Retriever lying on a living-room rug while its owner gently holds and checks its front paw",
    caption: "An owner gently checking a Golden's paw.",
  },
  title: "Paw care and pad cracks",
  description:
    "Pad hair, salt, hot pavement, and foxtails: the foot checks the AKC and the ASPCA already put on a Golden’s week.",
  metaTitle: "Cracked Dog Paws: Causes and Pad Care · Golden Chronicle",
  metaDescription:
    "Cracked dog paws and paw pads: check a Golden’s feet weekly, see what salt, hot pavement, snow, and foxtails do to pads, and when cracked pads need a vet.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["nail-trims", "hot-pavement", "winter-paws", "foxtails"],
  sources: [s.akcGrooming, s.akcPavement, s.aspcaCold],
  faqs: [
    {
      question: "How short should the hair between the pads be?",
      answer:
        "The AKC grooming guidance, as the coat article uses it, says trim that hair level with the pad so ice, salt, and foxtails have less to hold, and so the foot can grip tile. Blunt scissors if you are new to it. If the dog will not hold still, it is a second session or a groomer, not a wrestle.",
    },
    {
      question: "The pads are cracked. What now?",
      answer:
        "A crack, a blister, or a dog who licks one foot without stopping is a call, not another layer of kitchen wax. The pavement article is Dr. Klein’s warning that dry, cracked pads burn more easily. Ask your veterinarian what belongs on a pad. The ASPCA’s winter example of a protectant is petroleum jelly, and they still say to ask if your clinic prefers something else.",
    },
    {
      question: "How do I know the sidewalk is too hot?",
      answer:
        "The AKC pavement article quotes Dr. Jerry Klein: if the air is 85 degrees Fahrenheit and stays elevated, the ground may already be too hot, and the test is your hand on the surface for ten seconds. If you cannot hold it, the dog should not walk there. Grass and a cooler hour are the fix. Booties do not make noon on asphalt a good idea.",
    },
    {
      question: "He is limping after a walk. Is it a long nail?",
      answer:
        "Look. A long nail, a cracked pad, a foxtail, and a sprain can all be one limp. The nail article is the click on the floor. The foxtail article is the grass-awn you may not see the end of. If you cannot find a simple end, call.",
    },
  ],
  sections: [
    {
      heading: "The foot is a weekly look",
      paragraphs: [
        "A Golden’s feet collect the week: salt, sand, seed heads, and hair that mats between the pads. The grooming article says that hair reduces traction and holds debris, and that nails that click are too long. Pad hair and nails are the same sitting if the dog is calm. The nail article is the quick. This page is the rest of the foot.",
        "Check between the pads after hikes and after winter walks. The ASPCA tells owners to pull snowballs out, wash and dry the feet and the belly, and look for cracks and redness. A towel by the door is the system. A dog who licks the melt off the fur is eating the sidewalk.",
      ],
      links: [
        { href: "/library/nail-trims", label: "Nail trims" },
        { href: "/library/winter-paws", label: "Winter paws" },
        {
          href: "/library/best-paw-balm-for-golden-retrievers",
          label: "Best paw balm for Golden Retrievers",
        },
        {
          href: "/library/best-boots-for-golden-retrievers",
          label: "Best boots for Golden Retrievers",
        },
        { href: "/library/grooming-and-shedding", label: "Grooming and shedding" },
      ],
    },
    {
      heading: "Heat from below",
      paragraphs: [
        "You are in shoes. The dog is not. Dr. Klein’s ten-second hand test is the check for pavement, sand, metal, and concrete. The ASPCA adds that a dog close to hot asphalt heats the whole body, not only the feet. Burned pads and an overheated dog can be the same walk. The summer-heat article is the cooling steps if the dog is in distress. A paw balm is not that treatment.",
        "Puppies’ pads are easier to blister, which is Klein’s point in the pavement article. The first long walk of a hot season is a common time for sore feet. Shorten it. Do not “toughen them up” at noon.",
      ],
      links: [
        { href: "/library/hot-pavement", label: "Hot pavement and paw pads" },
        { href: "/library/summer-heat", label: "Summer heat beyond Florida" },
      ],
    },
    {
      heading: "What is stuck, not just dry",
      paragraphs: [
        "Foxtails and grass awns ride in the hair between the pads and work inward. The foxtail article is why a lick that will not stop after a dry-grass walk is a veterinary look. Trim the hair so there is less to hold the seed. Do not dig in a hole you cannot see the bottom of.",
        "Bleeding, a nail torn from the bed, or a pad split open is a clinic visit. A Golden who is sore on one toe after the dog park may have been stepped on. Rest it and call if the limp is still there after a quiet evening. Do not wrap a foot so tightly that the wrap becomes the injury.",
      ],
      links: [
        { href: "/library/foxtails", label: "Foxtails and grass awns" },
        { href: "/library/puppy-limping", label: "Limping in a Golden puppy" },
        { href: "/library/golden-retriever-licking-paws", label: "Why is my Golden Retriever licking its paws?" },
      ],
    },
  ],
};
