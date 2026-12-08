import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const running: LibraryArticle = {
  slug: "running",
  title: "Running with a Golden Retriever",
  description:
    "When the AKC says a dog is old enough to run, how to build distance without cooking a double-coated dog, and the signs that the run should already be over.",
  stage: "adult",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["exercise-needs", "summer-heat", "hot-pavement", "bloat-and-gdv"],
  sources: [s.akcRunning, s.akcPuppyExercise, s.akcPavement, s.cornellGdv, s.aspcaHeat, s.avmaFirstAid],
  faqs: [
    {
      question: "When can I start running with a Golden?",
      answer:
        "The AKC’s running article says that for most breeds you wait until about a year and a half, because bones are still growing. Its puppy-exercise article puts large breeds at about 12 to 18 months before leash jogging. Those are ranges, not a birthday. Ask your veterinarian to look at this dog before you add mileage.",
    },
    {
      question: "Can a Golden keep up with any runner?",
      answer:
        "Not as a rule of the breed. The AKC says some dogs take to running and some do not, and that a veterinary checkup should come before a training plan. A Golden who lags, pants past the point of recovery, or seems sore the next day is giving you the answer. Dogs will also keep going to please you after they want to stop.",
    },
    {
      question: "Is pavement all right if the air feels cool?",
      answer:
        "The surface can be hotter than the air. The AKC’s chief veterinarian, Dr. Jerry Klein, says that if you cannot rest your hand comfortably on the pavement for ten seconds, it is too hot for paws, and that hot pavement can also raise a dog’s temperature. Grass, a softer trail, or a shorter loop is the adjustment. The pavement article is the longer version.",
    },
    {
      question: "Should we run right after dinner?",
      answer:
        "Cornell lists exercise soon after eating among factors that may increase the risk of bloat, which is GDV. The bloat article is the emergency half of that sentence. A hard run in the hour around a large meal is a habit to skip, and it is not a guarantee that any feeding trick prevents GDV.",
    },
  ],
  sections: [
    {
      heading: "A sporting dog is not an automatic running partner",
      paragraphs: [
        "Golden Retrievers were built to work outdoors, and many of them will trot beside you until you are the one who wants to stop. The American Kennel Club’s running guidance starts with two filters: the individual dog, and age. Running is generally not safe for puppies, because bones are still growing. For most breeds, the AKC says to wait until about a year and a half. Its separate puppy-exercise article is more specific about sustained jogging on a leash: about 12 to 18 months for large breeds, and later for giant breeds, with a warning that hard surfaces raise the risk while growth plates are soft.",
        "Those two AKC pages do not cancel each other. They tell you the decision is veterinary, and that a Golden is in the group that should not be jogged young. Book the checkup the running article recommends before the first training week. Heart, joints, and weight are the point of the visit. A dog who is already sore, coughing, or overweight does not become a runner because the breed is sporting.",
      ],
      links: [
        { href: "/knowledge/exercise-while-growing", label: "Exercise while growing" },
        { href: "/library/exercise-needs", label: "Exercise needs through a Golden’s life" },
      ],
    },
    {
      heading: "Build a trot, not a personality",
      paragraphs: [
        "The AKC’s method is gradual. Teach the dog to stay beside you and match your pace, then add short stretches of running inside a walk and lengthen those stretches over weeks. Warm up and cool down with several minutes of walking. Carry water and offer it. Give breaks for sniffing and toileting. Run off leash only where it is legal and safe, and only if the recall already works around distractions. A Golden who loves people will cross a road toward a stranger. The recall article is the prerequisite, not an optional extra.",
        "Watch the dog, not your pace. The AKC lists excessive panting and lagging as signs the dog has had enough, and it notes that dogs may keep running to please an owner after they want to stop. A loose, happy trot is the goal. A dog who sits down, starts to look frantic, or is stiff the next morning needs the outing shortened and, if the stiffness persists, a veterinarian. Do not “run it off.”",
      ],
      links: [
        { href: "/library/recall", label: "Recall for a Golden who loves everyone" },
      ],
    },
    {
      heading: "Heat, pavement, and the meal you just fed",
      paragraphs: [
        "The AKC is plain that dogs do not handle heat and humidity as well as people do. The ASPCA’s hot-weather guidance adds the practical list: water, shade, no over-exercise, and no dog left in a parked car. A double coat does not make a Golden an exception. The summer-heat article is the national version of that rule, and the Florida article is the humid one. If you would not stand on the route in the sun, do not ask the dog to run it.",
        "Pavement is a second hazard on the same outing. Dr. Jerry Klein, the AKC’s chief veterinarian, says that when the air is 85 degrees Fahrenheit and stays there, the ground may already be too hot, and that the ten-second hand test is the check: if the pavement is too hot for your hand, it is too hot for paws. He also notes that hot pavement can contribute to heatstroke, not only to burned pads. Cornell’s bloat page lists exercise soon after eating among factors that may raise GDV risk. Skip the hard run in the hour around a large meal. The bloat article explains why that habit is not a cure and why a distended, retching dog is an emergency.",
      ],
      links: [
        { href: "/library/summer-heat", label: "Summer heat, beyond Florida" },
        { href: "/library/hot-pavement", label: "Hot pavement" },
        { href: "/library/heat-safety-in-florida", label: "Heat safety for Goldens in Florida" },
        { href: "/library/bloat-and-gdv", label: "Bloat and GDV" },
      ],
    },
    {
      heading: "When the sport should wait",
      paragraphs: [
        "Puppies get play, not mileage. Seniors and dogs with arthritis, heart disease, or a recent injury get the plan their veterinarian writes, which may be two short walks and no jogging at all. The ASPCA notes that elderly dogs, overweight dogs, and dogs with heart or lung disease are among those who should be kept cooler and exercised more carefully. A Golden coming back from a cruciate surgery or a limp you have not had imaged is not a candidate for a couch-to-5K.",
        "Winter has a limit too. Ice, salt, and a dog who is lifting paws are reasons to turn around. The winter-paws article is that checklist. Indoor games and training keep a dog’s week intact when the weather has cancelled the run. The AKC says as much: you can maintain conditioning indoors when it is simply too hot or too cold to go out together. A missed mile is a successful decision when the alternative is a dog who cannot cool down.",
      ],
      links: [
        { href: "/library/winter-paws", label: "Winter paw care and salt" },
      ],
    },
  ],
};
