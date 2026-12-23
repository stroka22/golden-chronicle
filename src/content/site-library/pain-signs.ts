import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const painSigns: LibraryArticle = {
  slug: "pain-signs",
  title: "Pain signs owners miss",
  description:
    "Why AAHA says behavior is the main clue to pain, which quiet changes in a Golden are worth filming, and why human pain pills are not a shortcut.",
  stage: "all",
  topic: "Senior years",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["senior-golden-care", "cognitive-dysfunction", "exercise-needs", "common-health-issues"],
  sources: [s.aahaPainOwners, s.aahaPainGuidelines, s.aahaSeniorCare],
  faqs: [
    {
      question: "Do dogs cry when they hurt?",
      answer:
        "Often they do not. AAHA’s owner guidance says behavior change is the principal sign of pain. Less activity, a smaller appetite, restlessness, a flinch when touched, or a dog who seems “old” can be pain. Vocalizing is one sign, not the required one.",
    },
    {
      question: "What if my Golden is just slowing down?",
      answer:
        "AAHA says what families call old age is often arthritis, and that owners can notice abnormal behavior and still wait months before they act. Slowing down is a reason for an exam, not a reason to skip one. Your veterinarian can tell a stiff joint from a dog who is simply choosing the couch.",
    },
    {
      question: "Can I give my dog my own pain medicine overnight?",
      answer:
        "No. AAHA warns that human pain medications, or another pet’s, can be life-threatening. Call a clinic or an emergency hospital and describe the signs. Do not dose from the bathroom cabinet while you wait.",
    },
    {
      question: "How do I show the vet a pain I only see at home?",
      answer:
        "The 2022 AAHA pain guidelines say short videos and photos help, because some pain will not appear in the exam room. Film the stairs, the rise from a bed, or the moment the dog avoids a touch. Owners know normal. A departure from normal is the clue.",
    },
  ],
  sections: [
    {
      heading: "Quiet is not the same as comfortable",
      paragraphs: [
        "Golden Retrievers are often stoic in the way that makes families late. AAHA’s guide for owners says behavioral change is the main indicator of pain, and it lists signs that do not look like a scream: less activity, less appetite, lethargy, vocalizing, restlessness, aggression, less interest in people or other pets, dilated pupils, and a flinch when a sore spot is touched. It also says the thing you are calling old age may be arthritis. A cat who misses the litter box because they cannot climb in is the example they use. A Golden who will not jump into the car is the same idea.",
        "The 2022 AAHA pain-management guidelines add the clinical version. Dogs change posture and movement to protect a sore place. A poor appetite and an unusually calm dog can be subtle pain, not a good day. There is no owner-completed scale the guidelines endorse for acute pain at home, so the veterinary team has to coach you. For chronic joint pain, owners are good at seeing the change and, the guidelines note, often wait months before they do anything about it. That delay is the reason this page exists.",
      ],
      links: [
        { href: "/library/golden-retriever-wont-walk", label: "Golden Retriever won’t walk" },
        { href: "/library/golden-retriever-grunting", label: "Why does my Golden Retriever grunt?" },
        { href: "/library/senior-golden-care", label: "Caring for a senior Golden Retriever" },
      ],
    },
    {
      heading: "What to watch on an ordinary day",
      paragraphs: [
        "Compare the dog with their own last year. Hesitation at the bottom of the stairs. A shorter walk that used to be easy. Licking one joint. Slipping on the kitchen floor. Sitting crookedly. Avoiding being brushed along the spine or the hips. A head bob. Reluctance to shake. Getting up in stages. The guidelines mention awkward limb positions at rest, weight shifted off a sore leg, and a tucked-up belly as a possible sign of abdominal pain. You are not diagnosing the joint. You are collecting the film.",
        "Behavior can be the pain. A normally social Golden who growls when a child approaches the bed, or who stops greeting people, may be hurting. The guidelines say a sudden personality change needs an exam. So does the cognitive-dysfunction overlap: nighttime pacing can be a brain disease, pain, or both. Do not pick one and skip the clinic. AAHA also says pain should be checked at every visit, as a vital sign alongside temperature, pulse, and respiration. Mention the change even if you came in for a vaccine.",
      ],
      links: [
        { href: "/library/cognitive-dysfunction", label: "Canine cognitive dysfunction" },
        { href: "/library/goldens-and-children", label: "Golden Retrievers and children" },
        { href: "/knowledge/senior-comfort-and-mobility", label: "Senior comfort and mobility" },
      ],
    },
    {
      heading: "Puppies and adults hide it too",
      paragraphs: [
        "This is not only a senior article. A puppy who sits slowly, a young dog who is lame after fetch, and an adult who skips a meal and seems dull are the same instruction: call. The exercise and fetch articles are how repetitive play creates the limp. The guidelines’ point about videos applies at any age. A limp that vanishes in the parking lot is still a limp if you have it on your phone.",
        "After surgery or an injury, follow the written restrictions. “He seems fine” is not a release from crate rest. Ask which signs mean you should call before the recheck: more swelling, a refusal to bear weight, vomiting if a pain drug was started. Do not add a second medication because the first one has not “kicked in” by evening.",
      ],
      links: [
        { href: "/library/repetitive-fetch", label: "Fetch, shoulders, and repetition" },
        { href: "/library/exercise-needs", label: "Exercise needs through a Golden’s life" },
      ],
    },
    {
      heading: "What not to do while you wait",
      paragraphs: [
        "AAHA is explicit that human pain medicines and another animal’s medicines can be life-threatening. Ibuprofen, naproxen, and acetaminophen are not a bridge to Monday. Call an emergency clinic if the dog is unwilling to move, crying, bloated, or collapsed. For a slower change, book the soonest exam and bring the notes. Ask what the plan is if it is arthritis, a tooth, a back, or something inside the abdomen. Ask how you will know the treatment is working. More pills without a recheck is not a plan.",
        "Weight is part of pain care when the veterinarian says the dog is heavy. A leaner body loads sore joints less. That change is measured at the clinic, not guessed from a supplement. The senior-care guide covers the rest of the week: rugs, shorter walks, a ramp if it actually helps. Comfort is medical. It starts with someone believing the quiet dog.",
      ],
      links: [
        { href: "/library/common-health-issues", label: "Common health issues in Golden Retrievers" },
        { href: "/library/arthritis", label: "Arthritis in dogs" },
      ],
    },
  ],
};
