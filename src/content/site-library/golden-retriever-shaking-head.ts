import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const goldenRetrieverShakingHead: LibraryArticle = {
  slug: "golden-retriever-shaking-head",
  heroImage: {
    src: "/images/articles/golden-retriever-shaking-head-ears-flying.webp",
    alt: "A Golden Retriever shaking its head with its long ears flying outward, sitting on a cream blanket indoors",
    caption: "A Golden mid head-shake, ears flying.",
  },
  title: "Golden Retriever shaking head",
  description:
    "Why a Golden Retriever shakes its head, from water in the ears after swimming to ear infections, allergies, and foreign objects, how head tremors differ, and when head shaking needs a vet.",
  metaTitle: "Golden Retriever Shaking Head: Causes and When to See a Vet",
  metaDescription:
    "Why is my Golden Retriever shaking its head? Common causes such as ear infections, allergies, water, and foreign objects, plus when to call the vet.",
  stage: "all",
  topic: "Health",
  published: "2026-12-23",
  updated: "2026-12-23",
  related: [
    "ear-infections",
    "ear-hematomas",
    "allergies-and-itchy-skin",
    "best-ear-cleaner-for-golden-retrievers",
  ],
  sources: [s.petmdHeadShaking, s.merckOtitis, s.merckOuterEar],
  faqs: [
    {
      question: "Why does my Golden Retriever keep shaking its head?",
      answer:
        "PetMD says dogs usually shake their heads because something is irritating their ears, and that frequent or ongoing head shaking can signal infection, allergies, injury, or even neurologic disease that needs veterinary care. Ear infections and allergies are the most common causes it names.",
    },
    {
      question: "Is it normal for a Golden Retriever to shake its head?",
      answer:
        "An occasional shake can be normal. PetMD says occasional head shaking can be normal, but repeated or persistent shaking is not. A shake after swimming or a bath, when water got in the ears, is common, but shaking that continues should be checked.",
    },
    {
      question: "When should I take my Golden to the vet for head shaking?",
      answer:
        "PetMD says that if a dog is shaking its head repeatedly and the behavior does not stop over the course of a day or so, it is time to make an appointment. Go sooner if you see redness, swelling, discharge, a bad smell, a swollen ear flap, pain, or signs such as trouble walking.",
    },
    {
      question: "What is the difference between head shaking and head tremors?",
      answer:
        "PetMD says the main difference is that shaking is a voluntary action whereas tremors are not, and that tremors from neurologic disease are often accompanied by other signs such as trouble walking, falling over, or seizures. Filming the episode can help your vet tell them apart.",
    },
  ],
  sections: [
    {
      heading: "Why dogs shake their heads",
      paragraphs: [
        "PetMD says head shaking lets a dog get something out of its ears that should not be there, and that dogs instinctively shake their heads when they feel itchiness or irritation in their ears. A shake can solve the problem if the dog has some water, a piece of grass, or an insect in the ear, but continued head shaking means the irritation is ongoing and needs to be addressed by a vet.",
        "Goldens have floppy, coated ears. Our ear-infection article explains why that ear shape shows up so often in ear trouble.",
      ],
      links: [
        { href: "/library/ear-infections", label: "Ear infections in Golden Retrievers" },
      ],
    },
    {
      heading: "Common causes of head shaking",
      paragraphs: [
        "PetMD lists several reasons dogs shake their heads, including ear infections, allergies, foreign objects, and, less commonly, more serious conditions. Each cause has a different treatment, and it says only a physical examination and testing can determine the right one.",
      ],
      bullets: [
        "Ear infections: PetMD calls an ear infection the most frequently diagnosed health problem that causes excessive head shaking. Redness, swelling, or discharge under the ear flap makes an infection likely, though an infection can sit deep in the ear without obvious signs.",
        "Allergies: food or environmental triggers such as pollen, mold, or dust. Allergy signs can include itchy skin, scratching at the ears, head shaking, and chewing of the feet.",
        "Water in the ears: common after bathing or swimming. PetMD says water in the ears is easily prevented by placing cotton balls in the dog’s ears before bathing or swimming, and by not spraying or dumping water directly on the dog’s head during a bath. It says your vet can recommend a safe drying product after swimming.",
        "Foreign objects: dirt, plant debris, seeds, burrs, and insects lodged in the ear canal.",
      ],
      links: [
        { href: "/library/allergies-and-itchy-skin", label: "Allergies and itchy skin" },
        { href: "/library/best-ear-cleaner-for-golden-retrievers", label: "Best ear cleaner for Golden Retrievers" },
      ],
    },
    {
      heading: "Why persistent head shaking matters",
      paragraphs: [
        "PetMD says continued or vigorous head shaking can lead to ruptured blood vessels within a dog’s ear flap, and that untreated irritation can lead to discomfort, pain, and even hearing loss. Our ear-hematoma article explains that swelling: a small blood vessel breaks, usually when the dog shakes or scratches, and blood collects in the ear flap.",
        "If your Golden’s ear flap looks swollen or feels like a soft pillow, call your vet.",
      ],
      links: [
        { href: "/library/ear-hematomas", label: "Ear hematomas" },
      ],
    },
    {
      heading: "Head shaking or head tremors?",
      paragraphs: [
        "Search suggestions include “golden retriever head tremors,” and the difference matters. PetMD says shaking is voluntary while tremors are not, and that neurologic tremors are often accompanied by other signs such as trouble walking, falling over, or seizures. It notes that video can help tell the difference, and that a veterinary neurologist may be needed.",
      ],
    },
    {
      heading: "What the vet will do",
      paragraphs: [
        "PetMD says a veterinarian will typically look into the ear with an otoscope for water, dirt, debris, or foreign objects, and may take a swab to check for bacteria or yeast if an infection is suspected. If ear infections keep coming back, it says the vet will look for an underlying cause such as allergies, anatomical abnormalities, or hypothyroidism.",
        "Do not put drops or cleaners into an ear that may be painful or injured without asking your vet first. This page is general information, not veterinary advice.",
      ],
    },
  ],
};
