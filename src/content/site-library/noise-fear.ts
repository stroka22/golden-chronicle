import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const noiseFear: LibraryArticle = {
  slug: "noise-fear",
  title: "Fear of thunderstorms and fireworks",
  description:
    "How Merck distinguishes fear from a phobia, why a safe place has to be practiced before the storm, and why flooding the dog with noise makes it worse.",
  stage: "all",
  topic: "Training",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["fireworks", "separation-anxiety", "settle-and-place", "alone-time"],
  sources: [s.merckBehavior, s.vcaNoise],
  faqs: [
    {
      question: "Is a scared dog being dramatic?",
      answer:
        "No. Merck describes fear as a response to a real or perceived threat, and a phobia as a marked, persistent fear that is out of proportion and always harmful to the dog. Thunder, fireworks, and gunshots are the common noise triggers. Panting, pacing, hiding, salivating, and a dog who will not settle are clinical signs, not a personality.",
    },
    {
      question: "Should I comfort them or will that reward the fear?",
      answer:
        "Stay calm and help the dog get to a place that is already safe. Punishing a scared dog does not teach courage. Merck’s treatment is management, a change in the emotional response, and skills such as settling. It is not a correction.",
    },
    {
      question: "Can I play storm sounds to fix it?",
      answer:
        "Only as controlled exposure, and not at full volume. Merck says recordings should start low enough that fear is not triggered, paired with something the dog likes, and increased only while the dog stays relaxed. Volume should not simply climb every session. Flooding, forcing the dog to endure the full noise until the fear “burns out,” is not recommended and can sensitize the dog. The fireworks article is the holiday version of that warning.",
    },
    {
      question: "Will medication help?",
      answer:
        "Merck says early medication can be necessary and can be in the dog’s interest. Which drug, if any, is the veterinarian’s decision after they have ruled out other illness. This page does not name one or give a dose. Do not use a human sedative.",
    },
  ],
  sections: [
    {
      heading: "Fear, anxiety, and a phobia are not the same sentence",
      paragraphs: [
        "The Merck Veterinary Manual separates the words. Fear is a response to a threat that is here. Anxiety is sustained worry about a threat that is not here. A phobia is a marked, persistent fear out of proportion to the threat, and it is always maladaptive. Noise is a common inanimate trigger: thunderstorms, fireworks, gunshots. After a bad exposure, a dog can start to fear the things that arrive with the noise. Merck’s example is a thunderstorm phobia that spreads to rain, wind, or a change in air pressure.",
        "Signs can be a low body, a raised coat, vocalizing, yawning, lip licking, a racing heart, panting, drooling, or a gut upset. Some dogs hide. Some try to escape. Some become aggressive if they cannot leave. VCA’s behavior veterinarians, already used on the fireworks page, add a practical crate warning: a crate is a haven for some dogs and a place others will injure themselves trying to get out of. Do not shut a panicking dog in and leave.",
      ],
      links: [
        { href: "/library/golden-retriever-howling", label: "Golden Retriever howling" },
        { href: "/library/fireworks", label: "Fireworks and the Fourth of July" },
      ],
    },
    {
      heading: "A safe place is built on a quiet Tuesday",
      paragraphs: [
        "Merck’s first step is to find every situation that sets the fear off and avoid it when you can. Each uncontrolled exposure strengthens the fear. For predictable noise, a safe haven helps: a basement, an interior room, a crate the dog already likes, sound-absorbing curtains, white noise. It only works if the dog has good associations with that place before the storm. Take the dog there before the noise starts, not after they are already frantic.",
        "Settle on a mat is the skill Merck names for managing arousal. The settle article is that cue. It is not a trick you teach during the first thunderclap. The alone-time article matters because Merck notes substantial overlap between noise phobia and distress at being left. A dog who is afraid of both needs both plans, and a camera if you are not home, so you are not guessing which one you are seeing.",
      ],
      links: [
        { href: "/library/settle-and-place", label: "Place, settle, and an off switch" },
        { href: "/library/separation-anxiety", label: "Separation anxiety" },
        { href: "/library/alone-time", label: "Alone-time training" },
      ],
    },
    {
      heading: "Practice that helps, and practice that harms",
      paragraphs: [
        "Controlled exposure, in Merck’s account, uses recordings at a volume that does not produce fear, paired with food or play, and only then a gradual, uneven rise in volume and duration while the dog stays relaxed. If fear shows up, you went too far. Flooding, holding the dog in the full stimulus until the fear is supposed to extinguish, is not recommended. It is hard to do correctly, it can make the problem worse, and the welfare cost is real.",
        "The night of the fireworks is management, not a training session. The fireworks article has the indoor plan, identification, and the warning not to take the dog to watch. If the dog is already phobic, book the veterinarian before the season, not during the barrage. Medication is a clinical tool. A human pill from the bathroom is a poisoning.",
      ],
      links: [
        { href: "/library/common-poisons", label: "Chocolate, xylitol, and other poisons" },
        { href: "/library/choosing-a-veterinarian", label: "Choosing a veterinarian" },
      ],
    },
  ],
};
