import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const hiking: LibraryArticle = {
  slug: "hiking",
  title: "Hiking with a Golden Retriever",
  description:
    "How to take a Golden on a trail without treating heat, pavement, foxtails, or a long mileage jump as part of the scenery.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["exercise-needs", "hot-pavement", "foxtails", "heat-safety-in-florida"],
  sources: [s.akcPavement, s.aspcaHeat, s.akcLargeBreed],
  faqs: [
    {
      question: "How many miles can a Golden hike?",
      answer:
        "This page will not print a number. Build distance gradually, on the dog in front of you. The exercise article says a dog who spent the month on the couch is not ready for the trail you have been walking all season. Soreness the next morning is a reason to rest and call, not to walk it off.",
    },
    {
      question: "Is a dirt trail safe when the air is hot?",
      answer:
        "Dirt is kinder than asphalt, and heat is still heat. The AKC’s pavement guidance, from Dr. Jerry Klein, uses a practical cue: if the air is 85 degrees Fahrenheit and stays elevated, the ground may already be too hot, and the ten-second hand test decides the surface. The ASPCA notes that a dog close to the ground heats up quickly. Start early, carry water, and turn around.",
    },
    {
      question: "Can a puppy do the same hike?",
      answer:
        "No. The large-breed guidance cited in the exercise article treats repetitive impact while growth plates are open as something to avoid, with fusion often around 16 to 18 months. A short, sniffy walk on forgiving ground is the puppy version. The full trail waits.",
    },
    {
      question: "Should I let him off leash on the trail?",
      answer:
        "Only where it is legal and the recall is boringly reliable, which a distracting trail is a poor place to discover it is not. Wildlife, drop-offs, and other dogs are the reason the leash stays on. A long line is a middle step. A vanished Golden is not a hiking style.",
    },
  ],
  sections: [
    {
      heading: "The trail is exercise, with extra hazards",
      paragraphs: [
        "A hike can be a good day for an adult Golden who already walks. It is still a week you build, not a summit you add because the weather app looked nice. The exercise article is the rule: increase distance gradually, watch the dog rather than the mileage, and stop when the dog lags or looks frantic. Willingness is common in this breed. It is not a clearance.",
        "Puppies and sore seniors get a shorter version. Growth plates, arthritis, and a dog who is stiff the next day are reasons to leave the long loop for another year or another dog. Ask your veterinarian before you turn a hobby into a training plan.",
      ],
      links: [
        { href: "/library/exercise-needs", label: "Exercise needs through a Golden’s life" },
        { href: "/library/exercise-by-age", label: "Daily exercise by age" },
        { href: "/library/arthritis", label: "Arthritis in dogs" },
      ],
    },
    {
      heading: "Heat, feet, and the plants that stick",
      paragraphs: [
        "Dr. Klein’s ten-second test is the pavement check: if you cannot hold your hand on the surface comfortably, the dog should not walk there. Trailheads and road crossings are often the hot part, even when the woods are shaded. The ASPCA’s hot-weather point is the dog’s position. They are closer to the ground than you are. Midday on exposed rock is a poor plan. Carry more water than you think the dog will drink, and offer it before the dog is frantic.",
        "Foxtails and grass awns ride home in feet, ears, and noses. The foxtail article is why a limp after a dry-grass trail is a call, not a rest day you diagnose yourself. Check pads and ears before you get in the car. A coat full of burrs is the grooming article’s problem on a delay. Brush them out before they felt.",
      ],
      links: [
        { href: "/library/hot-pavement", label: "Hot pavement and paw pads" },
        { href: "/library/foxtails", label: "Foxtails and grass awns" },
        { href: "/library/summer-heat", label: "Summer heat beyond Florida" },
      ],
    },
    {
      heading: "Water on the route is not a swimming pool",
      paragraphs: [
        "A creek can be a drink, a swim, or a drop-off. The swimming article is the vest, the exit, and the reason you do not throw a tired dog in to cool off. Algae and posted warnings apply on a trail the same as at a boat ramp. If the dog vomits, seems drunk, or collapses after a swim or a hot climb, that is a veterinary emergency, not a sit in the shade you wait out.",
        "Leash, water, a way to carry the dog if a paw fails, and a phone. Identification that is registered. The microchip article is why the tag and the chip both come. A beautiful trail does not change the physics of a large dog in the heat.",
      ],
      links: [
        { href: "/library/swimming-safety", label: "Swimming safety for Golden Retrievers" },
        { href: "/library/harmful-algae", label: "Algae and lakes" },
        { href: "/library/microchips", label: "Microchips" },
      ],
    },
  ],
};
