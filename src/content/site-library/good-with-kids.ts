import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const goodWithKids: LibraryArticle = {
  slug: "good-with-kids",
  title: "Are Golden Retrievers good with kids?",
  description:
    "The breed standard describes a friendly dog. The AVMA says any dog can bite, and that children are not left alone with one.",
  metaDescription:
    "Are Golden Retrievers good with kids? The standard describes a friendly dog, but the AVMA says any dog can bite and kids shouldn’t be left alone with one.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["goldens-and-children", "dog-and-new-baby", "bite-inhibition", "first-time-owners"],
  sources: [s.akcStandard, s.avmaDogBite2026, s.avmaDogBiteBrochure],
  faqs: [
    {
      question: "Does the breed guarantee a safe family dog?",
      answer:
        "No. The AKC standard describes a friendly, reliable, trustworthy temperament and says hostility toward people in ordinary situations is not in keeping with Golden Retriever character. That is the aim. The AVMA’s position is that any dog can bite and that prevention is not about breed. A reputation is not supervision.",
    },
    {
      question: "Can the kids have the dog as their responsibility?",
      answer:
        "An adult owns the walks, the feeding, the training, and the interruptions. A child can help. A child does not replace the adult in the room. The AVMA says children, especially young children, should never be left alone with a dog, including the family pet.",
    },
    {
      question: "Are hugs fine if he has never bitten?",
      answer:
        "The AVMA’s brochure says even the family dog might not appreciate a hug. Pet the chest, back, or shoulders, and stop if the dog turns away. A history without a bite is not a permission slip for climbing on the dog.",
    },
    {
      question: "What if he growls at a child?",
      answer:
        "Stop the contact and call the veterinarian. A growl is information. Punishment for the growl can remove the warning. The children article is the referral: a veterinary behaviorist if a child was the target, not a harder correction.",
    },
  ],
  sections: [
    {
      heading: "Friendly is the standard, not a force field",
      paragraphs: [
        "People search this because Golden Retrievers are sold as the family dog. The AKC standard supports the reputation: friendly, reliable, trustworthy, and not hostile to people in ordinary situations. Read the next sentence from the AVMA before you stop there. In its April 2026 statement for National Dog Bite Prevention Week, the association said any dog can bite, that most bites are preventable when people understand how dogs communicate, and that dog-bite prevention is not about breed.",
        "The children article has the brochure’s household rules and the numbers the AVMA published with that statement. This page will not repeat the statistic as if it were a Golden rate. It will say the breed’s good name does not take a family out of those rules.",
      ],
      links: [
        { href: "/library/goldens-and-children", label: "Golden Retrievers and children" },
        { href: "/library/dog-and-new-baby", label: "A Golden and a new baby" },
      ],
    },
    {
      heading: "The rules that do not depend on the breed",
      paragraphs: [
        "Never leave a baby or a small child alone with the dog. Do not let children hug the neck, kiss the face, or lie on the dog. Leave sleeping dogs, eating dogs, and dogs with a chew alone. Give the dog a way to leave the room. Pain and illness raise the risk, which is why a grumpy week is a veterinary visit.",
        "A Golden is a large dog. The size article is the weight in the standard. A friendly lean from a seventy-pound dog knocks a small child down even when nobody meant harm. Teach the dog a greeting that keeps four feet on the floor. The jumping article is that skill. It is not optional in a house with toddlers.",
      ],
      links: [
        { href: "/library/how-big-do-goldens-get", label: "How big do Golden Retrievers get?" },
        { href: "/library/jumping", label: "Jumping on people" },
      ],
    },
    {
      heading: "Choose the individual, then tell the truth",
      paragraphs: [
        "Meet adult dogs from the family you are considering. Ask how they live with children, and ask what the dog does when a child is too much. A puppy is not a finished temperament. The bite-inhibition article is the mouthing you will actually live with for months.",
        "If you already have the dog and a child is on the way, start the management before the baby comes home. If the dog is already stiff around children, do that work with a professional before you rely on the breed story. A Golden can be a wonderful dog for a family that supervises. The families who skip that part are who the AVMA is talking to.",
      ],
      links: [
        { href: "/library/bite-inhibition", label: "Bite inhibition" },
        { href: "/library/first-time-owners", label: "Are Goldens good for first-time owners?" },
      ],
    },
  ],
};
