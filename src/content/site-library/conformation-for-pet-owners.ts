import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const conformationForPetOwners: LibraryArticle = {
  slug: "conformation-for-pet-owners",
  title: "Conformation shows for pet owners",
  description:
    "What the breed ring is scoring, who limited registration keeps out, and why a pet does not need a ribbon.",
  metaTitle: "Dog Conformation Shows for Pet Owners · Golden Chronicle",
  metaDescription:
    "What a dog conformation show scores, why limited registration keeps many pet Goldens out of the ring, and why a pet does not need a ribbon.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-25",
  related: ["akc-registration", "akc-color-standard", "field-and-show-golden-retrievers", "parent-health-tests"],
  sources: [s.akcLimited, s.akcStandard, s.akcConformation],
  faqs: [
    {
      question: "Does my pet need a conformation title?",
      answer:
        "No. Conformation is a sport that compares a dog to the written breed standard. A family Golden needs exercise, training, and veterinary care. A ribbon does not provide those.",
    },
    {
      question: "Can a limited dog be shown in the breed ring?",
      answer:
        "No. The AKC says a dog with limited registration cannot be entered in breed competition at a licensed or member show. The same page says other events, including obedience, rally, and hunt tests, stay open. Limited is a breeding and conformation limit, not a ban on all sports.",
    },
    {
      question: "Does a win mean the parents were health tested?",
      answer:
        "No. The ring scores the standard’s picture of the dog that day. Hips, elbows, heart, and eyes are the clearance article. A purple ribbon is not an OFA number.",
    },
  ],
  sections: [
    {
      heading: "The ring and the standard",
      paragraphs: [
        "AKC conformation is the dog-show ring. The Golden standard is what that ring is using: a symmetrical, powerful, active hunting dog, shown in hard working condition, in a rich golden coat. The field-and-show article is why that sentence is one breed, not two.",
        "The AKC conformation section publishes the current exhibitor rules, including beginner and puppy events. This page will not copy class names, ages, or fees. They change. Read the page for the show you might enter.",
        "If you only want to watch, a local show is a way to see adult Goldens moving and to compare coats in person. You do not need to enter. Read the premium for that show, because class names and entry rules change.",
      ],
      links: [{ href: "/library/field-and-show-golden-retrievers", label: "Field and show" }],
    },
    {
      heading: "Most pet contracts close the ring",
      paragraphs: [
        "Many pet puppies are sold on limited registration. The AKC page says that blocks breed competition at a licensed or member show. If you wanted to show in conformation, you needed that conversation before you paid. The registration article is the orange-border certificate.",
        "You can still train, earn performance titles the limited page allows, and live with an excellent dog. The ring is optional.",
      ],
      links: [{ href: "/library/akc-registration", label: "AKC registration" }],
    },
    {
      heading: "Color and condition are not health",
      paragraphs: [
        "A serious fault in the standard, such as a noticeable area of black hair, is a ring sentence. It is not a diagnosis. The color article keeps faults, undesirable shades, and disqualifications apart. Do not buy a show prospect because an ad used the word “champion” in a kennel name.",
        "Condition means the dog can move and is fit. It does not replace the parent tests. Ask for those even if you never enter a show.",
      ],
      links: [
        { href: "/library/akc-color-standard", label: "The color standard" },
        { href: "/library/parent-health-tests", label: "Parent health tests" },
      ],
    },
  ],
};
