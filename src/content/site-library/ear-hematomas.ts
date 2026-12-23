import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const earHematomas: LibraryArticle = {
  slug: "ear-hematomas",
  title: "Ear hematomas",
  description:
    "Why a soft, swollen ear flap is blood under the skin, and why Merck says the itch that caused the headshake still has to be treated.",
  stage: "all",
  topic: "Health",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["ear-infections", "chronic-ear-disease", "allergies-and-itchy-skin", "senior-golden-care"],
  sources: [s.merckOuterEar],
  faqs: [
    {
      question: "What is an aural hematoma?",
      answer:
        "Merck describes it as a fluid-filled swelling on the inner surface of the ear flap. A small blood vessel breaks, usually when the dog shakes or scratches, and blood collects between the skin and the cartilage. The flap can feel like a water balloon.",
    },
    {
      question: "Can I drain it at home?",
      answer:
        "No. Merck says treatment, usually surgery, is meant to remove the fluid, close the space, and keep it from refilling. Stitches are often left in for about three weeks. That is a clinic plan, not a needle in the kitchen. Draining without closing the space is how it comes back.",
    },
    {
      question: "What if we do nothing?",
      answer:
        "Merck says some ears heal without treatment and often leave a thickened, wrinkled ear, sometimes called a cauliflower ear. For a dog who is a poor anesthesia candidate, a veterinarian may accept that. It is not a choice you make because the swelling looks dramatic but the dog is still eating.",
    },
    {
      question: "Why did it happen?",
      answer:
        "Head shaking and scratching. Merck says treating the cause, such as an ear infection, is essential. The ear-infection article is the Golden version of that itch. A hematoma without an ear exam is an unfinished visit.",
    },
  ],
  sections: [
    {
      heading: "A balloon on the flap",
      paragraphs: [
        "Goldens shake their heads when an ear itches. Merck’s owner page on the outer ear says that shaking or scratching can break a vessel in the flap. Blood and fluid fill the space. The swelling can be soft, the dog may resent a touch, and the canal can be partly blocked. You will notice the flap looks fat on one side. That is the moment to call, not the moment to squeeze.",
        "The ear-infection article is why this breed’s hanging, coated ears show up in this story so often. Water, allergy, and a missed infection are common reasons for the shake. The hematoma is the injury. The itch is the disease under it.",
      ],
      links: [
        { href: "/library/golden-retriever-shaking-head", label: "Golden Retriever shaking head" },
        { href: "/library/ear-infections", label: "Ear infections in Golden Retrievers" },
        { href: "/library/chronic-ear-disease", label: "When ear infections keep coming back" },
      ],
    },
    {
      heading: "What the clinic is doing",
      paragraphs: [
        "Merck says the usual treatment removes the fluid, closes the pocket, and stops it refilling while scar tissue forms. A bandage is sometimes used. Stitches often stay about three weeks. Ask what the dog may not do in those weeks: swimming, head-shaking games, and a hard fetch are reasonable questions. Ask who removes the stitches.",
        "Ask what they found in the canal. If the answer is “we have not looked yet,” that visit is not finished. Allergy, a foreign body, and a foxtail can all start the shake. The foxtail article is the grass-seed version, which is urgent in its own right.",
      ],
      links: [
        { href: "/library/allergies-and-itchy-skin", label: "Allergies and itchy skin" },
        { href: "/library/foxtails", label: "Foxtails and grass awns" },
      ],
    },
    {
      heading: "After the flap is flat again",
      paragraphs: [
        "A wrinkled ear can be the scar Merck describes. It is cosmetic unless it narrows the canal and traps the next infection. Keep the rechecks. Do not go back to swimming the week the stitches come out unless the clinic says the canal is quiet. The bathing and swimming articles are the rinse-and-dry habit that belongs on either side of this injury.",
        "If the other ear starts to puff, or the same ear refills, call. Repeating the surgery without treating the itch is the loop you are trying not to buy.",
      ],
      links: [
        { href: "/library/swimming-safety", label: "Swimming safety for Golden Retrievers" },
        { href: "/library/how-often-to-bathe", label: "How often to bathe a Golden Retriever" },
      ],
    },
  ],
};
