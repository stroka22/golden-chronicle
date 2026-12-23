import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const therapyDogs: LibraryArticle = {
  slug: "therapy-dogs",
  title: "Therapy dog work with a Golden Retriever",
  description:
    "What an AKC therapy-dog title counts, what Pet Partners requires of the dog and the person, and why a therapy visit is not a service-dog right.",
  stage: "adult",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["goldens-and-children", "training-basics", "recall", "grooming-and-shedding"],
  sources: [s.akcTherapyQualify, s.akcTherapyOrgs, s.petPartners, s.adaService, s.akcStandard],
  faqs: [
    {
      question: "Does a therapy dog have public-access rights?",
      answer:
        "No. The U.S. Department of Justice says therapy, emotional support, comfort, and companion animals are not service animals under the ADA, because they have not been trained to perform a specific task for a person with a disability. A therapy dog visits by invitation. A vest does not create a right to enter a shop, a plane, or a restaurant.",
    },
    {
      question: "How does a Golden earn an AKC therapy title?",
      answer:
        "The dog must be certified or registered by an AKC-recognized therapy organization, be registered or listed with the AKC, and have the visit count for that title. The AKC’s ladder is 10 visits for Novice, 50 for the Therapy Dog title, then 100, 200, 400, and 600. The certifying group, not the AKC, decides whether the dog is suitable to visit.",
    },
    {
      question: "How old does the dog have to be?",
      answer:
        "The AKC title page does not set a younger age than the certifying organization does. Pet Partners, which the AKC recognizes, requires a therapy animal to be at least one year old at evaluation and to have lived with the handler for at least six months. A friendly puppy is not a visiting dog.",
    },
    {
      question: "Are Goldens automatically good therapy dogs?",
      answer:
        "The breed standard asks for a friendly, reliable, trustworthy dog. That is a useful starting temperament, not a certificate. Pet Partners requires the animal to welcome strangers, not merely tolerate them, to have no history of aggression or serious injury, and to be responsive without force. A Golden who loves people and cannot settle, or who guards a toy, is not ready.",
    },
  ],
  sections: [
    {
      heading: "A visit, not a license",
      paragraphs: [
        "Therapy dog work is volunteering. A handler and a dog go, by arrangement, to a hospital, a school, a library, or a care home, and the dog’s job is to be calm and glad to be handled by strangers. The American Kennel Club’s title program records that work. It does not certify the dog. The AKC says a dog must already be certified or registered by one of the organizations on its recognized list, which includes Pet Partners, and must then log the visits for the title being requested.",
        "That is a different legal object from a service dog. ADA.gov defines a service animal as a dog individually trained to do work or perform tasks for a person with a disability. The same FAQ says emotional support, therapy, comfort, and companion animals are not service animals under the ADA, because comfort from being present is not a trained task. Some state or local rules differ. The federal public-access rule does not. If someone sells you a vest that claims otherwise, the vest is not the statute.",
      ],
    },
    {
      heading: "What the titles count",
      paragraphs: [
        "The AKC’s qualifications page is a visit ladder. Therapy Dog Novice is 10 visits. The Therapy Dog title is 50. Advanced is 100, Excellent is 200, Distinguished is 400, and Supreme is 600. The dog must also have an AKC number, a PAL listing, or a Canine Partners number, so mixed breeds and unregistered purebreds are not shut out of the title itself. The visits still have to be real visits under a recognized program. A walk through a nursing-home lobby that nobody arranged does not become a tally.",
        "The recognized organization is the part that matters more than the letters. The AKC’s own page says those groups are the experts and that a dog must be certified by one of them before the title is available. Read that organization’s rules before you read the title application. The title is a record. The certification is the permission to be in the building.",
      ],
      links: [
        { href: "/library/training-basics", label: "Training basics for a Golden Retriever" },
        { href: "/library/service-dogs-and-esas", label: "Service dogs and emotional support animals" },
      ],
    },
    {
      heading: "What a serious program asks of the team",
      paragraphs: [
        "Pet Partners, on the AKC’s recognized list, publishes requirements for both ends of the leash. The handler has to read the animal’s body language, redirect without force or coercion, and advocate for the animal, including ending an interaction. Handlers 18 and older in the United States pass a background check. The animal must be at least one year old at evaluation, except for a few small species, and must have lived in the home at least six months. Dogs must be reliably house trained, current on rabies vaccination, responsive, comfortable in the equipment the program allows, and free of a history of aggression or of causing serious injury. They must welcome strangers, not merely put up with them. Pet Partners also says animals are not to be fed a raw meat diet.",
        "Those rules describe a settled adult, not a Golden who is still deciding whether hands are toys. The children article is the rehearsal: four paws on the floor, no hugging if the dog does not offer it, and an adult who stops the interaction when the dog turns away. A therapy visit is that skill with strangers who may move suddenly, smell like a hospital, or grab a fistful of feathering. If your dog cannot leave a party at home, a children’s ward will not create the off switch.",
      ],
      links: [
        { href: "/library/goldens-and-children", label: "Golden Retrievers and children" },
        { href: "/library/recall", label: "Recall for a Golden who loves everyone" },
      ],
    },
    {
      heading: "Friendliness is the start of the evaluation, not the end",
      paragraphs: [
        "The breed standard’s temperament line, friendly, reliable, and trustworthy, is why people picture a Golden in a library chair. Reliability is the word to underline. A dog who is wonderful with one calm adult and stiff with a wheelchair, a walker, or a dropped clipboard is telling you the visit would be unfair. So is a dog who cannot be touched on the feet, the ears, or the tail. Grooming and handling, practiced for years, are part of this work. So is coat care: a clean dog who is not shedding a mat onto a patient’s bed.",
        "Health belongs in the same conversation. A limp, an ear that hurts, or a dog who has started to guard a lap is a reason to stop visiting, not a reason to “see how the afternoon goes.” Pain changes behavior. Your veterinarian should know you are asking this dog to be handled by strangers. If the dog has ever snapped, the Pet Partners history rule is the honest one: that history matters, and a friendly breed reputation does not erase it. Therapy work is a gift when the dog is offering it. It is a bad favor when the dog is enduring it.",
      ],
      links: [
        { href: "/library/grooming-and-shedding", label: "Grooming and shedding" },
      ],
    },
  ],
};
