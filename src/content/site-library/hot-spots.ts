import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const hotSpots: LibraryArticle = {
  slug: "hot-spots",
  title: "Hot spots on Golden Retrievers",
  description:
    "What acute moist dermatitis is, why a thick wet coat makes it worse, and why the AKC says to call a veterinarian instead of waiting it out.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["allergies-and-itchy-skin", "ear-infections", "how-often-to-bathe", "flea-and-tick-prevention"],
  sources: [s.akcHotSpots],
  faqs: [
    {
      question: "What is a hot spot?",
      answer:
        "The AKC describes it as acute moist dermatitis: a local patch of inflamed, infected skin. It often starts as a small red area that looks like a bug bite, then spreads into a hot, red, oozing, painful lesion as the dog licks and scratches.",
    },
    {
      question: "Are Goldens prone to them?",
      answer:
        "The AKC says some thick-coated breeds, including Golden Retrievers, are predisposed, and that hot spots are more common in warm, humid weather and on dogs who stay wet from swimming or baths. The coat holds moisture against the skin. That is a grooming problem and a medical one.",
    },
    {
      question: "Can I treat it at home?",
      answer:
        "The AKC says the first step is the veterinarian. Waiting lets the spot grow. The clinic looks for the itch underneath: fleas, allergies, an ear, a mat, anal sacs, or boredom licking. Clipping and cleaning are things the article describes as typical veterinary treatment, not a kitchen project on a painful dog.",
    },
    {
      question: "How do I prevent the next one?",
      answer:
        "Treat the cause the vet found. Keep the coat brushed and dry. Rinse and dry after swims. Stay on the parasite plan your veterinarian prescribed. The flea article and the bathing article are the practical half. A hot spot that keeps returning is an allergy or infection plan, not a new shampoo hobby.",
    },
  ],
  sections: [
    {
      heading: "A small red spot that does not stay small",
      paragraphs: [
        "The AKC defines a hot spot, acute moist dermatitis, as a local area of skin inflammation and bacterial infection. It often begins as a red speck owners take for an insect bite. Unlike a bite that fades, it worsens quickly into a hot, red, oozing, painful lesion. The dog’s licking and chewing are what spread it. Anything that itches can start the loop: fleas and flea allergy, food allergy, atopic dermatitis, ear or skin infection, anal sac disease, contact irritants, boredom, a dirty or matted coat, or moisture trapped after a swim or a bath.",
        "The same article names Golden Retrievers among breeds predisposed because of a thicker coat, and it says warm, humid weather and dogs who stay wet are at higher risk. A Golden who swims on Saturday and is still damp under the collar on Sunday is the setup. The ear article matters because an itchy ear is a common reason a dog claws a hot spot on the cheek.",
      ],
      links: [
        { href: "/library/allergies-and-itchy-skin", label: "Allergies and itchy skin" },
        { href: "/library/ear-infections", label: "Ear infections in Golden Retrievers" },
      ],
    },
    {
      heading: "See the clinic before the patch doubles",
      paragraphs: [
        "The AKC says many skin diseases look similar, so the first step is a veterinarian, and that waiting makes the lesion worse. The exam looks for the cause. A skin scrape may be part of that. Treatment, as that article describes it, often includes clipping the hair around the spot, cleaning with an antiseptic such as chlorhexidine, a medicated bath, and medications for infection, inflammation, or the allergy underneath. Those are prescriptions. They are not a reason to pour a human antiseptic on a raw patch and hope.",
        "Stop the dog from chewing the spot while you get there. A cone or a shirt the clinic approves can interrupt the cycle. Do not shave the whole dog. The shaving article explains why a double coat is not a haircut. A local clip around a lesion is a treatment. A body shave is not.",
      ],
      links: [
        { href: "/library/shaving-a-golden", label: "Why shaving a Golden is not routine care" },
      ],
    },
    {
      heading: "Dry the coat, and treat the itch that started it",
      paragraphs: [
        "Prevention is the cause plus the coat. Brush so mats do not trap wet. Rinse freshwater after swims and dry the dog, including the ears you can see. Baths follow the bathing article: often enough to be clean, not so often that you are stripping oils without a medical reason. Flea control is the flea article and your veterinarian’s product, used all year if that is what they prescribed. An allergy that is “managed” by a hot spot every August is not managed.",
        "If the same place returns, go back. Chronic allergy, an ear that never quite clears, or a dog who licks from boredom when left alone are different fixes. The alone-time and allergy articles are the forks. Pain and itch feel the same to a dog who cannot explain them. Your job is the appointment, not a diagnosis from the color of the ooze.",
      ],
      links: [
        { href: "/library/how-often-to-bathe", label: "How often to bathe a Golden Retriever" },
        { href: "/library/how-often-to-brush", label: "How often to brush a Golden Retriever" },
        { href: "/library/flea-and-tick-prevention", label: "Flea and tick prevention" },
        { href: "/library/swimming-safety", label: "Swimming safety for Golden Retrievers" },
      ],
    },
  ],
};
