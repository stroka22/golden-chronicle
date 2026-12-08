import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const dogAndNewBaby: LibraryArticle = {
  slug: "dog-and-new-baby",
  title: "A Golden and a new baby",
  description:
    "What AKC trainers and a veterinary hospital say to set up before a baby comes home, and which dogs should see a behaviorist first.",
  stage: "all",
  topic: "Training",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["goldens-and-children", "settle-and-place", "resource-guarding", "training-basics"],
  sources: [s.akcNewBaby, s.akcDogsAndBabies, s.vcaInfants],
  faqs: [
    {
      question: "Can the dog and the baby be left in a room together if I am nearby?",
      answer:
        "No. The AKC says not to leave a baby unsupervised with a dog, and not to leave a baby on the floor with a dog even if you are right there. A dog can move faster than a person who is looking at a phone. The children article is the same rule for toddlers.",
    },
    {
      question: "Licking the baby means he loves them, right?",
      answer:
        "The AKC says licking, sniffing, and mouthing are exploration and can be stress, not affection. Do not allow the dog to lick the baby. Lip licking, yawning, looking away, a furrowed brow, and ears back are signals the dog wants space. Do not punish those signals. Move the dog to a bed or a gate with a chew.",
    },
    {
      question: "Which dogs should not be introduced casually?",
      answer:
        "VCA names three histories that need a veterinary behaviorist before any introduction: aggression toward babies or children, aggression toward adults, and predatory behavior such as chasing and killing other animals. That visit is planning, not a verdict that the dog is bad.",
    },
    {
      question: "When is the introduction itself?",
      answer:
        "VCA says the better moment is a calm dog and a quiet baby, with two adults: one holding the baby, one managing and paying the dog. The dog is on a leash. Bring the baby to the dog rather than letting the dog charge over. The first meetings are at a distance. Do not start with a lick.",
    },
  ],
  sections: [
    {
      heading: "Before the due date, not in the doorway",
      paragraphs: [
        "The AKC’s pre-baby list is ordinary and early. The dog should already know sit, down, and stay well enough to use them when the house is interesting. A class is reasonable if those cues are rusty. Practice the nursery rule now: if the dog will not be allowed in that room, teach the gate with praise before there is a baby behind it. A crying-baby recording, played sometimes and paired with something the dog likes, is the AKC’s desensitization step. A blanket that smells like the baby, brought home ahead of the people, gives the dog the scent without the noise.",
        "Set up a place the dog can relax away from the new equipment. The AKC calls these success stations: a crate or a gated bed where high-value chews happen, so the baby’s arrival predicts something good and also predicts a way out. The settle article is that mat. Do not install it the hour you come home from the hospital.",
      ],
      links: [
        { href: "/library/training-basics", label: "Training basics" },
        { href: "/library/settle-and-place", label: "Place, settle, and an off switch" },
      ],
    },
    {
      heading: "The day you come home",
      paragraphs: [
        "The AKC says the dog will likely be excited to see the person who was gone, and may jump. Someone else should carry the baby for that greeting. The person the dog missed says hello first, without the baby in their arms. Then the introduction, on a leash, with the dog sitting, and treats when the baby is the boring center of the room. VCA wants the dog close enough to see and, later, to smell, and not close enough to reach a face. Repeat short, quiet meetings. Stop when the baby gets noisy or the dog gets tight.",
        "Keep the dog’s walks and meals. A dog who loses every routine on the same day the house smells new is a dog with nothing good attached to the baby. Toss a treat when you are holding or changing the baby so the baby predicts pay, not exile. Never leave them alone together. That sentence does not expire when the dog “seems fine.”",
      ],
      links: [
        { href: "/library/goldens-and-children", label: "Golden Retrievers and children" },
      ],
    },
    {
      heading: "What to take seriously",
      paragraphs: [
        "VCA says most dogs accept an infant after a period of curiosity, and that serious injuries are rare and real. There is no Golden-only prediction on that page. The histories that should send you to a veterinary behaviorist first are prior aggression to children, prior aggression to adults, and a dog who chases and kills other animals. Resource guarding of a bed, a toy, or a person is the guarding article. A new baby does not cure it.",
        "Stiff body, a hard stare, growling, or snapping is not a phase to scold away in the nursery. Separate them and call a professional. Do not punish the growl. A growl is information. A dog who has been punished for warning you is a dog who may skip the warning. The children article covers toddlers who pull ears. Babies do not pull ears yet. They still get the same adult supervision.",
      ],
      links: [
        { href: "/library/resource-guarding", label: "Resource guarding" },
        { href: "/library/choosing-a-veterinarian", label: "Choosing a veterinarian" },
      ],
    },
  ],
};
