import { librarySources as s } from "@/content/site-library/sources";
import type { LibraryArticle } from "@/content/site-library/types";

export const puppyScams: LibraryArticle = {
  slug: "puppy-scams",
  title: "Scam puppy ads",
  description:
    "How a fake Golden listing asks for money before a dog exists, and which real lists to use instead of a payment app.",
  stage: "all",
  topic: "Getting a Golden",
  published: "2026-12-08",
  updated: "2026-12-08",
  related: ["puppy-listing-red-flags", "grca-care", "choosing-a-breeder-or-rescue", "rescue-vs-breeder"],
  sources: [s.grcaCare, s.grcaParents],
  faqs: [
    {
      question: "They sent a video of a puppy. Is it real?",
      answer:
        "A video can be someone else’s dog. Ask for a live video call with the puppy and the adult dogs, at the place the dogs live, and for registered names you can look up before you pay anything. A stolen clip does not survive that. A real breeder or rescue will not be offended.",
    },
    {
      question: "The price is half what everyone else charges, and shipping is included.",
      answer:
        "That combination is a classic shape: urgency, a bargain, and money sent to a stranger for a dog you will never pick up. This page will not name a fair price. It will say not to wire money, send gift cards, or pay a “courier” you have not met.",
    },
    {
      question: "They say they work with a rescue. How do I check?",
      answer:
        "GRCA CARE publishes affiliated Golden rescues. Start there, then open the group’s own site and confirm the dog is listed with them. A social post with a payment handle and no organization behind it is not CARE. The CARE article is how affiliation works.",
    },
    {
      question: "I already paid. What now?",
      answer:
        "Stop sending more money. Tell your bank or the payment service. Do not send a second fee for a crate, a health certificate, or a delivery driver who is “stuck at customs.” Report the ad to the site that hosted it. A real dog is not held hostage for an extra transfer.",
    },
  ],
  sections: [
    {
      heading: "The ad is the product",
      paragraphs: [
        "Scam listings sell the transfer, not a puppy. The photographs are appealing, the price is urgent, and the reason you cannot visit is always temporary: the owner is military, the puppy is already on a truck, a courier handles delivery. None of that is how GRCA tells buyers to find a dog. The club points you at local clubs, parent health records, and CARE rescues.",
        "The red-flag article is the sloppy or secretive listing that might still be a real, bad breeder. This page is the listing where there is no dog at the end of the payment. Both should stop you. They are not the same phone call afterward.",
      ],
      links: [
        { href: "/library/puppy-listing-red-flags", label: "Red flags in a puppy listing" },
        { href: "/library/grca-care", label: "GRCA CARE" },
      ],
    },
    {
      heading: "Money rules that are not complicated",
      paragraphs: [
        "Do not wire funds. Do not pay with gift cards. Do not pay a shipping company that contacts you separately from the seller. Do not pay a deposit to “hold” a puppy whose parents you cannot name. A real rescue adoption fee is paid to the organization, on its site or in person, after an application. A real breeder lets you read a contract and see records first. The visit-questions article is that order.",
        "Extra fees that appear after you have paid, for vaccines, an airline crate, or a hotel for the driver, are the second stage of the same scam. The dog does not get closer when you pay them.",
      ],
      links: [
        { href: "/library/breeder-visit-questions", label: "Questions for a breeder visit" },
        { href: "/library/ofa-lookup", label: "How to look up a dog on OFA" },
      ],
    },
    {
      heading: "Where to look instead",
      paragraphs: [
        "A local GRCA member club’s puppy referral, which the breeder guide on this site explains, or a CARE-affiliated rescue. Golden Chronicle’s directories repeat public lists and link to each group’s own site. They are not a second network, and they are not an endorsement. If a group is not on those lists, that does not prove it is fake. It does mean you have more checking to do, in person.",
        "If you want a dog this week and the only option is a stranger’s app, you do not want that dog. The rescue-versus-breeder article is the slower choice, which is the point.",
      ],
      links: [
        { href: "/library/rescue-vs-breeder", label: "Rescue or a breeder" },
        { href: "/golden-retriever-rescues", label: "Golden Retriever rescues" },
        { href: "/golden-retriever-breeders", label: "Finding a Golden breeder" },
      ],
    },
  ],
};
