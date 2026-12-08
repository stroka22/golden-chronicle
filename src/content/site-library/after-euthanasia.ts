import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const afterEuthanasia: LibraryArticle = {
  slug: "after-euthanasia",
  title: "After the euthanasia appointment",
  description:
    "What the hours and days after a Golden’s death actually require, and what the AVMA’s euthanasia page does not turn into a schedule for grief.",
  stage: "senior",
  topic: "Senior years",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["end-of-life-and-memorials", "hospice-care", "children-and-grief", "pet-insurance-basics"],
  sources: [s.avmaEuthanasia],
  faqs: [
    {
      question: "Should I have stayed in the room?",
      answer:
        "The end-of-life article, following the AVMA’s owner page, says many people stay and some cannot, and a decent clinic will not shame either choice. If you are reading this afterward, the choice is already made. It does not get re-litigated into a verdict on whether you loved the dog.",
    },
    {
      question: "What do I do with the body?",
      answer:
        "Whatever you arranged with the clinic: a home burial where that is legal, a communal cremation, or a private cremation with ashes returned. Ask before the appointment if you still can. If you are standing at the desk now, ask them to say the options again, slowly. You are allowed to take an hour.",
    },
    {
      question: "The other dog is searching the house. Is that grief?",
      answer:
        "The end-of-life article is honest that evidence about surviving pets is anecdotal. Some dogs look for the missing dog. A calm chance to sniff the body, if nobody is frightened, is something clinics are used to. It is not a ritual you owe anyone. Keep the remaining dog’s meals and walks steady.",
    },
    {
      question: "When will I feel normal?",
      answer:
        "There is no number of days this page will print. Grief is not a protocol. Eat, sleep if you can, and tell one person the dog’s name. If you cannot function, that is a reason to call a person, and if you are in crisis, a human crisis line. The dog’s page is not a substitute for that help.",
    },
  ],
  sections: [
    {
      heading: "The appointment ends. The paperwork does not.",
      paragraphs: [
        "The end-of-life article is the decision and the procedure: an injection that, as the AVMA explains for owners, first makes the dog unconscious and then stops the heart. This page starts when you are in the car afterward. You may have a collar in your hand, a bill, and a form about cremation you do not remember signing. Read the form before you leave if you can. Who has the body, when you will hear, and whether ashes come back are the facts. Write them down. Memory from that hour is a poor filing cabinet.",
        "If you did not decide ahead of time, you can still ask the clinic to hold the body while you call someone clearer-headed. That is a reasonable request. Cost belongs in the conversation without shame. The insurance article is why some policies pay a piece and many do not. Ask the clinic what was submitted. Do not make a second large decision, like a stone or a piece of jewelry, in the parking lot.",
      ],
      links: [
        { href: "/library/end-of-life-and-memorials", label: "End-of-life planning and memorials" },
        { href: "/library/pet-insurance-basics", label: "Pet insurance basics" },
      ],
    },
    {
      heading: "The house",
      paragraphs: [
        "The bowl, the leash, and the bed are going to be where the dog left them. You do not have to clear them tonight. Some people need the objects gone before they can sleep. Some people need them until the ashes come back. Neither is a stage you can fail. Tell the other people in the house which choice you are making so nobody “helps” by throwing the bed out.",
        "Children need a true sentence, not a metaphor that makes the veterinary clinic sound like sleep. The children-and-grief article is that conversation. They do not have to have been in the room. If they ask whether it hurt, the AVMA’s description is the one to use in plain words: the dog was made unconscious first. You do not owe them a medical lecture. You owe them the truth you can say without falling apart, and it is all right if you fall apart anyway.",
      ],
      links: [
        { href: "/library/children-and-grief", label: "Children and the death of a dog" },
        { href: "/library/goldens-and-children", label: "Golden Retrievers and children" },
      ],
    },
    {
      heading: "The days that are just days",
      paragraphs: [
        "Cancel or keep the walks you can keep. Call the clinic if a remaining pet stops eating. Call a friend before you call a breeder about “filling the hole.” A new puppy is not a treatment for this week. The hospice article is the care that came before, if you had it. If the death was sudden, the hemangiosarcoma article is one reason Golden families meet this page without a long goodbye. Sudden is not a failure to have planned.",
        "A Chronicle, photos, and a name said out loud are enough memorial if that is what you want. The end-of-life article already refuses to turn grief into a performance. Nothing on this page adds a deadline.",
      ],
      links: [
        { href: "/library/hospice-care", label: "Hospice care at home" },
        { href: "/library/hemangiosarcoma", label: "Hemangiosarcoma in Golden Retrievers" },
      ],
    },
  ],
};
