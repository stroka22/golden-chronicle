import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const areGoldensAggressive: LibraryArticle = {
  slug: "are-goldens-aggressive",
  heroImage: {
    src: "/images/articles/golden-retriever-friendly-greeting-at-front-door.webp",
    alt: "A friendly Golden Retriever standing at a front door while a visitor crouches to greet it with a gentle hand under its chin",
    caption: "A friendly Golden greeting a visitor at the door.",
  },
  title: "Are Golden Retrievers aggressive?",
  description:
    "The breed standard describes a friendly dog. The AVMA says any dog can bite, and that prevention is not a breed score.",
  metaTitle: "Are Golden Retrievers Aggressive? · Golden Chronicle",
  metaDescription:
    "Are Golden Retrievers aggressive or dangerous? Bred to be friendly, but any dog can bite. What guarding, pain, or fear can look like, and when to get help.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-25",
  related: ["goldens-and-children", "resource-guarding", "pain-signs", "good-with-kids"],
  sources: [s.akcStandard, s.avmaDogBite2026, s.merckBehavior, s.avsabHumaneTraining],
  faqs: [
    {
      question: "Does the breed mean a Golden will not bite?",
      answer:
        "No. The AKC standard describes a friendly, reliable, trustworthy temperament and says hostility toward people in ordinary situations is not in keeping with Golden Retriever character. That is the aim. The AVMA’s 2026 dog-bite statement says any dog can bite and that prevention is not about breed. A reputation is not a guarantee about one dog.",
    },
    {
      question: "He growled. Is that aggression?",
      answer:
        "A growl is information. It can be fear, pain, or a resource he does not want touched. Merck notes that pain lowers the threshold for fear and aggression. Stop the situation and call the veterinarian. Do not punish the growl. Punishment can remove the warning without removing the reason.",
    },
    {
      question: "Are they aggressive with other dogs?",
      answer:
        "The leash article, using the AKC, says most adult dogs are selective about strange dogs, and that barking or lunging on a leash is not one diagnosis. Friendly, frustrated, and afraid can look alike. Do not decide from one sidewalk.",
    },
    {
      question: "Should I get a Golden if I am worried about bites?",
      answer:
        "Worry is reasonable with any large dog. Read the children article before you decide. Supervision, a dog who can leave the room, and a veterinarian when behavior changes are the plan. Breed choice does not replace them.",
    },
  ],
  sections: [
    {
      heading: "Friendly is the standard. It is not a force field.",
      paragraphs: [
        "People ask this because Golden Retrievers are sold as the safe family dog. The AKC standard supports the reputation: friendly, reliable, trustworthy, and not hostile to people in ordinary situations. Read the AVMA’s sentence next. In its April 2026 statement, the association said any dog can bite, that most bites are preventable when people understand how dogs communicate, and that dog-bite prevention is not about breed.",
        "The children article has the household rules and the figures that statement published. This page will not repeat those figures as if they were a Golden rate. A Golden who has never bitten is still a large dog who needs the same rules as any other dog.",
        "If something happened, write down what came just before the growl, snap, or bite: food, a chew, being startled from sleep, pain when touched, or someone at the door. That note is more useful to a veterinarian than the word aggressive. A friendly breed reputation does not explain the moment, and it should not delay an exam if the change was sudden.",
      ],
      links: [
        { href: "/library/golden-retriever-growling", label: "Golden Retriever growling" },
        { href: "/library/good-with-kids", label: "Are Golden Retrievers good with kids?" },
        { href: "/library/goldens-and-children", label: "Golden Retrievers and children" },
      ],
    },
    {
      heading: "What people call aggression is often a specific problem",
      paragraphs: [
        "Guarding a bowl, a chew, or a couch is the resource-guarding article. A stiff dog who is painful is the pain article. Merck notes that pain contributes to aggression, which is why a personality change gets an exam before a training theory. A dog who panics when you leave is the separation article, not a mean dog.",
        "Adolescent Goldens get bigger and ruder while the brain is still developing. The adolescent article, using Cornell, says a naughty teenager is not being willful. That is not permission to ignore a growl. It is a reason not to answer it with a harsher correction.",
      ],
      links: [
        { href: "/library/resource-guarding", label: "Resource guarding" },
        { href: "/library/pain-signs", label: "Pain signs owners miss" },
        { href: "/library/adolescent-regression", label: "Adolescent regression" },
      ],
    },
    {
      heading: "When the label is already in the house",
      paragraphs: [
        "If a person has been bitten, or you are afraid of the next meeting, get a veterinarian and a veterinary behaviorist or a trainer who works on referral with one. The children article is how the American College of Veterinary Behaviorists describes that referral. Management gets stricter while you wait: leash, doors, no shared chews with children.",
        "Do not shop for a shock collar because the breed is “supposed to be nice” and this one is not. AVSAB’s position, used on the barking and jumping pages, is that aversive methods are not necessary. A Golden who is afraid or sore does not become friendly because the correction was louder.",
      ],
      links: [
        { href: "/library/leash-reactivity", label: "Reactivity on walks" },
        { href: "/library/barking", label: "Barking at the door" },
      ],
    },
  ],
};
