import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const choosingAVeterinarian: LibraryArticle = {
  slug: "choosing-a-veterinarian",
  title: "Choosing a veterinarian for a Golden",
  description:
    "What AAHA accreditation does and does not mean, and the questions worth asking before a puppy’s first fever or a senior’s bad night.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["core-vaccines", "common-health-issues", "puppy-diarrhea", "senior-golden-care"],
  sources: [s.aahaAccreditation, s.avmaPetOwners, s.aahaEmergency],
  faqs: [
    {
      question: "Does my dog’s clinic have to be AAHA accredited?",
      answer:
        "No. AAHA says it is the only organization that accredits companion-animal hospitals in the United States and Canada, and that accreditation is voluntary. A hospital that has it has been evaluated against AAHA’s standards. A hospital that has not can still practice good medicine. Accreditation is a public signal, not a license and not a ranking of every good veterinarian.",
    },
    {
      question: "What do I ask on the first call?",
      answer:
        "Hours, how after-hours emergencies work, whether you will usually see the same veterinarian, and how they handle a scared puppy or a painful senior. Ask which records they want before the first visit. The AVMA describes health care as teamwork. A clinic that will not let you ask questions is a poor fit, accredited or not.",
    },
    {
      question: "Should I pick the clinic closest to the house?",
      answer:
        "Distance matters on the day you are in a hurry, and it is not the only fact. You also need an emergency hospital whose address you have written down for nights and weekends. AAHA’s emergency guide says that if you are worried, call rather than wait. Know which number is the daytime clinic and which is the night hospital before you need either.",
    },
    {
      question: "When do I change veterinarians?",
      answer:
        "If you cannot tell the truth about diet, diarrhea, or behavior, or if pain and fear are dismissed as “just a Golden,” get the records and find another clinic. You do not need a crisis to switch. You do need the medical history in writing so the next veterinarian is not starting from your memory.",
    },
  ],
  sections: [
    {
      heading: "You are hiring a clinician, not a brand",
      paragraphs: [
        "A Golden Retriever will see a veterinarian for vaccines, growth, ears, teeth, lameness, and, too often, the diseases the health overview lists. The relationship has to survive a scared puppy and a frightening phone call ten years later. The AVMA describes keeping an animal healthy as teamwork, with the owner as part of the team. That is the test. Can you ask a basic question without being rushed past it? Will they explain a plan in words you can repeat in the car?",
        "Start before the puppy arrives, or before a senior’s next bad week. A first visit in a crisis is a bad time to discover the clinic is not taking new clients. Bring records from the breeder, rescue, or previous hospital. The puppy-guide vaccine chapter is the list of what to carry in the folder.",
      ],
      links: [
        { href: "/puppy-guide/vet-visits-and-vaccines", label: "Vet visits and vaccines" },
        { href: "/library/common-health-issues", label: "Common health issues in Golden Retrievers" },
      ],
    },
    {
      heading: "What the AAHA logo is",
      paragraphs: [
        "AAHA says it is the only organization accrediting companion-animal hospitals in the United States and Canada, and that the choice to be accredited is voluntary. Hospitals that earn it are evaluated against standards that AAHA says cover anesthesia, dentistry, pain, records, and the rest of practice, and the standards are updated. The red logo is a shortcut: someone outside the clinic looked. It is not a government license. A licensed veterinarian can practice without it. Use the logo as one question, “Have you been through that evaluation?”, not as a rule that every other clinic is unsafe.",
        "If you want that evaluation, AAHA publishes a finder. Then still visit. Watch how they handle a dog who is afraid. A standard on paper does not tell you whether this team will let your Golden puppy take a treat during an exam or whether they will pin a senior who is sore. Ask how they score pain. The pain-signs article is what you are hoping they already take seriously.",
      ],
      links: [
        { href: "/library/pain-signs", label: "Pain signs owners miss" },
      ],
    },
    {
      heading: "Questions that save a Saturday night",
      paragraphs: [
        "Ask how appointments work when you are worried the same day. Ask where they send emergencies after hours, and drive that route once when you are not scared. AAHA’s emergency page says ongoing vomiting or diarrhea, especially in a puppy or a senior, trouble breathing, collapse, and a suddenly swollen abdomen are reasons to go, and that uncertainty itself is a reason to call. Write both phone numbers where a pet sitter can find them.",
        "Ask who covers dentistry, orthopedic injuries, and cancer referrals. A general practice does not have to do everything. It does have to tell you when a specialist is the next step, and it has to send the records. For a Golden, ears, skin, hips, and the cancers in the health articles will come up. You are not insulting a clinic by asking whether they refer. You are asking whether they will.",
      ],
      links: [
        { href: "/library/puppy-diarrhea", label: "Puppy diarrhea in the first week" },
        { href: "/library/bloat-and-gdv", label: "Bloat and GDV" },
      ],
    },
    {
      heading: "The first visit is the interview",
      paragraphs: [
        "For a puppy: vaccines already given, the schedule they recommend here, parasite prevention for your county, when socialization outside the house is reasonable, and how to reach them if the stool turns bloody on a Sunday. The core-vaccine and socialization articles are your homework, not a script you read at the clinic. For a senior: what “senior” means for this dog, which changes are pain, and what an emergency looks like at 2 a.m. The senior-care guide is the home version.",
        "Pay attention to whether they examine the dog in front of you and tell you what they find. A good clinic will also tell you what can wait. If every visit feels like a sale, or every worry is waved off, you have your answer. Changing clinics is allowed. Leaving without the record is the mistake.",
      ],
      links: [
        { href: "/library/core-vaccines", label: "Core vaccines for a Golden puppy" },
        { href: "/library/senior-golden-care", label: "Caring for a senior Golden Retriever" },
        { href: "/library/when-is-a-golden-a-senior", label: "When a Golden becomes a senior" },
      ],
    },
  ],
};
