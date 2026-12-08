import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const spayAndNeuterTiming: LibraryArticle = {
  slug: "spay-and-neuter-timing",
  title: "Spay and neuter timing",
  description:
    "Why this site will not name a month for a Golden, and the questions to take to your veterinarian and your contract.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["choosing-a-veterinarian", "hip-dysplasia", "choosing-a-breeder-or-rescue", "obesity"],
  sources: [s.grcaHealth],
  faqs: [
    {
      question: "Is six months the rule?",
      answer:
        "Not on this site. Experts do not all agree about the best timing for Golden Retrievers, and the Golden Retriever Club of America discusses the research and the trade-offs on its health pages. A clinic, a breeder contract, and a rescue policy can each name a different age. Your veterinarian is the person who can weigh this dog.",
    },
    {
      question: "What should I ask?",
      answer:
        "Ask what they recommend for this dog and why. Ask how joints, behavior, and the chance of an unintended litter are being weighed. Ask what the contract requires, and whether that date conflicts with the medical advice. Ask what changes after the surgery for calories and for exercise while the incision heals.",
    },
    {
      question: "Does the contract decide it?",
      answer:
        "A contract can require a surgery by a date. GRCA notes that early and later neutering each carry a mix of health effects, and it tells buyers to learn that and then check that the contract does not lock in a choice they do not want. If it does, that is a conversation before you sign, not a surprise at five months. A contract is not a medical exam.",
    },
    {
      question: "We adopted an adult who is already altered. Is there a decision left?",
      answer:
        "The timing decision is done. Weight, behavior, and any orthopedic history are not. Tell the clinic the dog is spayed or neutered, ask whether calories should change, and do not treat “already altered” as a full medical history.",
    },
  ],
  sections: [
    {
      heading: "A decision this page will not make for you",
      paragraphs: [
        "When to spay or neuter a Golden is a question on which experts do not all agree. The Golden Retriever Club of America’s health and research pages discuss the effects of early spay or neuter in this breed. Read them if you want the club’s framing. Then talk to the veterinarian who can see this dog, this household, and this orthopedic risk. This article will not pick an age, a weight, or a season. Publishing a month here would pretend a consensus the sources do not offer.",
        "The teenage-training guide on this site says the same thing in fewer words, because the question usually arrives when the dog is adolescent and everyone is tired. Joint health, behavior, and the risk of a litter can pull in different directions. Large-breed growth is part of why clinics no longer all recite one age. Your job is to hear the reasons, not to collect a slogan.",
      ],
      links: [
        { href: "/knowledge/training-the-teenage-golden", label: "Training the teenage Golden" },
        { href: "/library/choosing-a-veterinarian", label: "Choosing a veterinarian" },
      ],
    },
    {
      heading: "What to put on the list",
      paragraphs: [
        "Ask how the recommendation would change if this dog’s parents had hip or elbow disease, or if this dog is already limping. The hip article is the screening conversation. It is not a reason to delay or rush surgery on your own. Ask about mammary and testicular disease in the terms your veterinarian uses, and ask them to separate what is well studied from what is still argued. Ask about behavior only with a specific problem in front of you. Neutering is not a training plan. The house-training article notes that Merck describes less marking in many intact males after neuter, and it still sends the decision back to the clinic.",
        "Ask about the week after. Incision care, a cone or a suit, and no fetch until they say so. Ask whether calories should drop once the dog is altered and less frantic, or not yet, because a growing dog and an adult do not get the same answer. The obesity article is the body-condition chart for later. It is not a reason to underfeed a puppy.",
      ],
      links: [
        { href: "/library/hip-dysplasia", label: "Hip dysplasia in Golden Retrievers" },
        { href: "/library/house-training-an-adult", label: "House training an adult rescue Golden" },
        { href: "/library/obesity", label: "Obesity as a disease" },
      ],
    },
    {
      heading: "Contracts, rescues, and the sentence to refuse",
      paragraphs: [
        "Breeders often put a spay or neuter date in the contract, sometimes with limited registration. The breeder article tells you to read that clause before you pay. GRCA notes that early and later neutering each carry a mix of health effects, and it tells buyers to learn that and then check that the contract does not lock in a choice they do not want. If you want the veterinarian to decide the month, the contract has to allow that. Negotiate it while you still can.",
        "Rescues often alter dogs before adoption, or they schedule the surgery as part of the adoption. That can be the right policy for a shelter and still be a medical fact you should know. Ask what was done, at what age if they know it, and what records come home. Do not let anyone, including a webpage, tell you that one age is “the responsible one” for every Golden. Responsible is the conversation, written down, with the person who will see the dog afterward.",
      ],
      links: [
        { href: "/library/choosing-a-breeder-or-rescue", label: "Choosing a breeder or a rescue" },
        { href: "/library/adopting-a-golden-retriever", label: "Adopting a Golden Retriever" },
      ],
    },
  ],
};
