import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const epilepsyAndSeizures: LibraryArticle = {
  slug: "epilepsy-and-seizures",
  title: "Epilepsy and seizures",
  description:
    "What the AKC and a veterinary neurologist mean by idiopathic epilepsy, when one seizure is not a prescription, and which seizures are an emergency.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["collapse-emergencies", "common-poisons", "choosing-a-veterinarian", "common-health-issues"],
  sources: [s.akcEpilepsy, s.aahaEmergency],
  faqs: [
    {
      question: "Does one seizure mean the dog has epilepsy and needs medicine?",
      answer:
        "No. The AKC says one seizure does not mean there will be another, and it does not by itself mean anti-seizure medication. Epilepsy of unknown cause is a repeating brain disorder. A toxin, low blood sugar, a fever, or a brain problem can cause a single seizure. The clinic sorts those before anyone names a chronic disease.",
    },
    {
      question: "How common is it?",
      answer:
        "The AKC says epilepsy from an unknown cause affects almost 1 percent of dogs. Neurologist Karen Munana, quoted there, calls idiopathic epilepsy the most common chronic neurological condition in dogs. That is a dog figure, not a Golden Retriever rate. This page does not have a breed-only number.",
    },
    {
      question: "When do specialists talk about starting medication?",
      answer:
        "The AKC cites the International Veterinary Epilepsy Task Force. As a general rule, that group says to consider anti-seizure medication if a dog has two or more seizures within six months, prolonged or cluster seizures, severe signs after a seizure, or seizures that are getting worse or more frequent. Which drug, if any, is the veterinarian’s choice. This page does not name one.",
    },
    {
      question: "When is a seizure an emergency?",
      answer:
        "A seizure that does not stop, or seizures that cluster, is an emergency. The AKC says cluster seizures, two or more within 24 hours, carry a higher risk of death or injury. AAHA says to keep the dog from hitting furniture, keep your hands away from the mouth, and contact a veterinarian as soon as the seizure ends. If it has not ended, go now.",
    },
  ],
  sections: [
    {
      heading: "A seizure is an event. Epilepsy is a pattern.",
      paragraphs: [
        "The AKC describes epilepsy as a brain that repeatedly fires in abnormal spikes the dog cannot stop: twitching, convulsions, shaking, or spasms. A seizure is the event. It is not always epilepsy. The same article splits causes into reactive seizures, from a metabolic problem, a high fever, a toxin, or another whole-body illness; structural seizures, from a stroke, a brain tumor, an injury, or degeneration; and idiopathic epilepsy, which is not those other causes. Idiopathic epilepsy is further split into proven-genetic, suspected-genetic, and unknown.",
        "Karen Munana, a veterinary neurologist quoted by the AKC, says idiopathic epilepsy is the most common chronic neurological condition in dogs. The AKC’s figure for epilepsy of unknown cause is almost 1 percent of dogs, and higher in some breeds where a genetic component is suspected. Goldens are not given a separate rate on that page. Film the episode if you can do it without getting hurt. A video is more useful than a description written an hour later.",
      ],
    },
    {
      heading: "What you are looking at",
      paragraphs: [
        "The AKC describes a generalized seizure as involving the whole body, often with loss of consciousness: stiffness, falling, paddling, jaw chomping, trembling, vocalizing, and sometimes urine or stool. Many last 30 to 90 seconds. Some last longer. A seizure that continues, or that will not stop, is the emergency called status epilepticus. A focal seizure can be small: one leg, a stare, jaw movements, with consciousness still there. After a generalized seizure, dogs are often groggy, confused, uncoordinated, thirsty, or hungry. Some are temporarily blind or aggressive. That period is a clue. It is also a reason not to crowd the dog’s face.",
        "Not every twitch is a seizure. The AKC notes head bobbing that a dog can be distracted out of, and neck pain that causes shaking. Fly-snapping can be a seizure, a gut problem, or a compulsive behavior, and a neurologist quoted in the article says sorting those can take more than a guess. AAHA’s emergency list treats a seizure as a reason to call. Keep the dog from falling off furniture or down stairs. Do not put a hand in the mouth. Do not start a human drug.",
      ],
      links: [
        { href: "/library/collapse-emergencies", label: "Bloat, heatstroke, and collapse" },
        { href: "/library/common-poisons", label: "Chocolate, xylitol, and other poisons" },
      ],
    },
    {
      heading: "The workup, and the decision about medicine",
      paragraphs: [
        "The AKC lists criteria used for idiopathic epilepsy: two or more unprovoked seizures at least 24 hours apart, a first seizure between 6 months and 6 years of age, no other significant neurological problems, and blood and urine tests that do not explain the events. Outside that window, or with other neurologic signs, the clinic looks harder for a structural or metabolic cause. Advanced imaging is sometimes recommended and sometimes declined because it will not change the plan. Ask that question out loud.",
        "Medication is not automatic. The AKC says a dog with mild or infrequent seizures may live better without a drug, and that every case differs. The International Veterinary Epilepsy Task Force criteria it cites are the general rule for when to consider medicine: two or more seizures in six months, prolonged or cluster seizures, severe signs afterward, or seizures that are increasing. If a drug is started, the same article is blunt that doses have to stay on schedule. Skipping and then doubling is how control gets worse. What to give, and what bloodwork to recheck, belongs to the veterinarian who has the dog’s record. The collapse article is the night the seizure will not stop. This page is the pattern you bring to a daytime appointment.",
      ],
      links: [
        { href: "/library/choosing-a-veterinarian", label: "Choosing a veterinarian" },
        { href: "/library/common-health-issues", label: "Common health issues in Golden Retrievers" },
      ],
    },
  ],
};
