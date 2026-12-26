import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const dockDiving: LibraryArticle = {
  slug: "dock-diving",
  title: "Dock diving with a Golden Retriever",
  description:
    "What North America Diving Dogs and the AKC actually require, why the dog has to choose the jump, and how a pet Golden can use water without a title.",
  metaTitle: "Golden Retriever Dock Diving & Safety · Golden Chronicle",
  metaDescription:
    "Golden Retriever dock diving: what North America Diving Dogs and the AKC require, why the dog must choose the jump, and how pets can enjoy water.",
  stage: "all",
  topic: "Safety",
  published: "2026-12-08",
  updated: "2026-12-25",
  heroImage: {
    src: "/images/articles/golden-retriever-dock-diving-lake.webp",
    alt: "Golden Retriever leaping off a wooden dock into a pine-lined lake",
    caption: "A Golden Retriever in mid-leap from a rustic dock into a lake.",
  },
  related: ["swimming-safety", "repetitive-fetch", "harmful-algae", "exercise-needs"],
  sources: [s.naddRules, s.akcDock, s.akcDock101, s.akcSwimming, s.akcPuppyExercise],
  faqs: [
    {
      question: "Can any Golden compete in dock diving?",
      answer:
        "North America Diving Dogs, the organization whose titles the AKC recognizes, allows any breed or mix. A dog must be at least six months old to compete, visibly healthy, and current on rabies vaccination. Six months is an entry rule, not a statement that a Golden’s joints are ready for repetitive jumping. Ask your veterinarian before you turn a growing dog into a jumper.",
    },
    {
      question: "What are the events?",
      answer:
        "NADD’s rulebook describes three disciplines: Distance, a jump from the dock into the pool; Air Retrieve, knocking a bumper off a rig at increasing distances; and Hydro Dash, a timed swim. The AKC records NADD titles. It does not run a separate dock of its own.",
    },
    {
      question: "Can I push my Golden off the dock to get them started?",
      answer:
        "No. NADD requires the dog to choose the jump, without being forced, dropped, tilted, or blocked so that the only way off the dock is into the water. A handler who removes that choice is warned, and a repeat can end the splash. The same idea belongs at a backyard pond.",
    },
    {
      question: "Is a life jacket allowed?",
      answer:
        "Yes. NADD permits a properly fitted swim suit or life vest on the dock, and it requires a safe exit ramp or steps. A vest and a practiced exit are also the AKC’s starting point for teaching any dog to swim, title or not.",
    },
  ],
  sections: [
    {
      heading: "A retrieve that ends in the water",
      paragraphs: [
        "Dock diving is a structured version of a game many Goldens already invent: a toy goes out, the dog launches, the dog comes back. The American Kennel Club recognizes titles earned through North America Diving Dogs, NADD. NADD’s rulebook describes the sport as distance jumping, air retrieve, and a timed swim called Hydro Dash. The dock the AKC’s introduction describes is about 40 feet long. NADD’s equipment rule is more exact: a facility dock at least 40 feet long and 7.5 feet wide, sitting 2 feet above the water, with a non-slip surface and a barrier so the dog cannot jump off the side onto the ground.",
        "The pool is not a backyard liner. NADD calls for walls about 4 feet tall, water at least 38 inches deep, clean water free of debris and algae, and a safe ramp or steps out. That last item is the one families skip. A Golden who can jump in and cannot climb out is not a dock dog yet. The swimming-safety article is the exit lesson. Read it before you book a splash.",
      ],
      links: [
        { href: "/library/swimming-safety", label: "Swimming safety for Golden Retrievers" },
        { href: "/library/harmful-algae", label: "Algae and lakes" },
      ],
    },
    {
      heading: "The dog decides whether to jump",
      paragraphs: [
        "NADD’s general rules are blunt about handling. The dog must choose the jump, without being forced, dropped, or tilted. Hands, legs, and feet stay off the dog during the jump. Setting a dog at the very end so there is no choice, a practice the rulebook calls blocking, draws a warning, then a disqualification. Collars that choke, pinch, or shock are not allowed into the water. A fitted life vest is allowed. So is a flat or limited-slip collar.",
        "That rule is also good training. The AKC’s swimming guidance starts with a vest, a first experience that is fun, and an entry the dog chooses. A Golden pushed off a dock can become a dog who fears water, or a dog who panics and climbs the nearest person. If your dog walks to the edge, looks, and turns around, the session is over. You have learned something. You have not failed a title.",
        "For a pet Golden, start where the dog can walk in and walk out, with a vest if swimming is new. A competition dock is not the first lesson. Turning away at the edge is information, not a failed title.",
      ],
    },
    {
      heading: "Six months is an entry age, not skeletal maturity",
      paragraphs: [
        "NADD allows competition at six months. Younger dogs may practice and do a try-it. The AKC’s diving introduction uses the same six-month floor, and it excludes females in season. Neither document is a growth-plate study. The AKC’s puppy-exercise guidance tells owners to hold off on leash jogging until a large-breed puppy is about 12 to 18 months old, because sustained hard work on unforgiving surfaces can injure bones that are still growing. Dock diving is a different motion, and it is still a repeated launch and a hard landing in the water.",
        "Ask your veterinarian before a growing Golden does this for real. Mention hips, elbows, and any limp you have already explained away as puppy clumsiness. A dog who is lame, bandaged, or just back from a procedure is not eligible under NADD until a veterinarian releases them. That is a useful household rule even if you never enter. One happy jump on a hot day is not the same project as a season of splashes. The fetch article is the warning about repetition. The exercise article is the warning about heat.",
      ],
      links: [
        { href: "/library/repetitive-fetch", label: "Fetch, shoulders, and repetition" },
        { href: "/library/exercise-needs", label: "Exercise needs through a Golden’s life" },
        { href: "/knowledge/exercise-while-growing", label: "Exercise while growing" },
      ],
    },
    {
      heading: "A pet Golden does not need a splash fee",
      paragraphs: [
        "Most Goldens who love water will never stand on a regulation dock, and they do not need to. The skills that make a safe dock dog are the skills that make a safe swimming dog: a vest for open water, a recalled return, an exit they have practiced while fresh, and a person whose only job is to watch. Throw a toy they can carry without gulping the lake. End while they would have done one more. If the water looks or smells wrong, or a health authority has posted it, you do not get a training session out of it. The algae article is why.",
        "If you do want the sport, start at a facility that will let you watch, and watch whether dogs are allowed to refuse. Ask what the exit is, how deep the water is, and what happens if your dog will not jump. A club that jokes about pushing the reluctant ones is not the club. Titles are a record of jumps the dog chose. They are not a personality test you pass by overriding the dog.",
      ],
    },
  ],
};
