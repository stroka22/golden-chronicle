import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const goldensInPopularCulture: LibraryArticle = {
  slug: "goldens-in-popular-culture",
  title: "Goldens in popular culture",
  description:
    "Why a Golden in a film is not a temperament test, and why this page will not publish an unverified cast list.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["liberty-the-white-house-golden", "are-goldens-aggressive", "good-with-kids", "choosing-a-breeder-or-rescue"],
  sources: [s.akcStandard, s.adaService],
  faqs: [
    {
      question: "Which movies star Golden Retrievers?",
      answer:
        "This page will not list them. A filmography copied from memory goes wrong, and a character is not a breed fact. If you want a documented public Golden, the Liberty article is the Ford Library account, not a screenplay.",
    },
    {
      question: "Will my puppy act like the dog on television?",
      answer:
        "No. The AKC standard asks for a kindly, eager, confident hunting dog. An individual Golden can be fearful, loud, or uninterested in children. The kids article and the aggression article are the real questions. A performance is edited.",
    },
    {
      question: "Is a movie dog a service dog?",
      answer:
        "Not because it was filmed. ADA.gov defines a service animal as a dog individually trained to do work for a person with a disability. A role, a vest in a scene, and a friendly reputation are not that training.",
    },
  ],
  sections: [
    {
      heading: "A character is not a clearance",
      paragraphs: [
        "Goldens are easy to put on a poster because the coat reads as kind. That is marketing, including the marketing inside a film. It does not tell you whether the parents had hip, elbow, heart, and eye results, and it does not tell you how this puppy will be with a toddler.",
        "The standard is the written dog: primarily a hunting dog, shown in working condition, with a kindly expression. Popular culture keeps the kindly part and drops the hunting dog. The field-and-show article puts the sentence back together.",
      ],
      links: [
        { href: "/library/field-and-show-golden-retrievers", label: "Field and show" },
        { href: "/library/good-with-kids", label: "Good with kids" },
      ],
    },
    {
      heading: "The public dog this site will name",
      paragraphs: [
        "Liberty, President Ford’s Golden, is documented by the Ford Presidential Library. That is a real dog in public life. It is not a film, and it is not evidence that every Golden wants to live in a busy house. The Liberty article stops where the library page stops.",
        "Obedience history has one checkable sporting fact on the AKC breed page. That article is separate. Do not fold a title into a movie list.",
      ],
      links: [
        { href: "/library/liberty-the-white-house-golden", label: "Liberty" },
        { href: "/library/famous-sporting-goldens", label: "Famous Goldens in sport" },
      ],
    },
    {
      heading: "How to use the pictures",
      paragraphs: [
        "Enjoy the films. Do not choose a breeder because the puppy looks like a character, and do not skip the rescue application because the dog in the ad is smiling. The choosing article is the visit. The service-dog article is why a costume is not a job.",
        "If a page online lists twenty famous Goldens with no source under each name, ignore the list. This site will not replace it with another one.",
      ],
      links: [
        { href: "/library/choosing-a-breeder-or-rescue", label: "Choosing a breeder or rescue" },
        { href: "/library/service-dogs-and-esas", label: "Service dogs" },
      ],
    },
  ],
};
