import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const summerHeat: LibraryArticle = {
  slug: "summer-heat",
  heroImage: {
    src: "/images/articles/golden-retriever-drinking-water-on-cooling-mat-porch.webp",
    alt: "A Golden Retriever lying on a blue cooling mat on a shaded porch and drinking from a metal water bowl, a leash resting nearby",
    caption: "A Golden drinking water while resting on a cooling mat in the shade.",
  },
  title: "Summer heat and Golden Retrievers",
  description:
    "How to change walks, cars, and play when the air is hot anywhere in the country, and the AVMA steps to start if you suspect heatstroke.",
  stage: "all",
  topic: "Safety",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["heat-safety-in-florida", "hot-pavement", "exercise-needs", "swimming-safety"],
  sources: [s.aspcaHeat, s.avmaFirstAid, s.akcPavement, s.akcRunning],
  faqs: [
    {
      question: "Do Golden Retrievers overheat, or does the coat protect them?",
      answer:
        "They overheat. The coat shades the skin, which is why shaving is not a cooling plan, and it does not cancel humidity, a parked car, or a run at noon. The AKC’s running guidance says dogs do not handle heat and humidity as well as people do. The Florida article is the humid-climate version of this page.",
    },
    {
      question: "What are the signs the ASPCA wants owners to know?",
      answer:
        "Excessive panting or difficult breathing, a faster heart and breathing rate, drooling, mild weakness, stupor, or collapse. The ASPCA also lists seizures, bloody diarrhea or vomit, and a body temperature over 104 degrees Fahrenheit. Treat that picture as an emergency, not as a dog who needs a longer rest in the sun.",
    },
    {
      question: "How do I cool a dog on the way to the clinic?",
      answer:
        "Follow the AVMA’s pet first aid brochure, which this site also uses for Florida. Get to a veterinary hospital. Move the dog out of the sun. Use towels wetted with room-temperature water on the neck, armpits, and groin, and rewet them. A fan helps. Do not put the dog in a tub of cool or cold water. The brochure says that can make heatstroke worse.",
    },
    {
      question: "Is swimming the safe way to exercise in July?",
      answer:
        "It can be kinder than pavement, and it is not automatically safe. A dog thrown into a pool to cool off may panic or miss the steps. Water that looks or smells wrong is an algae problem, not a swimming lesson. Read the swimming and algae articles before you substitute a lake for a walk.",
    },
  ],
  sections: [
    {
      heading: "The problem is not only a Florida afternoon",
      paragraphs: [
        "A Golden Retriever’s double coat was built for cold water and cover. It still overheats on a July sidewalk in Ohio, a June trail in Colorado, or a parked car in Maine. The Florida heat article is the version for long, humid seasons, including the warning not to shave the coat to “let heat out.” This page is the rest of the map. The physics does not stop at the state line. Dogs cool themselves mainly by panting. When the air is hot, or hot and wet, panting moves less heat, and a dog who is also running is making more of it.",
        "The ASPCA’s hot-weather list is the prevention half. Plenty of fresh water. Real shade. Do not over-exercise. Bring the dog indoors when it is extremely hot. Never leave an animal alone in a parked vehicle. The ASPCA notes that a closed car can kill, and that leaving an animal in a car is illegal in a number of states. Cracked windows are not the exception. If the dog cannot come inside with you, the dog stays home.",
      ],
      links: [
        { href: "/library/heat-safety-in-florida", label: "Heat safety for Goldens in Florida" },
      ],
    },
    {
      heading: "Who needs the shorter plan",
      paragraphs: [
        "The ASPCA names animals with flat faces, because they pant less effectively, and also the elderly, the overweight, and animals with heart or lung disease. Goldens are not a flat-faced breed. They are still on the careful list when they are old, heavy, sick, or simply enthusiastic enough to finish the hike you planned. Puppies belong there too. The AKC’s running article says dogs handle heat and humidity less well than humans, which is a reason to move the outing, not a reason to prove the dog is tough.",
        "Pavement adds heat from below. The ASPCA says not to let dogs linger on hot asphalt: the body is close to the ground, so it heats quickly, and pads can burn. The pavement article is Dr. Jerry Klein’s ten-second hand test and the 85-degree caution. Grass, early morning, and after sunset are the ordinary fixes. A midday yard with no shade and a bowl of hot water is not free exercise.",
      ],
      links: [
        { href: "/library/hot-pavement", label: "Hot pavement" },
        { href: "/library/exercise-needs", label: "Exercise needs through a Golden’s life" },
      ],
    },
    {
      heading: "Signs, and the AVMA cooling steps",
      paragraphs: [
        "Learn the ASPCA’s picture before you need it. Excessive panting or difficulty breathing. A rising heart and breathing rate. Drooling. Weakness, stupor, or collapse. Seizures, bloody diarrhea, or vomit. A temperature over 104 degrees Fahrenheit. A working pant during a cool morning play session can be ordinary. Panting that does not ease in the shade, thick saliva, or a dog who lies down and will not get up is not fitness. Stop.",
        "The AVMA’s 2025 pet first aid brochure is the emergency sequence this site uses. Get to the nearest veterinary hospital and start cooling on the way. Move a dog who is in the sun into shade or a comfortably cool room. Place towels wetted with room-temperature water around the neck, in the armpits, and in the groin, and rewet them every few minutes. Use a fan if you have one. Do not immerse the dog in cool or cold water. Do not give human drugs. Call the hospital so they can prepare. First aid is the drive, not a substitute for the clinic.",
      ],
    },
    {
      heading: "A summer week that survives a heat wave",
      paragraphs: [
        "Write the schedule when the forecast turns, not when the dog is already lagging. Morning outing, evening outing, indoor training and a chew in the middle. Carry water. Shorten the route after illness, after a winter of couch time, or on the first day of a vacation somewhere hotter than home. A dog who lives in air conditioning is not acclimated to a noon hike. The running article is the mileage version of the same limit.",
        "Water play is a privilege with rules. The swimming article covers exits, vests, and supervision. The algae article covers water you should not enter because it looks or smells wrong, or because a health authority has posted it. Fireworks and holiday weekends pile noise and crowds onto the same hot days. If you are choosing between the long walk and the safe one, choose the safe one. A Golden’s enthusiasm is not a thermometer.",
      ],
      links: [
        { href: "/library/swimming-safety", label: "Swimming safety for Golden Retrievers" },
        { href: "/library/best-cooling-mats-for-golden-retrievers", label: "Best cooling mats for Golden Retrievers" },
        { href: "/library/harmful-algae", label: "Algae and lakes" },
        { href: "/library/running", label: "Running with a Golden Retriever" },
        { href: "/library/fireworks", label: "Fireworks and the Fourth of July" },
      ],
    },
  ],
};
