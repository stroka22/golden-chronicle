import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const ectopicUreter: LibraryArticle = {
  slug: "ectopic-ureter",
  title: "Ectopic ureter",
  description:
    "What ACVS says a misplaced ureter is, why a leaking puppy is not only a house-training failure, and which breeds the page names.",
  metaTitle: "Canine Ectopic Ureter: Signs in Puppies · Golden Chronicle",
  metaDescription:
    "A canine ectopic ureter is a misplaced tube from the kidney. Why a leaking puppy is not only a house-training problem, and how vets find it.",
  stage: "puppy",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-25",
  related: ["senior-incontinence", "urinary-tract-infections", "house-training-an-adult", "puppy-weeks-8-to-10"],
  sources: [s.acvsEctopic],
  faqs: [
    {
      question: "Is this only a female problem?",
      answer:
        "ACVS says female dogs are about 20 times more likely to be diagnosed. That is not “only females.” A male who dribbles still needs an exam.",
    },
    {
      question: "Are Goldens on the list?",
      answer:
        "Yes. ACVS says certain breeds are more commonly affected, including Golden Retrievers and Labrador Retrievers, and names Skye Terriers among others. “Including” means the list is not closed. A breed name is not a diagnosis.",
    },
    {
      question: "Can I fix it with more potty trips?",
      answer:
        "No. A dog who leaks while sleeping, dribbles, or cannot stay clean despite a fair schedule needs the workup ACVS describes. More newspaper does not move a ureter.",
    },
  ],
  sections: [
    {
      heading: "Born with the tube in the wrong place",
      paragraphs: [
        "The American College of Veterinary Surgeons describes an ectopic ureter as a ureter, the tube from kidney to bladder, that does not enter the bladder in the normal place. Dogs and cats are born with it. One ureter or both can be affected. The tube may tunnel inside the bladder wall before it opens in the wrong spot, or it may attach in the wrong place without that tunnel. Other congenital problems of the kidneys and urinary tract can be present too.",
        "Signs can show up in a young puppy or kitten, or sometimes in a young adult. ACVS lists continuous or intermittent leaking, urinary accidents, difficulty potty training, leakage when lying down or sleeping, dribbling, and recurrent urinary infections.",
        "A puppy who leaks while resting or sleeping is not the same as a puppy who has not learned the door yet. Note when the wet spots happen, including overnight, and bring that to the veterinarian instead of only repeating house-training drills.",
      ],
      links: [{ href: "/library/urinary-tract-infections", label: "Urinary infections" }],
    },
    {
      heading: "How it is found",
      paragraphs: [
        "ACVS says a veterinarian may suspect the problem from age, breed, and history, and that a full workup should rule out other causes. That usually means a complete blood count, a chemistry panel, a urinalysis, and a culture. Plain radiographs can screen for stones. Ultrasound can screen for stones or bladder problems, and sometimes the ectopic ureter itself is seen.",
        "A definitive map often needs advanced imaging: intravenous dye with radiographs, a CT scan, or an endoscopic look into the vagina, urethra, and bladder. This page will not describe a surgery. ACVS notes that some types can be treated during that endoscopic exam. The surgeon, not a library page, chooses.",
      ],
    },
    {
      heading: "Do not file it as naughtiness",
      paragraphs: [
        "A puppy who leaks in sleep is a different problem from a puppy who squats by the door because nobody took them out. The house-training article is the schedule. The senior-incontinence article is the older dog, whose leaking has a different list of causes. Age does not let you skip the call.",
        "Female dogs, ACVS says, are about 20 times more likely to be diagnosed, and Goldens are among the breeds more often affected. Bring that sentence to the clinic. Do not treat it as a verdict before imaging.",
      ],
      links: [
        { href: "/library/house-training-an-adult", label: "House training" },
        { href: "/library/senior-incontinence", label: "Leaking in older dogs" },
      ],
    },
  ],
};
