/**
 * Official insurer quote pages for the pet insurance guide.
 *
 * TODO: Swap these for approved affiliate tracking links after approval.
 * Do not append campaign codes, quote parameters, or premiums.
 * Spot is link-only: never display a Spot rate beside this URL.
 */

export type QuoteLink = {
  id: string;
  name: string;
  url: string;
};

export const quoteLinks: readonly QuoteLink[] = [
  {
    id: "embrace",
    name: "Embrace",
    url: "https://quote.embracepetinsurance.com/pet-information",
  },
  {
    id: "fetch",
    name: "Fetch",
    url: "https://www.fetchpet.com/quote",
  },
  {
    id: "healthy-paws",
    name: "Healthy Paws",
    url: "https://www.healthypawspetinsurance.com/quote/step1",
  },
  {
    id: "lemonade",
    name: "Lemonade",
    url: "https://www.lemonade.com/pet",
  },
  {
    id: "nationwide",
    name: "Nationwide",
    url: "https://qec2.petinsurance.com/quote1",
  },
  {
    id: "pets-best",
    name: "Pets Best",
    url: "https://www.petsbest.com/enroll/step1",
  },
  {
    id: "pumpkin",
    name: "Pumpkin",
    url: "https://www.pumpkin.care/quote",
  },
  {
    id: "spot",
    name: "Spot",
    url: "https://quote.spotpet.com/",
  },
  {
    id: "trupanion",
    name: "Trupanion",
    url: "https://www.trupanion.com/enrollments/get-a-quote",
  },
];

export const quoteCompensationSentence =
  "We may be compensated if you get a quote or buy a plan through this link, at no extra cost to you.";
