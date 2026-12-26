import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const guideDogs: LibraryArticle = {
  slug: "guide-dogs",
  heroImage: {
    src: "/images/articles/golden-retriever-guide-dog-harness-sidewalk.webp",
    alt: "A Golden Retriever wearing a black guide-dog harness walking on a tree-lined sidewalk beside its handler",
    caption: "A Golden in a guide-dog harness on a sidewalk.",
  },
  title: "Guide dogs and Golden Retrievers",
  description:
    "A guide dog is a task-trained service dog. One documented Ford-library puppy, and why a pet Golden is not in that job by reputation.",
  metaTitle: "Guide Dogs and Golden Retrievers · Golden Chronicle",
  metaDescription:
    "What is a guide dog? How the ADA defines a service dog, how guide dogs are trained, and where Golden Retrievers fit, including one documented Golden puppy.",
  stage: "all",
  topic: "Planning",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["service-dogs-and-esas", "canine-good-citizen", "training-basics", "choosing-a-breeder-or-rescue"],
  sources: [s.adaService, s.fordLibraryPets],
  faqs: [
    {
      question: "Are Golden Retrievers guide dogs?",
      answer:
        "Some individual Goldens are trained as guide dogs. The breed is not a guide dog by default. ADA.gov defines a service animal as a dog individually trained to do work or perform tasks for a person with a disability. A family pet, however friendly, has not had that training.",
    },
    {
      question: "Does a vest make a Golden a guide dog?",
      answer:
        "No. The service-dog article is the ADA line. A vest, a certificate you bought online, and a Canine Good Citizen title are not task training. Guide work is a specific task. Most households should not pretend their dog is doing it.",
    },
    {
      question: "Can I train my own Golden as a guide dog from a webpage?",
      answer:
        "No. Guide-dog schools set their own selection, training, and matching rules. This site will not invent them. If you need a guide dog, talk to a program. If you have a pet, teach manners and do not take public-access shortcuts.",
    },
  ],
  sections: [
    {
      heading: "A task, not a breed reputation",
      paragraphs: [
        "ADA.gov says a service animal is a dog individually trained to do work or perform tasks for a person with a disability. Guide work is that kind of task. Emotional support, comfort, and a dog who is simply present are not service animals under that definition. The service-dog article is the longer split, including why an emotional-support letter is not a key to a shop.",
        "A Golden can be the individual dog who is trained. Most Goldens are not. Friendliness in the breed standard is not a graduation.",
      ],
      links: [{ href: "/library/service-dogs-and-esas", label: "Service dogs and ESAs" }],
    },
    {
      heading: "One puppy the Ford Library records",
      paragraphs: [
        "The Gerald R. Ford Presidential Library’s account of the Fords’ Golden, Liberty, includes her litter of nine puppies on September 14, 1975. The Fords kept a female, Misty. One pup went to the Leader Dog School for the Blind to be trained as a guide dog. That is a documented placement of one puppy. It is not a history of guide-dog programs, and it is not evidence that every Golden is suited to the work.",
        "The history page on this site tells Liberty’s story with the library’s sources. This article will not expand it into program admissions, breeding rules, or success rates nobody published here.",
      ],
      links: [
        { href: "/history/notable-goldens-and-milestones", label: "Notable Goldens" },
      ],
    },
    {
      heading: "What a pet owner should do instead",
      paragraphs: [
        "Teach sit, down, come, and a loose leash. Canine Good Citizen is a manners test if you want a goal. It does not create a right to enter a store, and it does not make the dog a guide. The training-basics article is the start.",
        "If a seller says the puppy is “guide-dog quality” because of the breed, ask for the parents’ hips, elbows, heart, and eyes. A slogan is not a clearance, and a pet home does not need a guide-dog slogan at all.",
      ],
      links: [
        { href: "/library/canine-good-citizen", label: "Canine Good Citizen" },
        { href: "/library/parent-health-tests", label: "Parent health tests" },
        { href: "/library/therapy-dogs", label: "Therapy dogs and Golden Retrievers" },
      ],
    },
  ],
};
