import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const goldenRetrieverWontWalk: LibraryArticle = {
  slug: "golden-retriever-wont-walk",
  title: "Golden Retriever won’t walk",
  description:
    "Why a Golden Retriever won’t walk on a leash or stops walking, from leash training and fear to pain and illness, and gentle, reward-based ways to help.",
  metaTitle: "Golden Retriever Won’t Walk on a Leash? Causes and Fixes",
  metaDescription:
    "Why won’t my Golden Retriever walk? Leash training, fear, and health reasons a dog stops or refuses to walk, when it signals pain, and how to help.",
  stage: "all",
  topic: "Everyday care",
  published: "2026-12-21",
  updated: "2026-12-21",
  related: [
    "loose-leash-walking",
    "noise-fear",
    "pain-signs",
    "golden-retriever-limping",
  ],
  sources: [s.petmdWontWalk],
  faqs: [
    {
      question: "Why won’t my Golden Retriever walk on a leash?",
      answer:
        "PetMD quotes dog trainer Megan Stanley saying that wearing a leash is not natural to a dog, and that distractions such as smells, people, and squirrels make walks harder. A dog may also be fearful of the outside world, or have a health problem.",
    },
    {
      question: "Can refusing to walk mean my Golden is in pain?",
      answer:
        "It can. PetMD quotes veterinarian Dr. Ryane Englar saying she is much more worried about a dog that always walked fine and then does not, which might be a sign of pain. She lists possible causes such as infection, illness, metabolic disease, undiagnosed diabetes, organ failure, or Lyme disease.",
    },
    {
      question: "How do I get my Golden to walk on a leash?",
      answer:
        "PetMD suggests introducing the collar and leash slowly, pairing them with food rewards, letting the dog drag the leash at first, and rewarding the dog while it is moving forward rather than when it stops. Use high-value treats and praise, and be patient.",
    },
    {
      question: "Should I pull my Golden along if it won’t walk?",
      answer:
        "PetMD quotes Dr. Englar recommending being gentle and positive and speaking in warm tones, and says that if you are getting frustrated it is best to stop and start another day. It also advises against choke chains.",
    },
  ],
  sections: [
    {
      heading: "Leash walking is a learned skill",
      paragraphs: [
        "PetMD quotes Megan Stanley, chair of the board of the Association of Professional Dog Trainers, saying people often assume that attaching a leash to a dog is natural, but it is not. She suggests introducing new equipment slowly, letting the dog smell and explore it, and pairing collars and leashes with food rewards.",
        "Her steps include letting the puppy drag the leash, starting at home and then going outside, then picking up the leash and letting the puppy lead within reason before directing its movements. She says most people expect a puppy to walk nicely right away, but outside there are many distractions, such as smells, people, and squirrels.",
      ],
      links: [
        { href: "/library/loose-leash-walking", label: "Loose-leash walking" },
      ],
    },
    {
      heading: "Reward moving, not stopping",
      paragraphs: [
        "Stanley says that when a dog starts to walk forward after being asked, reward it while it is moving, not stopping, and that many owners go back to the dog and reward the stopping, which is counterproductive. She recommends high-value treats, such as freeze-dried liver, and verbal praise.",
        "For an adult dog that is not used to a leash, she says the process is the same but takes longer, because the dog is learning something new. Patience, she says, goes a long way.",
      ],
    },
    {
      heading: "Fear and the outside world",
      paragraphs: [
        "Stanley says a dog might simply find going out into the world scary and needs to find confidence, so owners can introduce the world gradually and reassure the dog it is safe. If a dog is scared by something like a garbage truck, she suggests soothing it and, if possible, avoiding walks when the truck is out. She says dogs usually need a few minutes to recover and realize they are not in danger.",
        "Dr. Ryane Englar, a veterinarian, says that if you are getting frustrated, it is best to stop and start a different day, and recommends being gentle and positive.",
      ],
      links: [
        { href: "/library/noise-fear", label: "Noise fear" },
        { href: "/library/leash-reactivity", label: "Leash reactivity" },
      ],
    },
    {
      heading: "When it could be health",
      paragraphs: [
        "Dr. Englar says she is much more worried about a dog that always walked fine and then does not, because it might be a sign of pain. She lists possible causes of not wanting to walk, including infection, illness, metabolic disease, undiagnosed diabetes, organ failure, or Lyme disease.",
        "PetMD says that if you have concerns, or notice a marked change in behavior that does not resolve quickly, book an appointment with your veterinarian.",
      ],
      links: [
        { href: "/library/golden-retriever-limping", label: "Golden Retriever limping" },
        { href: "/library/pain-signs", label: "Pain signs owners miss" },
        { href: "/library/arthritis", label: "Arthritis in Golden Retrievers" },
      ],
    },
    {
      heading: "Equipment and trainers",
      paragraphs: [
        "PetMD says a harness might make leash training easier for a dog that has never walked on a leash, and notes that harnesses avoid putting pressure on the neck. Dr. Englar advises against choke chains.",
        "If your dog has a clean bill of health and you have tried training yourself without success, PetMD suggests a trainer who uses only positive reinforcement.",
      ],
      links: [
        { href: "/library/best-leash-for-golden-retriever", label: "Best leash for a Golden Retriever" },
        { href: "/gear/best-harnesses", label: "Best harnesses for Golden Retrievers" },
        { href: "/library/when-to-hire-a-trainer", label: "When to hire a trainer" },
      ],
    },
  ],
};
