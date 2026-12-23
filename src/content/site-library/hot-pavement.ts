import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const hotPavement: LibraryArticle = {
  slug: "hot-pavement",
  title: "Hot pavement and Golden Retrievers",
  description:
    "The AKC’s ten-second hand test for paws, why asphalt heats a dog from below, and how burned pads and heatstroke show up on the same walk.",
  stage: "all",
  topic: "Safety",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["summer-heat", "heat-safety-in-florida", "running", "exercise-needs"],
  sources: [s.akcPavement, s.aspcaHeat, s.avmaFirstAid],
  faqs: [
    {
      question: "How do I know if the sidewalk is too hot?",
      answer:
        "The AKC quotes its chief veterinarian, Dr. Jerry Klein: place your hand comfortably on the pavement for ten seconds. If it is too hot for your hand, it is too hot for the dog’s paws. He also says that when the air is 85 degrees Fahrenheit and stays up, the ground may already be unsafe. The test works on sand, metal, and concrete, not only on asphalt.",
    },
    {
      question: "Can hot pavement cause more than sore feet?",
      answer:
        "Yes. Dr. Klein says hot pavement can raise a dog’s body temperature and contribute to heatstroke, and the ASPCA notes that a dog close to hot asphalt heats up quickly. Burned pads and an overheated dog can be the same walk. The summer-heat article has the AVMA cooling steps.",
    },
    {
      question: "Do booties solve it?",
      answer:
        "They can protect pads, and many dogs need practice before they will walk in them. Fit them at home, snug enough to stay on and not so tight that they rub. Booties do not make a noon run on blacktop a good idea. Move the walk to grass or to a cooler hour when you can.",
    },
    {
      question: "What if the pads are already red or blistered?",
      answer:
        "Stop the walk, get off the hot surface, and call your veterinarian. Do not put the dog back on the same sidewalk to “see if they walk it off.” If the dog is also panting hard, weak, or collapsing, treat it as possible heatstroke and go to a clinic. The AVMA’s first-aid steps are in the summer-heat article.",
    },
  ],
  sections: [
    {
      heading: "The ground is hotter than the forecast",
      paragraphs: [
        "You are wearing shoes. Your Golden is not. The American Kennel Club’s pavement article quotes Dr. Jerry Klein, its chief veterinarian: pavement, asphalt, and artificial grass can get hot enough to blister and burn pads, and puppies’ pads are especially easy to damage. His temperature cue is practical. If the air is 85 degrees Fahrenheit and stays elevated, the ground may be too hot for a safe walk. His test is simpler than a thermometer. Rest your hand comfortably on the surface for ten seconds. If you cannot, the dog should not walk there. He says the same check works for sand, metal, and concrete.",
        "The ASPCA makes the body-position point. A dog is close to the ground, so hot asphalt heats the whole animal, not only the feet, and pads can burn. Do not linger. A Golden who will walk until you turn around will also walk across a parking lot that is hurting them. You are the one with the hand test and the choice to cross on the grass.",
      ],
    },
    {
      heading: "Pads, and the first long walk of the season",
      paragraphs: [
        "Dr. Klein notes that pads need to acclimate, and that the first long walk or jog of a warm season often blisters feet. Walking on pavement in cool weather is how he suggests toughening them, before you need that toughness in July. Dry, cracked pads burn more easily. If you use a moisturizer, ask your veterinarian what belongs on a pad and what is just a kitchen product. Booties help some dogs. Introduce them at home, on a calm dog, for a minute at a time. A boot that twists or comes off at a trot is a new injury.",
        "Scorching surfaces are not only city sidewalks. Boat decks, metal grates, playground rubber, and sand at the beach fail the same hand test. The Florida heat article already says this for sand and docks. It is true in every state that owns a parking lot. If the surface fails the test, carry a small dog, wait, or change the route. A Golden is not small. The route changes.",
      ],
      links: [
        { href: "/library/heat-safety-in-florida", label: "Heat safety for Goldens in Florida" },
        { href: "/library/running", label: "Running with a Golden Retriever" },
        {
          href: "/library/best-boots-for-golden-retrievers",
          label: "Best boots for Golden Retrievers",
        },
      ],
    },
    {
      heading: "When sore feet are becoming heatstroke",
      paragraphs: [
        "Dr. Klein’s article separates a burned pad from a rising body temperature and then connects them: hot pavement can contribute to heatstroke. He describes a normal resting temperature of about 99 to 102.5 degrees Fahrenheit, heat stress over 104, and heatstroke, over 106, as an emergency. The ASPCA tells owners to treat a temperature over 104, collapse, frantic panting, and bloody diarrhea or vomit as overheating. You do not need both charts memorized. You need to stop and get to a clinic if the dog is in distress.",
        "Cooling on the way follows the AVMA brochure, not a guess. Shade or a cool room. Towels with room-temperature water on the neck, armpits, and groin. A fan. No tub of cold water. The summer-heat article writes those steps out. Do not stand on the hot pavement while you decide. Move first.",
      ],
      links: [
        { href: "/library/summer-heat", label: "Summer heat and Golden Retrievers" },
      ],
    },
    {
      heading: "A walk you can still take",
      paragraphs: [
        "Early and late. Grass when the sidewalk fails the hand test. Water before the dog is desperate. A route you are willing to shorten. The exercise article’s point still holds: a Golden needs a daily outlet, and the outlet does not have to be the mile you wanted. Indoor training, a sniff in a shaded yard, or a retrieve of five throws on grass can be the day.",
        "After you come inside, look at the pads. Redness, blisters, or a dog who licks one foot without stopping is a call, not a wait-until-Monday. Tell the clinic how long you were on the hard surface and what the air temperature was. Next time, the hand test happens before the leash clicks, not after the limp.",
      ],
      links: [
        { href: "/library/exercise-needs", label: "Exercise needs through a Golden’s life" },
      ],
    },
  ],
};
