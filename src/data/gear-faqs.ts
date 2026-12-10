/**
 * FAQ copy for /gear/amazon-picks and /gear/christmas-gifts. The same text is
 * shown on the page and sent as FAQPage JSON-LD. No prices, no ratings, and no
 * claim that we tested the products.
 */

export type GearFaq = { question: string; answer: string };

export const amazonPicksFaqs: readonly GearFaq[] = [
  {
    question: "What size should I buy for a Golden Retriever?",
    answer:
      "Most adult Goldens are large dogs, so each card gives the size we checked for a full-size Golden, such as a 42-inch crate or an XL bed. Measure your own dog before you order: the chest for a harness or life jacket, and nose to tail while stretched out for a bed. Follow the maker's size chart, and size up if your dog is between sizes.",
  },
  {
    question: "Which chews are safe for a Golden, and which should I skip?",
    answer:
      "Choose flexible rubber or digestible chews that pass the fingernail test: if you cannot dent it with a fingernail, it is too hard and can crack a tooth. Skip antlers, hooves, rawhide, hard nylon bones, and hard cheese chews. Supervise every chew, take it away when it is small enough to swallow, and count it in the day's food. This is general information, not veterinary advice. Ask your vet about your dog.",
  },
  {
    question: "How are these picks chosen?",
    answer:
      "Each product is an Amazon listing we checked on December 8, 2026. We curate by Golden Retriever breed fit, size and safety, and owner demand, and we leave out products vets warn against for Goldens. These are products, not our own lab testing, and we have not tested every item ourselves.",
  },
  {
    question: "Do you show prices or ratings?",
    answer:
      "We do not show prices, because they change. A rating on a card is the figure Amazon showed on the day we checked, printed with that date, not a live score.",
  },
  {
    question: "Do you earn a commission from these links?",
    answer:
      "Yes. As an Amazon Associate I earn from qualifying purchases. Golden Chronicle may earn a commission if you buy through these links, at no extra cost to you. A commission does not decide what makes the list. The affiliate disclosure explains how links are handled.",
  },
];

export const christmasGiftsFaqs: readonly GearFaq[] = [
  {
    question: "What are the best Christmas gifts for a Golden Retriever?",
    answer:
      "The gifts a Golden uses most are a comfortable bed or crate, food puzzles and lick mats that make them work for a treat, floating fetch toys, and grooming tools for the double coat. This page groups checked gifts into six stockings so you can start with the big gift and add stocking stuffers.",
  },
  {
    question: "What size should I buy for a full-size Golden?",
    answer:
      "Every card lists the size to buy for a full-size Golden. Measure your dog stretched out before you order a bed, and measure the chest for a life jacket or harness. If your Golden is between sizes, the larger size is usually the more comfortable bed.",
  },
  {
    question: "Which chews should I leave out of the stocking?",
    answer:
      "Leave out antlers, rawhide, hooves, yak and other hard cheese chews, and hard nylon bones. Some popular chews crack teeth or cause a blockage. If you cannot dent a chew with a fingernail, it can crack a tooth. This is general information, not veterinary advice. Ask your vet about your dog.",
  },
  {
    question: "Which holiday foods are dangerous for a Golden?",
    answer:
      "Chocolate, coffee and caffeine, the sweetener xylitol, and fatty scraps or cooked bones from the holiday table are the common problems. The safest plan is that the dog eats the food the dog always eats. If your dog has eaten something, call your vet, an emergency clinic, or a poison line.",
  },
  {
    question: "How are these gifts chosen, and do you earn a commission?",
    answer:
      "Each gift is a product we checked on Amazon on December 8, 2026, curated by Golden Retriever breed fit, size and safety, and owner demand. These are products, not our own lab testing. Prices are not shown. As an Amazon Associate I earn from qualifying purchases, and Golden Chronicle may earn a commission if you buy through these links at no extra cost to you.",
  },
];
