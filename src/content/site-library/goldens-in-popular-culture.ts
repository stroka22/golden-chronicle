import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const goldensInPopularCulture: LibraryArticle = {
  slug: "goldens-in-popular-culture",
  title: "Goldens in popular culture",
  description:
    "Why a Golden on a screen is not evidence about temperament, health, or service-dog status.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["liberty-the-white-house-golden", "are-goldens-aggressive", "good-with-kids", "choosing-a-breeder-or-rescue"],
  sources: [s.akcStandard, s.adaService],
  faqs: [
    {
      question: "Which films feature Golden Retrievers?",
      answer:
        "This page does not list them. A cast list needs a source for each title, and a character is not a fact about the breed. The documented public Golden on this site is Liberty, from the Ford Presidential Library, in the Liberty article.",
    },
    {
      question: "Will a puppy behave like a Golden on television?",
      answer:
        "No. The AKC standard asks for a kindly, eager, self-confident hunting dog. A particular Golden can be fearful, noisy, or uninterested in children. The kids article and the aggression article are those questions. A filmed performance is edited.",
    },
    {
      question: "Does a role make the dog a service dog?",
      answer:
        "No. ADA.gov defines a service animal as a dog individually trained to do work or perform tasks for a person with a disability. A part in a film, a vest in a scene, and a friendly reputation are not that training.",
    },
  ],
  sections: [
    {
      heading: "The standard is the description that counts",
      paragraphs: [
        "The AKC standard calls the Golden primarily a hunting dog, shown in hard working condition, with a kindly expression, eager, alert, and self-confident. Films and ads keep the kindly coat and drop the hunting job. The field-and-show article is that full sentence.",
        "A poster does not say whether the parents have hip, elbow, heart, and eye results, or how this puppy is with a child. The kids article is the supervision question. The parent-test article is the clearances.",
      ],
      links: [
        { href: "/library/field-and-show-golden-retrievers", label: "Field and show" },
        { href: "/library/good-with-kids", label: "Good with kids" },
        { href: "/library/parent-health-tests", label: "Parent health tests" },
      ],
    },
    {
      heading: "The public dog with a library record",
      paragraphs: [
        "Liberty, President Ford’s Golden, is documented by the Gerald R. Ford Presidential Library. She is a real dog in public life, not a film character, and not proof that every Golden wants a crowded house. The Liberty article stays inside what that library page supports.",
        "The sporting article is the separate AKC record of the first three Obedience Champions. A title and a screen role are different kinds of fame.",
      ],
      links: [
        { href: "/library/liberty-the-white-house-golden", label: "Liberty" },
        { href: "/library/famous-sporting-goldens", label: "Famous Goldens in sport" },
      ],
    },
    {
      heading: "What a buyer should use instead",
      paragraphs: [
        "Choose a breeder or a rescue from the parents’ clearances or from the rescue’s own records, not from a resemblance to a character. The choosing article is that visit. Do not skip a rescue’s application because the photograph looks like a film still.",
        "ADA.gov’s service-animal definition is training for one person’s disability. The service-dog article is why a costume, on screen or on a walk, does not create that status.",
      ],
      links: [
        { href: "/library/choosing-a-breeder-or-rescue", label: "Choosing a breeder or rescue" },
        { href: "/library/service-dogs-and-esas", label: "Service dogs" },
      ],
    },
  ],
};
