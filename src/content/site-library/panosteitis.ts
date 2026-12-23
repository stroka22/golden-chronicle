import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const panosteitis: LibraryArticle = {
  slug: "panosteitis",
  title: "Growing pains (panosteitis)",
  description:
    "What Merck says panosteitis is in young large-breed dogs, and why a shifting limp is a radiograph, not a phase you walk off.",
  metaTitle: "Panosteitis in Dogs: Puppy Growing Pains · Golden Chronicle",
  metaDescription:
    "Panosteitis, or “pano,” causes shifting limps in young large-breed dogs. What Merck says it is, why a vet visit and X-rays matter, and how rest fits in.",
  stage: "puppy",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["puppy-limping", "stairs-and-growth-plates", "large-breed-puppy-food", "elbow-dysplasia"],
  sources: [s.merckPanosteitis],
  faqs: [
    {
      question: "Are Golden Retrievers the breed Merck names?",
      answer:
        "No. Merck describes panosteitis as a condition primarily of young, rapidly growing large- and giant-breed dogs. The genetic suspicion it names is in German Shepherd Dogs. The cause overall is unknown. A Golden is a large breed, so the size class includes this dog. That is not the same as a Golden-specific rate, and this page will not invent one.",
    },
    {
      question: "What does it look like?",
      answer:
        "Merck’s signs are acute, cyclical lameness that can involve one bone or several, in dogs about 6 to 16 months old. Affected dogs can be lame, feverish, off their food, and painful when the long bone is pressed. A limp that moves from leg to leg is a reason to call. It is not proof of this disease until someone has examined the dog.",
    },
    {
      question: "Can I tell it from a sprain or elbow dysplasia?",
      answer:
        "Not from the hallway. Merck says diagnosis is clinical signs plus radiographs. Elbow dysplasia, a cruciate problem, a foxtail, and a soft-tissue strain can all limp. The limping article is why you rest the puppy and call instead of sorting the causes yourself.",
    },
    {
      question: "Should I add calcium so the bones hurry up?",
      answer:
        "No. The large-breed food article already says not to stack calcium or a growth supplement on a complete diet unless your veterinarian tells you to. Merck lists nutrition among suspected contributors, not as a home cure. Do not feed the limp away.",
    },
  ],
  sections: [
    {
      heading: "A young large-dog limp with a name",
      paragraphs: [
        "Merck’s veterinary manual describes panosteitis as inflammation of the shafts and the growing ends of long bones, causing lameness, mainly in young dogs of large and giant breeds who are growing fast. The exact cause is unknown. Genetics are suspected in German Shepherd Dogs. Stress, infection, and nutritional, metabolic, and autoimmune causes have also been suspected. None of that is a Golden Retriever statistic, and none of it is a reason to decide the diagnosis at home.",
        "The ages Merck gives for the clinical picture are about 6 to 16 months. Lameness can start suddenly, come and go, and shift among bones. Dogs may have a fever, a poor appetite, and pain when the bone is palpated. If that describes your puppy, the next step is a veterinarian and, if they want them, radiographs. Watching it for a month because someone called it growing pains is how a different disease gets missed.",
      ],
      links: [
        { href: "/library/puppy-limping", label: "Limping in a Golden puppy" },
        { href: "/library/elbow-dysplasia", label: "Elbow dysplasia" },
      ],
    },
    {
      heading: "Rest the leg. Do not explain it.",
      paragraphs: [
        "Until the clinic has looked, treat the limp as the limping article says: stop fetch and forced running. Stairs as a workout are the stairs article. Ordinary trips to the yard are not a reason to invent a bone disease, and they are also not a training session.",
        "Pain medicine, if any, comes from the veterinarian. Human pain tablets are a poisoning, which the poisons article already covers. A supplement is not a radiograph.",
      ],
      links: [
        { href: "/library/stairs-and-growth-plates", label: "Stairs and growth plates" },
        { href: "/library/common-poisons", label: "Chocolate, xylitol, and other poisons" },
      ],
    },
    {
      heading: "Growth food is still the feeding article",
      paragraphs: [
        "Rapid growth is the setting Merck describes. The large-breed puppy food article is how this site talks about steady growth and why extra calcium is a question for the vet, not a bowl you add because the dog looks lanky. If the veterinarian names panosteitis, ask what activity to stop, for how long, and what should make you come back. Cyclical lameness can return. A quiet week is not a clearance to resume jogging.",
        "Write which leg, which day, and whether the puppy was hot or off food. That note is more useful than a breed forum’s timeline.",
      ],
      links: [
        { href: "/library/large-breed-puppy-food", label: "Large-breed puppy food" },
        { href: "/library/when-full-grown", label: "When is a Golden full grown?" },
      ],
    },
  ],
};
