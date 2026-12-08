import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const goldensAndCats: LibraryArticle = {
  slug: "goldens-and-cats",
  title: "Living with a cat",
  description:
    "How to give a Golden and a cat a way to share a house without pretending the breed is automatically safe around cats.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["goldens-and-children", "resource-guarding", "puppy-proofing", "recall"],
  sources: [s.akcStandard, s.avsabHumaneTraining],
  faqs: [
    {
      question: "Do Goldens get along with cats?",
      answer:
        "Some do. The AKC standard describes a friendly, reliable temperament toward people. It does not issue a certificate about cats. A dog who chases is a management problem, not a quirk you hope will fade because the breed is “good.” Meet the individual dog around calm cats if you can, and still plan a slow introduction at home.",
    },
    {
      question: "Can I put them in a room and let them sort it out?",
      answer:
        "No. Forcing a frightened cat to stay while a Golden investigates is how fear becomes the lesson. AVSAB says training should use positive reinforcement, and that aversive methods are not necessary. A spray bottle, a shout, or a drag toward the cat teaches the wrong thing. Use a door.",
    },
    {
      question: "The cat swats and the dog barks. Is that failure?",
      answer:
        "It is information that they are too close. Separate them, and try again at a distance where both can eat or look relaxed. A cat needs a vertical escape the dog cannot follow. A dog needs a leash and a person who ends the session while it is still polite.",
    },
    {
      question: "When do I get help?",
      answer:
        "If the dog fixates, lunges, or has grabbed a cat, or if the cat has stopped eating or using the litter box. That is a trainer or a veterinary behaviorist, plus management the same day: dog on a leash or behind a door whenever the cat is out. Do not wait for them to become friends unsupervised.",
    },
  ],
  sections: [
    {
      heading: "Friendly to people is not a cat policy",
      paragraphs: [
        "Golden Retrievers are often described as good with everyone. The AKC standard’s friendly, reliable, trustworthy language is about people, and it says hostility toward people in ordinary situations is not in keeping with the breed. A cat is not a person. Prey chase, a rude nose, and a dog who has never lived with a small animal are ordinary. So is a cat who wants nothing to do with a fifty-pound enthusiast.",
        "This page will not quote a success rate. None of the sources used here measured Golden-and-cat households. What you can do is set the house up so a mistake is a closed door, not an emergency vet bill.",
      ],
      links: [
        { href: "/library/goldens-and-children", label: "Golden Retrievers and children" },
        { href: "/library/puppy-proofing", label: "Puppy-proofing a house" },
      ],
    },
    {
      heading: "A door, a height, and a leash",
      paragraphs: [
        "Start with scent, not a face-to-face meeting. Feed them on opposite sides of a solid door. Give the cat litter, food, and water where the dog cannot reach, including a tall route through the house. The dog’s bowls and chews stay in the dog’s area. The resource-guarding article is why a Golden and a cat do not share a food puzzle on day one.",
        "When you can see each other, the dog is on a leash and able to take food. If the dog stares, stiffens, or will not eat, you are too close. End it. AVSAB’s position is reward-based training: pay the dog for looking at you, not for a correction when he looks at the cat. The recall article is the skill you want in the yard later. It is not a substitute for a fence.",
      ],
      links: [
        { href: "/library/resource-guarding", label: "Resource guarding" },
        { href: "/library/recall", label: "Recall" },
      ],
    },
    {
      heading: "Unsupervised is a later privilege",
      paragraphs: [
        "A few calm looks are not a free house. Keep separating them when you cannot watch, including overnight, until the quiet has been boring for a long time. A puppy is not finished. The adolescent article is the month the dog who “was fine with the cat” starts chasing again. Go back to the leash. Do not decide the cat should just get used to it.",
        "If someone is already hurt, separate them completely and call a veterinarian for the injury and a behavior referral for the pattern. A Golden can live peacefully with a cat. The peaceful version is built. It is not the default that comes with the breed name.",
      ],
      links: [
        { href: "/library/adolescent-regression", label: "Adolescent regression" },
        { href: "/library/choosing-a-veterinarian", label: "Choosing a veterinarian" },
      ],
    },
  ],
};
