import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const childrenAndGrief: LibraryArticle = {
  slug: "children-and-grief",
  title: "Children and the death of a dog",
  description:
    "How to tell a child the truth about a Golden’s death without a euphemism that makes the veterinary clinic sound like sleep.",
  stage: "all",
  topic: "Senior years",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["after-euthanasia", "end-of-life-and-memorials", "goldens-and-children", "hospice-care"],
  sources: [s.avmaEuthanasia],
  faqs: [
    {
      question: "Should my child be in the room?",
      answer:
        "Only if they want to be, and an adult can be present for the child as well as for the dog. The end-of-life article says children should not be required to attend. Forcing a child to watch is not a lesson in love. Excluding a child who asked to say goodbye, without explaining, is its own confusion.",
    },
    {
      question: "What words should I avoid?",
      answer:
        "“Put to sleep” and “went to the farm” make the next veterinary visit, and bedtime, frightening. Say that the dog died, or that the veterinarian helped the dog die because the body could not be made comfortable. Use the dog’s name. A short true sentence is better than a soft false one.",
    },
    {
      question: "They seem fine. Did they not care?",
      answer:
        "Children often grieve in bursts. They may play, then ask a brutal question, then ask what’s for dinner. That pattern is not indifference. Answer the question again when it comes back. You do not need them to perform sadness on a schedule.",
    },
    {
      question: "Can they see the body?",
      answer:
        "If they want to, and an adult is with them, many families do. Explain first that the dog will be still and will not wake up. Do not force it. The after-euthanasia article is the practical hour. This one is the sentence you say.",
    },
  ],
  sections: [
    {
      heading: "A true sentence",
      paragraphs: [
        "The AVMA’s page for owners describes euthanasia as a death a veterinarian provides, with the dog made unconscious before the heart stops. Children can hear a plain version of that. They should not hear that the dog is sleeping at the clinic. The next time you say “we’re going to the vet,” or “time for bed,” a euphemism comes due.",
        "Match the sentence to the child’s age. A young child needs who died, that the dog will not come back, and that nobody in the family caused it by being loud or by forgetting a walk. An older child can hear more about the disease if they ask. The goldens-and-children article is how that child lived with the dog. It is the same child. They already know the dog’s name and the dog’s bad habits. Use those.",
      ],
      links: [
        { href: "/library/end-of-life-and-memorials", label: "End-of-life planning and memorials" },
        { href: "/library/goldens-and-children", label: "Golden Retrievers and children" },
      ],
    },
    {
      heading: "The appointment itself",
      paragraphs: [
        "Tell them what the room will be like before you ask if they want to come: the dog may already be tired, the veterinarian will give an injection, the dog will become still, and people may cry. Let them say no. If they say yes, give them a job that is not medical, such as holding a blanket or saying the dog’s name. An adult’s whole attention cannot be on the child and the dog at once. Bring another adult if you can.",
        "If the death was an emergency, you may be telling them after. Say that too: we did not have time to bring you, the dog was very sick, the veterinarians could not make the body work again. Do not invent a calmer story than the one that happened. Children compare notes. A false story is what they will correct later, loudly.",
      ],
      links: [
        { href: "/library/after-euthanasia", label: "After the euthanasia appointment" },
        { href: "/library/collapse-emergencies", label: "Bloat, heatstroke, and collapse" },
      ],
    },
    {
      heading: "The weeks of ordinary questions",
      paragraphs: [
        "Expect the question more than once. “Where is he?” is not defiance. Answer it. Keep meals and school as steady as you can. Let them draw the dog, or choose one toy to keep, if they want a concrete object. Do not require a funeral. Do not forbid one if they ask and it helps.",
        "Watch the child who was responsible for walks or feeding and now believes a missed day is why the dog died. Say the cause in words a veterinarian would recognize: cancer, a stomach that twisted, kidneys, old age with pain you could not take away. The hospice article is the care that came first, if there was time. Guilt is not a treatment plan for a child. If a child cannot sleep, will not eat, or talks about wanting to die, that is a human medical problem. Call their doctor or a crisis line. This page is not that help.",
      ],
      links: [
        { href: "/library/hospice-care", label: "Hospice care at home" },
        { href: "/library/hemangiosarcoma", label: "Hemangiosarcoma in Golden Retrievers" },
      ],
    },
  ],
};
