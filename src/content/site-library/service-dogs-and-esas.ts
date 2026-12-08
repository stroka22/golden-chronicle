import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const serviceDogsAndEsas: LibraryArticle = {
  slug: "service-dogs-and-esas",
  title: "Service dogs and emotional support animals",
  description:
    "The ADA’s line between a task-trained service dog and an emotional support animal, and why a Golden’s reputation is not a legal status.",
  stage: "all",
  topic: "Planning",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["therapy-dogs", "canine-good-citizen", "training-basics", "choosing-a-breeder-or-rescue"],
  sources: [s.adaService],
  faqs: [
    {
      question: "Is a Golden Retriever automatically a service dog?",
      answer:
        "No. ADA.gov defines a service animal as a dog individually trained to do work or perform tasks for a person with a disability. Breed, a vest, and a friendly reputation are not that training. A Golden can be a service dog if the individual dog is trained to do the work. Most family Goldens are not.",
    },
    {
      question: "Is an emotional support animal a service dog?",
      answer:
        "Not under the ADA, as the Department of Justice states it. Emotional support, therapy, comfort, and companion animals are not service animals, because comfort from being present is not a trained task. Some state or local housing rules differ. The federal public-access rule does not. A letter you bought online does not change that sentence.",
    },
    {
      question: "Does a CGC title or a therapy visit count?",
      answer:
        "No. Canine Good Citizen is a manners test. A therapy dog visits by invitation. The therapy article is that difference. Neither one is a task trained for one person’s disability, and neither one creates a right to enter a shop.",
    },
    {
      question: "Can a business ask for papers?",
      answer:
        "This page will not invent a script. Read ADA.gov before you rely on a summary, including this one. What the therapy article already quotes is the definition and the exclusion of support and therapy animals. A vest is not documentation. If you need the dog for a disability, talk with the people who know your rights. Do not buy a certificate from a website that promises public access.",
    },
  ],
  sections: [
    {
      heading: "A task, not a breed",
      paragraphs: [
        "The U.S. Department of Justice, on ADA.gov, defines a service animal as a dog individually trained to do work or perform tasks for a person with a disability. The same FAQ says emotional support, therapy, comfort, and companion animals are not service animals under the ADA, because comfort from being present is not a trained task. That is the line. A Golden Retriever is a common face in assistance work because the breed is trainable and social. The face is not the qualification.",
        "The therapy-dog article already uses those sentences for visiting dogs. This page is the search that mixes the words up. A family Golden who helps you feel better is allowed to be a pet. Calling the pet a service dog to get into a restaurant is not what the FAQ describes.",
      ],
      links: [
        { href: "/library/therapy-dogs", label: "Therapy dogs" },
        { href: "/library/canine-good-citizen", label: "Canine Good Citizen" },
      ],
    },
    {
      heading: "What a vest cannot do",
      paragraphs: [
        "Gear that says “service dog” is a costume unless the dog is individually trained to perform a task for a person with a disability. The Department of Justice’s exclusion of emotional support animals does not yield to a patch. Some state or local rules differ from the federal public-access rule. If you are reading this to solve housing or air travel, read the current rule for that setting. This site will not pretend one paragraph covers every agency.",
        "Training still matters for a pet. The manners in the CGC list make a Golden easier to live with. They do not convert the dog. If you are choosing a puppy because you hope for service work, talk with a program or a trainer who actually places dogs, and read the health-screening articles. A task is a job. Hips, temperament, and the individual dog decide whether that job is fair to ask.",
      ],
      links: [
        { href: "/library/training-basics", label: "Training basics" },
        { href: "/library/common-health-issues", label: "Common health issues in Golden Retrievers" },
      ],
    },
    {
      heading: "Do not shop for a shortcut",
      paragraphs: [
        "Registries that sell certificates, letters that arrive without anyone meeting you, and listings that promise a “service Golden” by a date are the same shape as the puppy-scam article: money first, dog later, paperwork that does not mean what it says. A real program will talk about washing out, health, and the handler’s part. A real pet is allowed to just be a pet.",
        "If your dog is afraid, aggressive, or unable to settle in public, that is a training and veterinary question. It is not fixed by a new label. The behavior articles are the place to start. Public access, where it exists, belongs to a dog who can do the work safely. It is not a prize for loving the breed.",
      ],
      links: [
        { href: "/library/puppy-scams", label: "Puppy scams" },
        { href: "/library/separation-anxiety", label: "Separation anxiety" },
      ],
    },
  ],
};
