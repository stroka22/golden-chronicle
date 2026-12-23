import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const bikingWithADog: LibraryArticle = {
  slug: "biking-with-a-dog",
  title: "Biking with a dog",
  description:
    "Why a bike is a faster, less stoppable version of the run the AKC already limits, and why a neck collar is the wrong clip.",
  stage: "adult",
  topic: "Safety",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["running", "hot-pavement", "leash-reactivity", "stairs-and-growth-plates"],
  sources: [s.akcRunning, s.akcPuppyExercise, s.akcPavement, s.akcLargeBreed],
  faqs: [
    {
      question: "When is a Golden old enough?",
      answer:
        "Not as a puppy. The AKC’s running article says that for most breeds you wait until about a year and a half, because bones are still growing. Its puppy-exercise article puts sustained leash jogging for large breeds at about 12 to 18 months. A bike is at least that demand. Ask your veterinarian about this dog before the first ride.",
    },
    {
      question: "Can I clip the leash to a collar?",
      answer:
        "No. A sudden stop or a lunge loads whatever you clipped. The car-travel guidance on this site uses a harness rather than letting a collar take a sudden load. A bike line should not go to the neck either. Attach nothing until the dog already trots calmly beside you on foot. This page will not name a product.",
    },
    {
      question: "What if the dog lunges at other dogs?",
      answer:
        "Do not get on the bike. A lunge that is annoying on foot can pull a rider over. The leash-reactivity article comes first. A bike is not a tool for wearing that problem out.",
    },
  ],
  sections: [
    {
      heading: "The running limits still apply",
      paragraphs: [
        "The AKC’s running guidance starts with the individual dog and with age. Running is generally not safe for puppies. For most breeds, wait until about a year and a half. Large-breed leash jogging is placed at about 12 to 18 months, with a warning about hard surfaces while growth plates are soft. A bicycle asks for the same trot, at a speed the dog cannot negotiate and you cannot stop as quickly as you can on foot.",
        "Read the running article before this one. Warm up, carry water, and stop when the dog lags or pants past recovery. Dogs keep going to please you. A Golden will.",
      ],
      links: [
        { href: "/library/running", label: "Running" },
        { href: "/library/stairs-and-growth-plates", label: "Growth plates" },
      ],
    },
    {
      heading: "Attachment is the extra risk",
      paragraphs: [
        "On foot, you can drop a leash. Beside a bike, a taut line is attached to a moving machine. Do not tie that line to a collar, and do not tie it where you cannot release it. Practice the position at a walk, off the bike, until the dog stays beside you without forging or crossing in front of the wheel.",
        "If the dog does not already walk on a loose leash, the bike will not teach it. It will teach a yank at a higher speed.",
      ],
      links: [{ href: "/library/leash-reactivity", label: "Leash skills" }],
    },
    {
      heading: "Pavement and heat",
      paragraphs: [
        "The AKC’s chief veterinarian, Dr. Jerry Klein, says that if you cannot rest your hand on the pavement for ten seconds, it is too hot for paws, and that hot pavement can raise a dog’s temperature. A bike covers hot ground faster. It does not make the ground cooler. Move to a cooler hour or skip the outing.",
        "Skip the ride in the hour around a large meal for the same reason the running article points at bloat risk. And never leave the dog in a parked car at the trailhead.",
      ],
      links: [
        { href: "/library/hot-pavement", label: "Hot pavement" },
        { href: "/library/bloat-and-gdv", label: "Bloat" },
      ],
    },
  ],
};
