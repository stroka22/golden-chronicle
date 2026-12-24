import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const nailTrims: LibraryArticle = {
  slug: "nail-trims",
  title: "Nail trims",
  description:
    "Why the AKC treats a clicking nail as too long, and how to trim a little without turning the quick into the lesson.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["grooming-and-shedding", "winter-paws", "puppy-coat", "senior-golden-care"],
  sources: [s.akcGrooming],
  faqs: [
    {
      question: "How often?",
      answer:
        "The AKC grooming guidance for Goldens suggests about monthly for a companion dog, and more often if the nails grow fast or the dog lives on soft ground that does not wear them down. If you hear a click with every step, they are already due.",
    },
    {
      question: "What if I cut the quick?",
      answer:
        "Stop. Press with a clean cloth or the styptic your veterinarian or groomer has told you is appropriate, and end the session. One bad nick teaches the dog that feet predict pain. The next trim should be sooner and smaller, or done by someone else while you rebuild trust. Do not keep clipping to “finish the set.”",
    },
    {
      question: "Clippers or a grinder?",
      answer:
        "Either, if the dog accepts it and you can see what you are doing. The AKC note is to take off a little and look. A grinder can heat the nail if you stay in one spot. A clipper can split a nail if it is dull. The tool is less important than the stop.",
    },
    {
      question: "Can the vet or groomer do this forever?",
      answer:
        "Yes. The grooming article calls that a sound division of labor. You still handle the feet at home so the dog is not meeting a stranger’s grip for the first time every month. Pay the touch. You do not have to finish every nail yourself.",
    },
  ],
  sections: [
    {
      heading: "Long nails change the foot",
      paragraphs: [
        "The AKC’s Golden grooming guidance says nails that click are usually too long, that long nails change how the foot meets the ground, and that they snag and tear. Monthly is the companion rhythm they suggest, sooner on soft surfaces. Dewclaws, if they are still there, do not touch the ground and still grow. They curl into the leg if you only look at the four that click.",
        "A senior who “suddenly” hates nail trims may be painful in the foot or the spine, not naughty. The pain-signs article is that possibility. Tell the clinic. Do not add a wrestle.",
      ],
      links: [
        { href: "/library/golden-retriever-afraid-of-nail-cutting", label: "Golden Retriever afraid of nail cutting" },
        { href: "/library/grooming-and-shedding", label: "Grooming and shedding" },
        { href: "/library/pain-signs", label: "Pain signs owners miss" },
        { href: "/library/best-nail-grinder-for-golden-retrievers", label: "Best nail grinder for Golden Retrievers" },
      ],
    },
    {
      heading: "A little, then stop",
      paragraphs: [
        "Sit the dog where you can see the nail. Take a small bite from the tip. Look. On a light nail you can sometimes see the pink quick. On a black nail you cannot. That is why small bites matter more than a perfect shape. If the dog pulls, you were asking for too much nail or too much time. One nail and a treat is a finished session for a beginner.",
        "Puppies learn this next to the coat handling in the puppy-coat article. A few seconds, a treat, release. An adult who was never handled can learn the same way. Do not pin a frightened dog and call it training.",
      ],
      links: [
        { href: "/library/puppy-coat", label: "Puppy coat and the adult coat" },
        { href: "/library/how-often-to-brush", label: "How often to brush a Golden Retriever" },
      ],
    },
    {
      heading: "Feet are also pads and hair",
      paragraphs: [
        "The AKC grooming note trims the hair between the pads level with the pad so ice, salt, and foxtails have less to hold. The winter-paw and foxtail articles are why that hair matters. Nails and pad hair are the same sitting, if the dog is still calm. If not, they are two days.",
        "Broken, bleeding, or nails that have torn from the bed are a clinic visit, not a home finish. A Golden who licks one toe after a hike may have a foxtail, not a long nail. Look, and call if you cannot see the end of the problem.",
      ],
      links: [
        { href: "/library/winter-paws", label: "Winter paws" },
        { href: "/library/foxtails", label: "Foxtails and grass awns" },
      ],
    },
  ],
};
