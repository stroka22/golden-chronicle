/**
 * Published figures for the Golden Retriever pet insurance guide.
 *
 * Every number on the page comes from this file, taken from the December 6, 2026
 * research memo. Do not average sources, multiply a monthly figure by 12, or
 * scale a Golden figure by an all-dog age ratio. Spot premiums are omitted on
 * purpose. Cells the memo marked as gaps stay "Not yet verified."
 */

export const LAST_REVIEWED = "2026-12-06";

export const disclaimerText =
  "Golden Chronicle is an educational Golden Retriever resource. We are not a licensed insurance producer, broker, or insurer, and this page is not insurance advice, an offer of coverage, or a solicitation to buy any particular policy. The figures below are published research averages or samples from the sources and dates listed. They are not a quote for your dog. Premiums, eligibility, waiting periods, and coverage vary by state, plan, and your dog’s history, and they change. Only an insurer or licensed producer can give you a quote, and only the policy form governs coverage. Pre-existing conditions are typically excluded. If we may earn a commission when you click a partner link and later buy a plan, we will say so next to that link. That relationship does not change the sourced figures in the tables. This information is for general education and is not a substitute for advice from a veterinarian or a licensed insurance professional in your state.";

export type Citation = {
  id: string;
  source: string;
  title: string;
  url: string;
  asOf: string;
};

export type AgeId =
  | "under-1"
  | "months-3"
  | "months-6"
  | "year-1"
  | "year-2"
  | "year-3"
  | "year-4"
  | "year-5"
  | "year-6"
  | "year-7"
  | "year-8"
  | "year-9"
  | "year-10"
  | "year-11"
  | "year-12"
  | "year-13"
  | "year-14-plus";

export type AgeChoice = { id: AgeId; label: string };

export const ageChoices: readonly AgeChoice[] = [
  { id: "under-1", label: "Under 1 year" },
  { id: "months-3", label: "3 months" },
  { id: "months-6", label: "6 months" },
  { id: "year-1", label: "1 year" },
  { id: "year-2", label: "2 years" },
  { id: "year-3", label: "3 years" },
  { id: "year-4", label: "4 years" },
  { id: "year-5", label: "5 years" },
  { id: "year-6", label: "6 years" },
  { id: "year-7", label: "7 years" },
  { id: "year-8", label: "8 years" },
  { id: "year-9", label: "9 years" },
  { id: "year-10", label: "10 years" },
  { id: "year-11", label: "11 years" },
  { id: "year-12", label: "12 years" },
  { id: "year-13", label: "13 years" },
  { id: "year-14-plus", label: "14 years or older" },
];

const seniorBand: readonly AgeId[] = ["year-8", "year-9", "year-10", "year-11", "year-12", "year-13"];
const underOneBand: readonly AgeId[] = ["under-1", "months-3", "months-6"];
const adultAllDog: readonly AgeId[] = ["year-1", "year-2", "year-3", "year-4", "year-5", "year-6", "year-7"];
const seniorAllDog: readonly AgeId[] = [...seniorBand, "year-14-plus"];

export function ageLabel(age: AgeId) {
  return ageChoices.find((choice) => choice.id === age)?.label ?? age;
}

export function rowMatchesAge(ages: readonly AgeId[], age: AgeId | "") {
  return age !== "" && ages.includes(age);
}

/** Highlight switch only. Prefixes 320–349 mark Forbes’ published all-dog Florida average. This does not price a ZIP. */
export function zipHighlight(zip: string): "empty" | "invalid" | "florida" | "other" {
  const trimmed = zip.trim();
  if (!trimmed) return "empty";
  if (!/^\d{5}$/.test(trimmed)) return "invalid";
  const prefix = Number(trimmed.slice(0, 3));
  return prefix >= 320 && prefix <= 349 ? "florida" : "other";
}

const naphiaPdf = {
  id: "naphia-pdf",
  source: "North American Pet Health Insurance Association",
  title: "2026 State of the Industry Report Highlights (PDF)",
  url: "https://naphia.org/wp-content/uploads/2026/06/NAPHIA_SOI2026_Report_HIGHLIGHTS_26-06-24.pdf",
  asOf: "Dated June 21, 2026; covers calendar year 2025",
} satisfies Citation;

const naphiaIndustry = {
  id: "naphia-industry",
  source: "North American Pet Health Insurance Association",
  title: "Industry data",
  url: "https://naphia.org/industry-data/",
  asOf: "Report highlights dated June 21, 2026",
} satisfies Citation;

const moneyGeekCost = {
  id: "moneygeek-cost",
  source: "MoneyGeek",
  title: "How Much Does Pet Insurance Cost on Average? (2026)",
  url: "https://www.moneygeek.com/insurance/pet/pet-insurance-cost/",
  asOf: "Updated October 14, 2026",
} satisfies Citation;

const moneyGeekGolden = {
  id: "moneygeek-golden",
  source: "MoneyGeek",
  title: "Best Golden Retriever Insurance (2026 Guide)",
  url: "https://www.moneygeek.com/insurance/pet/golden-retriever/",
  asOf: "Updated October 29, 2026",
} satisfies Citation;

const forbesCost = {
  id: "forbes-cost",
  source: "Forbes Advisor",
  title: "Average Cost of Pet Insurance (2026)",
  url: "https://www.forbes.com/advisor/pet-insurance/pet-insurance-cost/",
  asOf: "Audited and verified December 1, 2026",
} satisfies Citation;

const forbesMethod = {
  id: "forbes-method",
  source: "Forbes Advisor",
  title: "Pet insurance ratings methodology",
  url: "https://www.forbes.com/advisor/pet-insurance/pet-insurance-ratings-methodology/",
  asOf: "Cited with the cost article audited December 1, 2026",
} satisfies Citation;

const nerdWalletCost = {
  id: "nerdwallet-cost",
  source: "NerdWallet",
  title: "How Much Is Pet Insurance? 2027 Guide",
  url: "https://www.nerdwallet.com/insurance/pet/learn/cost-of-pet-insurance",
  asOf: "Updated November 17, 2026",
} satisfies Citation;

const insurifyCost = {
  id: "insurify-cost",
  source: "Insurify",
  title: "How Much Is Pet Insurance in 2026?",
  url: "https://insurify.com/pet-insurance/average-pet-insurance-cost/",
  asOf: "Updated May 31, 2026",
} satisfies Citation;

const insurifyGolden = {
  id: "insurify-golden",
  source: "Insurify",
  title: "Cost of Owning a Golden Retriever (2026)",
  url: "https://insurify.com/pet-insurance/knowledge/how-much-is-golden-retriever/",
  asOf: "Same quote database as the May 31, 2026 cost article",
} satisfies Citation;

const pawlicyGolden = {
  id: "pawlicy-golden",
  source: "Pawlicy Advisor",
  title: "Golden Retriever Pet Insurance",
  url: "https://www.pawlicy.com/dog-insurance/golden-retriever-pet-insurance/",
  asOf: "Retrieved December 6, 2026; no clear last-updated stamp on the page",
} satisfies Citation;

const healthyCoverage = {
  id: "healthy-coverage",
  source: "Healthy Paws",
  title: "Pet insurance coverage and exclusions",
  url: "https://www.healthypawspetinsurance.com/pet-insurance-coverage-and-exclusions.html",
  asOf: "Retrieved December 6, 2026",
} satisfies Citation;

const healthyFaq = {
  id: "healthy-faq",
  source: "Healthy Paws",
  title: "Frequent questions",
  url: "https://www.healthypawspetinsurance.com/frequent-questions.html",
  asOf: "Retrieved December 6, 2026",
} satisfies Citation;

const lemonadeDeductible = {
  id: "lemonade-deductible",
  source: "Lemonade",
  title: "Pet insurance deductible guide",
  url: "https://www.lemonade.com/pet/insurance-guide/pet-insurance-deductible/",
  asOf: "Updated October 13, 2026",
} satisfies Citation;

const lemonadeAddons = {
  id: "lemonade-addons",
  source: "Lemonade",
  title: "Lemonade pet insurance add-ons",
  url: "https://www.lemonade.com/pet/insurance-guide/lemonade-pet-add-ons/",
  asOf: "Updated October 13, 2026",
} satisfies Citation;

const lemonadeFaq = {
  id: "lemonade-faq",
  source: "Lemonade",
  title: "Lemonade pet insurance FAQ",
  url: "https://www.lemonade.com/pet/insurance-guide/lemonade-pet-insurance-faq/",
  asOf: "Updated October 26, 2026",
} satisfies Citation;

const petsBestFaq = {
  id: "petsbest-faq",
  source: "Pets Best",
  title: "FAQ",
  url: "https://www.petsbest.com/faq",
  asOf: "Retrieved December 6, 2026",
} satisfies Citation;

const petsBestCoverage = {
  id: "petsbest-coverage",
  source: "Pets Best",
  title: "Coverage",
  url: "https://www.petsbest.com/coverage",
  asOf: "Retrieved December 6, 2026",
} satisfies Citation;

const petsBestHereditary = {
  id: "petsbest-hereditary",
  source: "Pets Best",
  title: "Hereditary coverage",
  url: "https://www.petsbest.com/coverage/hereditary-coverage",
  asOf: "Retrieved December 6, 2026",
} satisfies Citation;

const trupanionDeductible = {
  id: "trupanion-deductible",
  source: "Trupanion",
  title: "Deductibles",
  url: "https://www.trupanion.com/pet-insurance-faq/article/deductibles",
  asOf: "Retrieved December 6, 2026",
} satisfies Citation;

const trupanionBegin = {
  id: "trupanion-begin",
  source: "Trupanion",
  title: "When does my coverage begin?",
  url: "https://www.trupanion.com/pet-insurance-faq/article/when-does-my-coverage-begin",
  asOf: "Retrieved December 6, 2026",
} satisfies Citation;

const trupanionAge = {
  id: "trupanion-age",
  source: "Trupanion",
  title: "The oldest age a pet can be enrolled",
  url: "https://www.trupanion.com/pet-insurance-faq/article/the-oldest-age-a-pet-can-be-enrolled",
  asOf: "Retrieved December 6, 2026",
} satisfies Citation;

const trupanionHereditary = {
  id: "trupanion-hereditary",
  source: "Trupanion",
  title: "Hereditary and congenital conditions",
  url: "https://www.trupanion.com/pet-insurance-faq/article/hereditary-and-congenital-conditions",
  asOf: "Retrieved December 6, 2026",
} satisfies Citation;

const trupanionCancer = {
  id: "trupanion-cancer",
  source: "Trupanion",
  title: "Cancer treatment coverage",
  url: "https://www.trupanion.com/pet-insurance-faq/article/cancer-treatment-coverage",
  asOf: "Retrieved December 6, 2026",
} satisfies Citation;

const spotFaq = {
  id: "spot-faq",
  source: "Spot",
  title: "Commonly asked questions",
  url: "https://spotpet.com/commonly-asked-questions",
  asOf: "Retrieved December 6, 2026",
} satisfies Citation;

const fetchComparison = {
  id: "fetch-comparison",
  source: "Fetch",
  title: "Pet insurance comparison",
  url: "https://www.fetchpet.com/the-dig/pet-insurance-comparison",
  asOf: "November 5, 2026",
} satisfies Citation;

const embraceWaiting = {
  id: "embrace-waiting",
  source: "Embrace",
  title: "Waiting periods",
  url: "https://www.embracepetinsurance.com/coverage/waiting-period",
  asOf: "Retrieved December 6, 2026",
} satisfies Citation;

const pumpkinFaq = {
  id: "pumpkin-faq",
  source: "Pumpkin",
  title: "FAQs",
  url: "https://www.pumpkin.care/faqs",
  asOf: "Retrieved December 6, 2026",
} satisfies Citation;

const pumpkinCover = {
  id: "pumpkin-cover",
  source: "Pumpkin",
  title: "What does pet insurance cover?",
  url: "https://www.pumpkin.care/what-does-pet-insurance-cover",
  asOf: "Retrieved December 6, 2026",
} satisfies Citation;

const nationwideHip = {
  id: "nationwide-hip",
  source: "Nationwide",
  title: "Hip dysplasia pet insurance",
  url: "https://www.petinsurance.com/whats-covered/hip-dysplasia-pet-insurance/",
  asOf: "Retrieved December 6, 2026; surgery and medical-management figures are Nationwide 2024 claims data",
} satisfies Citation;

const nationwideClaims = {
  id: "nationwide-claims",
  source: "Nationwide",
  title: "Chronic vs. acute: the most frequent diagnoses and their costs",
  url: "https://news.nationwide.com/chronic-vs-acute-the-most-frequent-diagnoses-and-their-costs/",
  asOf: "Release March 2025",
} satisfies Citation;

const forbesTplo = {
  id: "forbes-tplo",
  source: "Forbes Advisor",
  title: "TPLO surgery for dogs cost",
  url: "https://www.forbes.com/advisor/pet-insurance/pet-care/tplo-surgery-for-dogs-cost/",
  asOf: "Audited and verified January 3, 2024",
} satisfies Citation;

const careCreditLymphoma = {
  id: "carecredit-lymphoma",
  source: "CareCredit",
  title: "Cat and dog chemotherapy cost and financing",
  url: "https://www.carecredit.com/well-u/pet-care/cat-and-dog-chemotherapy-cost-and-financing/",
  asOf: "Article November 21, 2025, citing the 2025 Synchrony Average Procedural Cost Study",
} satisfies Citation;

const cornellCancer = {
  id: "cornell-cancer",
  source: "Cornell University College of Veterinary Medicine",
  title: "Cancer management frequently asked questions",
  url: "https://www.vet.cornell.edu/departments-centers-and-institutes/sprecher-institute-comparative-cancer-research/cancer-care-cornell-university-hospital-animals/cancer-management-frequently-asked-questions",
  asOf: "Retrieved December 6, 2026; no article date stamped on the FAQ",
} satisfies Citation;

const fetchVetVisit = {
  id: "fetch-vet-visit",
  source: "Fetch",
  title: "Vet visit cost",
  url: "https://www.fetchpet.com/the-dig/vet-visit-cost",
  asOf: "December 22, 2021",
} satisfies Citation;

const ofaStats = {
  id: "ofa-stats",
  source: "Orthopedic Foundation for Animals",
  title: "Disease statistics",
  url: "https://ofa.org/diseases/disease-statistics/",
  asOf: "Retrieved December 6, 2026 (America/New_York); the live table has no printed as-of date",
} satisfies Citation;

const morrisGrls = {
  id: "morris-grls",
  source: "Morris Animal Foundation",
  title: "2025 Golden Retriever Lifetime Study outcomes and impact",
  url: "https://www.morrisanimalfoundation.org/article/2025-golden-retriever-lifetime-study-outcomes-impact",
  asOf: "Updated January 28, 2026",
} satisfies Citation;

const vcaHotSpots = {
  id: "vca-hot-spots",
  source: "VCA Animal Hospitals",
  title: "Hot spots in dogs",
  url: "https://vcahospitals.com/know-your-pet/hot-spots-in-dogs",
  asOf: "Reviewed December 6, 2026; the page describes treatment and does not publish a price",
} satisfies Citation;

export type MoneyBit = { label: string; value: string };

export type PublishedRow = {
  id: string;
  label: string;
  figures: readonly MoneyBit[];
  method: string;
  ages: readonly AgeId[];
  citations: readonly Citation[];
};

export const naphiaBenchmark = {
  citations: [naphiaPdf, naphiaIndustry],
  monthlyNote:
    "NAPHIA publishes $836 per year for U.S. accident-and-illness dog coverage in 2025. Dividing that published annual figure by 12 produces $69.67 per month. It is the same all-dog average, not a separate monthly study, and not a Golden Retriever premium.",
  products: [
    { product: "Accident and illness", y2024: "$749", y2025: "$836", yoy: "+11.5%" },
    { product: "Accident only", y2024: "$193", y2025: "$190", yoy: "−1.6%" },
    { product: "Insurance with embedded wellness", y2024: "$1,321", y2025: "$1,414", yoy: "+7.0%" },
  ],
  context:
    "From the same report, North America at year-end 2025: $6.15 billion in-force gross written premium, 7.6 million insured pets, and U.S. dog penetration of 5.99%. The public highlights do not break premiums out by age, breed, or large-breed group.",
};

const moneyGeekMethod =
  "Modeled accident-and-illness premium. MoneyGeek’s standard policy for this table: $5,000 annual limit, $500 deductible, 80% reimbursement, from more than 67,000 pet profiles across 18 providers. Monthly and annual amounts are both as published. This page does not multiply one by 12 to get the other.";

export const goldenAgeRows: readonly PublishedRow[] = [
  {
    id: "moneygeek-under-1",
    label: "MoneyGeek model, Golden Retriever under 1 year",
    figures: [
      { label: "Monthly", value: "$41" },
      { label: "Annual", value: "$487" },
    ],
    method: moneyGeekMethod,
    ages: underOneBand,
    citations: [moneyGeekCost],
  },
  {
    id: "moneygeek-age-3",
    label: "MoneyGeek model, Golden Retriever at 3 years (“younger dogs”)",
    figures: [
      { label: "Monthly", value: "$41" },
      { label: "Annual", value: "$496" },
    ],
    method: moneyGeekMethod,
    ages: ["year-3"],
    citations: [moneyGeekCost],
  },
  {
    id: "moneygeek-age-6",
    label: "MoneyGeek model, middle-aged Golden Retriever (about 6 years)",
    figures: [
      { label: "Monthly", value: "$61" },
      { label: "Annual", value: "$731" },
    ],
    method: `${moneyGeekMethod} The cost page describes middle-aged dogs as around age 6. The breed page uses a 6-year-old profile for this $61 figure.`,
    ages: ["year-6"],
    citations: [moneyGeekCost, moneyGeekGolden],
  },
  {
    id: "moneygeek-senior",
    label: "MoneyGeek model, senior Golden Retriever (ages 8–13)",
    figures: [
      { label: "Monthly", value: "$136" },
      { label: "Annual", value: "$1,636" },
    ],
    method: `${moneyGeekMethod} The published band is 8 to 13 years. Marking it for an age inside that band does not create a separate price for that birthday.`,
    ages: seniorBand,
    citations: [moneyGeekCost],
  },
  {
    id: "forbes-golden-age-3",
    label: "Forbes Advisor, Golden Retriever at age 3",
    figures: [
      { label: "$5,000 annual limit", value: "$56 per month" },
      { label: "Unlimited annual limit", value: "$78 per month" },
    ],
    method:
      "Average monthly cost. Plans with a $250 deductible and 80% reimbursement for dogs age 3. Forbes compared $5,000 and unlimited annual coverage, with stated substitutions when a policy did not offer those exact settings. This is not MoneyGeek’s $500-deductible model, and the two are not averaged here.",
    ages: ["year-3"],
    citations: [forbesCost, forbesMethod],
  },
  {
    id: "nerdwallet-nationwide-age-2",
    label: "NerdWallet sample, 2-year-old Golden Retriever, Nationwide",
    figures: [{ label: "Monthly sample", value: "$53" }],
    method:
      "Sample quote from the insurer’s website for accident-and-illness coverage. The breed table used 2-year-old dogs and the same ZIP code. The attempted plan was a $250 deductible, $5,000 annual coverage, and 80% reimbursement. A sample, not a national average.",
    ages: ["year-2"],
    citations: [nerdWalletCost],
  },
  {
    id: "nerdwallet-petsbest-age-2",
    label: "NerdWallet sample, 2-year-old Golden Retriever, Pets Best",
    figures: [{ label: "Monthly sample", value: "$66" }],
    method:
      "Sample quote from the insurer’s website, same page and same ZIP as the Nationwide sample above. Attempted plan: $250 deductible, $5,000 annual coverage, 80% reimbursement. A sample, not a national average.",
    ages: ["year-2"],
    citations: [nerdWalletCost],
  },
  {
    id: "moneygeek-age-6-providers",
    label: "MoneyGeek breed page, 6-year-old Golden Retriever profile",
    figures: [
      { label: "Pumpkin", value: "$40 per month" },
      { label: "ASPCA", value: "$40 per month" },
      { label: "Pets Best", value: "$43 per month" },
    ],
    method:
      "Modeled samples on MoneyGeek’s Golden Retriever page for a 6-year-old profile and the same standard policy: $5,000 annual limit, $500 deductible, 80% reimbursement. These are not quotes from those insurers.",
    ages: ["year-6"],
    citations: [moneyGeekGolden],
  },
];

export const goldenPooledRows: readonly PublishedRow[] = [
  {
    id: "moneygeek-range",
    label: "MoneyGeek breed page, location and age range",
    figures: [{ label: "Monthly range", value: "$39 to $186" }],
    method:
      "The breed page states this range based on location and age at enrollment, for the $5,000 / $500 / 80% policy. It is not a price for one age and not a single national average. It is not marked when you pick an age.",
    ages: [],
    citations: [moneyGeekGolden],
  },
  {
    id: "insurify-golden-pooled",
    label: "Insurify medians, Golden Retriever, all ages pooled",
    figures: [
      { label: "$5,000 annual coverage", value: "$59 per month" },
      { label: "Unlimited annual coverage", value: "$115 per month" },
    ],
    method:
      "One-year rolling medians from more than 250,000 quotes. The Golden table does not state a single deductible or reimbursement. Coverage in the broader averages includes several limits, deductibles, and reimbursement levels. All ages are pooled, so this is not a price for the age you select.",
    ages: [],
    citations: [insurifyCost, insurifyGolden],
  },
];

export const pawlicySamples = {
  citations: [pawlicyGolden],
  note: "Official Pawlicy sample ranges for a Golden Retriever on 80% reimbursement, unlimited coverage, and a $500 deductible. These are ranges for three places, not a national average, and they are not matched to a ZIP code typed on this page.",
  rows: [
    { location: "New York City, NY", sixMonths: "$49–$111", fiveYears: "$66–$135" },
    { location: "Thomasville, AL", sixMonths: "$27–$59", fiveYears: "$36–$72" },
    { location: "Beverly Hills, CA", sixMonths: "$46–$67", fiveYears: "$62–$82" },
  ],
};

export const forbesAllDogByAge = {
  citations: [forbesCost, forbesMethod],
  note: "All dogs, not Golden Retrievers. Same Forbes settings: $250 deductible and 80% reimbursement. Monthly averages. The 3-month figure sits above the 3-year figure in this dataset. That is what Forbes published.",
  rows: [
    { label: "3 months", limit5k: "$43", unlimited: "$64", ages: ["months-3"] as const },
    { label: "3 years", limit5k: "$41", unlimited: "$64", ages: ["year-3"] as const },
    { label: "5 years", limit5k: "$52", unlimited: "$82", ages: ["year-5"] as const },
    { label: "7 years", limit5k: "$74", unlimited: "$114", ages: ["year-7"] as const },
  ],
};

export const forbesAge3Neighbors = {
  citations: [forbesCost],
  note: "Same Forbes age-3 comparison at a $5,000 limit, $250 deductible, and 80% reimbursement. These rows are not Golden Retriever prices. The Golden Retriever figure in that comparison is $56 per month, in the Golden section above.",
  rows: [
    { label: "Large mixed breed", figure: "$50 per month" },
    { label: "Labrador retriever", figure: "$56 per month" },
    { label: "All-dog average", figure: "$56 per month" },
  ],
  ages: ["year-3"] as const,
};

export const forbesFlorida = {
  citations: [forbesCost],
  limit5k: "$45 per month",
  unlimited: "$81 per month",
  note: "Florida, all dogs, from Forbes’ state table, at the same plan settings as the age table ($250 deductible, 80% reimbursement). Not a Golden Retriever price and not a price for one ZIP code. A 5-digit code from 32000 through 34999 only marks this row.",
};

export const nerdWalletAgeDirection = {
  citations: [nerdWalletCost],
  note: "Not Golden-specific. NerdWallet’s age 2 versus age 8 table is a dog, not identified as a Golden Retriever. It is a direction-of-age illustration only. Do not read these dollars as Golden Retriever prices. Spot is not in this table.",
  rows: [
    { company: "AKC", age2: "$36", age8: "$99" },
    { company: "Embrace", age2: "$41", age8: "$72" },
    { company: "Lemonade", age2: "$31", age8: "$62" },
    { company: "MetLife", age2: "$53", age8: "$117" },
  ],
};

export const insurifyAllDogAges = {
  citations: [insurifyCost],
  note: "All-dog rolling medians from the same Insurify page, not Golden Retriever medians. Young is under 12 months, adult is 12 months to 7 years, and senior is over 7 years.",
  rows: [
    { label: "Puppy (under 12 months)", figure: "$40 per month", ages: underOneBand },
    { label: "Adult (12 months to 7 years)", figure: "$46 per month", ages: adultAllDog },
    { label: "Senior (over 7 years)", figure: "$116 per month", ages: seniorAllDog },
  ],
};

export const enrollmentNotes: readonly { ages: readonly AgeId[]; text: string }[] = [
  {
    ages: underOneBand,
    text: "On the official pages reviewed, Pets Best states a minimum of 7 weeks, and Spot and Pumpkin state 8 weeks and older. A dog under 1 year may be younger than those minimums. This page does not decide whether any carrier will accept a dog.",
  },
  {
    ages: seniorBand,
    text: "MoneyGeek’s senior band is 8–13 years, which is why that modeled row is marked for these ages. Trupanion’s page says new enrollment is before the 14th birthday. This page does not decide eligibility.",
  },
  {
    ages: ["year-14-plus"],
    text: "Trupanion’s page says new enrollment is before the 14th birthday, and that coverage can continue for life after a pet is enrolled. Pets Best, Spot, and Pumpkin state no upper age limit. Maximum ages for the other carriers in the grid were not verified. This is not a statement that a carrier will accept a particular dog.",
  },
];

export type PlanCell = {
  label: string;
  text: string;
  emphasis?: "florida";
};

export type CarrierPlan = {
  id: string;
  name: string;
  note?: string;
  citations: readonly Citation[];
  cells: readonly PlanCell[];
};

const notVerifiedFlorida =
  "Not yet verified. A Florida-specific waiting period was not confirmed on the official pages reviewed on December 6, 2026.";

export const carrierPlans: readonly CarrierPlan[] = [
  {
    id: "embrace",
    name: "Embrace",
    note: "Only the waiting-period page was confirmed in the December 6, 2026 review. Other cells stay unverified.",
    citations: [embraceWaiting],
    cells: [
      { label: "Deductible", text: "Not yet verified on the waiting-period page reviewed." },
      { label: "Reimbursement", text: "Not yet verified on that page." },
      { label: "Annual limits", text: "Not yet verified on that page." },
      {
        label: "Hereditary, congenital, and cancer",
        text: "Not yet verified on the waiting-period page reviewed.",
      },
      {
        label: "Waiting periods",
        text: "14-day illness wait. Accident coverage starts on the effective date. The orthopedic waiting period varies by state, and Embrace publishes a state list. Signs during a wait can be pre-existing.",
      },
      {
        label: "Florida waiting periods",
        emphasis: "florida",
        text: "Not yet verified. The orthopedic wait is state-specific, and the Florida entry was not confirmed in the December 6, 2026 review.",
      },
      { label: "Enrollment age", text: "Not yet verified on the waiting-period page reviewed." },
      { label: "Exam fees", text: "Not yet verified on that page." },
      { label: "Wellness", text: "Not yet verified on that page." },
    ],
  },
  {
    id: "fetch",
    name: "Fetch",
    note: "Taken from Fetch’s own comparison page, describing Fetch. That page’s descriptions of other insurers are not used. The sample policy was not separately read in the December 6, 2026 review.",
    citations: [fetchComparison],
    cells: [
      {
        label: "Deductible",
        text: "$250 to $700, as Fetch’s comparison page lists it.",
      },
      { label: "Reimbursement", text: "70%, 80%, or 90%." },
      {
        label: "Annual limits",
        text: "$5,000, $10,000, or $15,000. The page says unlimited may be available.",
      },
      {
        label: "Hereditary, congenital, and cancer",
        text: "Not yet verified for hereditary conditions and cancer. Fetch’s page says coverage includes sick-visit exam fees, dental illness, behavioral therapy, and alternative treatments, and that hip and knee conditions are subject to the wait below.",
      },
      {
        label: "Waiting periods",
        text: "No accident wait. Illness up to 15 days. Knee and hip: 180 days, waivable with a qualifying vet exam.",
      },
      { label: "Florida waiting periods", emphasis: "florida", text: notVerifiedFlorida },
      { label: "Enrollment age", text: "Not yet verified. Enrollment age was not in the portions of Fetch’s pages reviewed." },
      { label: "Exam fees", text: "Fetch’s page says sick-visit exam fees are included." },
      { label: "Wellness", text: "Not yet verified in the pages reviewed." },
    ],
  },
  {
    id: "healthy-paws",
    name: "Healthy Paws",
    citations: [healthyCoverage, healthyFaq],
    cells: [
      {
        label: "Deductible",
        text: "Annual, chosen at enrollment. Not yet verified: the exact dollar menu was not on the coverage and FAQ pages reviewed.",
      },
      { label: "Reimbursement", text: "Customizable. The site says up to 90%." },
      { label: "Annual limits", text: "$5,000, $7,000, or unlimited." },
      {
        label: "Hereditary, congenital, and cancer",
        text: "New accidents and illnesses, including hereditary and congenital conditions, cancer, and chronic conditions, if not pre-existing. If one leg has a cruciate injury before enrollment or during the 15-day wait, the other leg is also excluded. The pages describe that as the only bilateral exclusion.",
      },
      {
        label: "Waiting periods",
        text: "In most states: 15 days after the effective date for accidents and illnesses. The effective date is 12:01 a.m. the day after enrollment. A 12-month hip dysplasia wait applies if the pet is enrolled at age 5 or below. No wait for Airvet virtual care.",
      },
      {
        label: "Florida waiting periods",
        emphasis: "florida",
        text: "Florida is not the most-states rule. No wait for an illness, injury, or orthopedic condition that comes from an accident. A 15-day wait for an illness, injury, or orthopedic condition that does not come from an accident, waivable with a complete clinical exam. A 30-day hip dysplasia wait, also waivable with that exam. No wait for Airvet virtual care. The pages also name a listed group of states with this pattern.",
      },
      {
        label: "Enrollment age",
        text: "Not yet verified. The two HTML pages reviewed did not state a minimum or maximum enrollment age.",
      },
      { label: "Exam fees", text: "Not covered." },
      {
        label: "Wellness",
        text: "Preventive care is not covered. The pages include vaccines, parasite prevention, spay or neuter, and dental cleanings in that list.",
      },
    ],
  },
  {
    id: "lemonade",
    name: "Lemonade",
    citations: [lemonadeDeductible, lemonadeAddons, lemonadeFaq],
    cells: [
      {
        label: "Deductible",
        text: "Annual, and it resets at renewal: $100, $250, $500, or $750.",
      },
      { label: "Reimbursement", text: "70%, 80%, or 90% co-insurance." },
      {
        label: "Annual limits",
        text: "Customizable. Not yet verified: the full official limit menu was not listed on the deductible and add-on pages reviewed. A third-party description of the top end is not repeated here.",
      },
      {
        label: "Hereditary, congenital, and cancer",
        text: "The FAQ states coverage of accidents, illnesses, hereditary conditions, and prescription medications. Cancer treatments are addressed in the official FAQ. Not yet verified: any cancer sub-limit. The review said to confirm that in the sample policy.",
      },
      {
        label: "Waiting periods",
        text: "14 days for illnesses and 30 days for orthopedic conditions, starting on the policy start date. Cruciate signs during the orthopedic wait are treated as pre-existing. Not yet verified: an accident waiting period was not separately stated in the FAQ excerpt reviewed.",
      },
      { label: "Florida waiting periods", emphasis: "florida", text: notVerifiedFlorida },
      {
        label: "Enrollment age",
        text: "Not yet verified: the exact maximum age was not confirmed on the pages reviewed. The FAQ notes that pets can be harder to enroll when older and may be declined after an age limit.",
      },
      {
        label: "Exam fees",
        text: "Not in the base plan. An optional visit-fee add-on covers exam fees for eligible accidents and illnesses, subject to the deductible and co-insurance. It does not cover wellness exams.",
      },
      {
        label: "Wellness",
        text: "Optional preventative-care package for wellness exams, vaccines, wellness testing, and spay or neuter. Availability varies by location.",
      },
    ],
  },
  {
    id: "nationwide",
    name: "Nationwide",
    note: "Confirmed cells come from Nationwide’s hip-dysplasia page. Deductible, reimbursement, and exam-fee menus were not confirmed there.",
    citations: [nationwideHip],
    cells: [
      { label: "Deductible", text: "Not yet verified in the pages fully reviewed." },
      { label: "Reimbursement", text: "Not yet verified in the pages fully reviewed." },
      {
        label: "Annual limits",
        text: "Most plans have an annual limit, according to the hip-dysplasia page. Not yet verified: the exact limit menu.",
      },
      {
        label: "Hereditary, congenital, and cancer",
        text: "Hip dysplasia and other hereditary and congenital conditions are not automatically in every plan. The hip page says to add optional Hereditary and Congenital coverage. Predictive testing for hip dysplasia is excluded. Pre-existing conditions are excluded.",
      },
      {
        label: "Waiting periods",
        text: "Most plans start 14 days after application approval and payment, according to the hip page.",
      },
      { label: "Florida waiting periods", emphasis: "florida", text: notVerifiedFlorida },
      { label: "Enrollment age", text: "Not yet verified." },
      { label: "Exam fees", text: "Not yet verified." },
      { label: "Wellness", text: "Not yet verified." },
    ],
  },
  {
    id: "pets-best",
    name: "Pets Best",
    citations: [petsBestFaq, petsBestCoverage, petsBestHereditary],
    cells: [
      {
        label: "Deductible",
        text: "Multiple deductible options. Not yet verified: the exact dollar menu was not on the FAQ and coverage pages reviewed.",
      },
      {
        label: "Reimbursement",
        text: "Multiple reimbursement options. Not yet verified: the exact menu was not on those pages.",
      },
      {
        label: "Annual limits",
        text: "Customizable policy limit. Not yet verified: the exact menu was not on those pages.",
      },
      {
        label: "Hereditary, congenital, and cancer",
        text: "Accident-and-illness plans can cover cancer, allergies, cruciate injuries, skin and ear infections, and hereditary and congenital conditions, including hip and elbow dysplasia, if symptoms were not present before the effective date or during waiting periods.",
      },
      {
        label: "Waiting periods",
        text: "Waiting periods vary by state. The official FAQ describes some waits as among the shortest in the industry, and says a wait can often be waived if a veterinarian examines the pet up to 3 days before or 7 days after the effective date and the form is returned within 30 days of the exam. Specific day counts that circulate in third-party charts are not repeated here.",
      },
      {
        label: "Florida waiting periods",
        emphasis: "florida",
        text: "Not yet verified. Waiting periods vary by state, and the Florida schedule was not confirmed on the pages reviewed.",
      },
      { label: "Enrollment age", text: "7 weeks and up. No upper age limit." },
      { label: "Exam fees", text: "Optional exam-fee coverage." },
      {
        label: "Wellness",
        text: "EssentialWellness or BestWellness add-on. No deductible. Routine-care coverage begins the day after enrollment.",
      },
    ],
  },
  {
    id: "pumpkin",
    name: "Pumpkin",
    citations: [pumpkinFaq, pumpkinCover],
    cells: [
      {
        label: "Deductible",
        text: "Annual and customizable. Not yet verified: the exact dollar menu was not on the FAQ and coverage pages reviewed.",
      },
      { label: "Reimbursement", text: "80% or 90%." },
      {
        label: "Annual limits",
        text: "For dogs: $5,000, $10,000, $20,000, or unlimited.",
      },
      {
        label: "Hereditary, congenital, and cancer",
        text: "The coverage page says hereditary, congenital, and chronic conditions, including hip dysplasia and total hip replacement, and cancer treatments (surgery, radiation, and chemotherapy) are covered if not pre-existing. A knee or hind-leg ligament condition that starts before the day after purchase, or during the wait, excludes later ones.",
      },
      {
        label: "Waiting periods",
        text: "In most states, coverage starts 14 days after the policy effective date. The effective date is the day after online purchase. The FAQ’s example: a purchase on January 1, 2026, is effective January 2, 2026, with coverage on January 16, 2026. The FAQ also says 14 days or less, depending on the state.",
      },
      {
        label: "Florida waiting periods",
        emphasis: "florida",
        text: "Not yet verified. The FAQ says the wait depends on the state. A Florida-specific schedule was not confirmed in the review.",
      },
      { label: "Enrollment age", text: "8 weeks and older. No upper age limit." },
      {
        label: "Exam fees",
        text: "Not yet verified as a blanket exam-fee rule. The dental section includes exams for a covered dental illness.",
      },
      {
        label: "Wellness",
        text: "Pumpkin Wellness Club is not insurance. It is a membership for routine care.",
      },
    ],
  },
  {
    id: "spot",
    name: "Spot",
    note: "No Spot premium is shown on this page. The FAQ did not state hereditary or cancer terms. The sample policy at spotpet.com/sample-policy was not read for this grid.",
    citations: [spotFaq],
    cells: [
      {
        label: "Deductible",
        text: "Annual deductible, chosen from a range of options. Not yet verified: the exact dollar menu was not on the FAQ reviewed.",
      },
      {
        label: "Reimbursement",
        text: "Up to 90% of covered bills. Not yet verified: the exact menu was not on the FAQ reviewed.",
      },
      {
        label: "Annual limits",
        text: "An annual limit chosen from a range. No per-incident or lifetime caps. Not yet verified: the exact annual-limit list.",
      },
      {
        label: "Hereditary, congenital, and cancer",
        text: "Not yet verified. The FAQ fetched for the December 6, 2026 review did not spell out hereditary or cancer coverage.",
      },
      {
        label: "Waiting periods",
        text: "14 days for accidents and illnesses. If preventive care is purchased, wellness coverage starts the next day.",
      },
      { label: "Florida waiting periods", emphasis: "florida", text: notVerifiedFlorida },
      { label: "Enrollment age", text: "8 weeks and older. No upper age limit for enrollment or coverage." },
      { label: "Exam fees", text: "Not yet verified on the FAQ page reviewed." },
      { label: "Wellness", text: "Optional preventive care, starting the next day." },
    ],
  },
  {
    id: "trupanion",
    name: "Trupanion",
    citations: [trupanionDeductible, trupanionBegin, trupanionAge, trupanionHereditary, trupanionCancer],
    cells: [
      {
        label: "Deductible",
        text: "Lifetime per condition: paid once per condition, not each year. The amount is customizable. Not yet verified: the exact dollar menu. It can be changed in the first 30 days. After that, the deductible can be increased.",
      },
      {
        label: "Reimbursement",
        text: "90% of eligible costs. Some pages also say “up to 90%.” The sample policy’s wording controls.",
      },
      { label: "Annual limits", text: "No annual or lifetime payout limit." },
      {
        label: "Hereditary, congenital, and cancer",
        text: "Hereditary and congenital conditions are in the standard policy if there are no pre-existing signs. Cancer is covered if not pre-existing, including diagnostics, surgery, chemotherapy, radiation, hospitalization, specialist visits, and palliative care, at the same 90% after the deductible, with no payout cap.",
      },
      {
        label: "Waiting periods",
        text: "The FAQ describes a 5-day wait for injuries and a 30-day wait for illnesses, with no different waits by condition or pet age. Some regions use a 12-day delayed effective date. New Hampshire and Maine: no accident wait, and a 30-day illness wait. California’s 30-day illness wait is specifically described. Injuries and illnesses during the wait are pre-existing.",
      },
      {
        label: "Florida waiting periods",
        emphasis: "florida",
        text: "Not yet verified. Florida was not among the locations described on the pages reviewed.",
      },
      {
        label: "Enrollment age",
        text: "Enroll before the 14th birthday. Coverage can continue for life after that.",
      },
      { label: "Exam fees", text: "Exam fees are not covered, as stated on the cancer FAQ." },
      { label: "Wellness", text: "Not yet verified. A wellness add-on was not described on the pages reviewed." },
    ],
  },
];

export const carriersLeftOut =
  "ASPCA Pet Health Insurance, Figo, MetLife Pet, and Odie are not in this grid. The December 6, 2026 review did not confirm their plan terms on current official pages. Odie’s quote link is also held back pending a separate approval. Leaving them out is not a judgment about those companies.";

export type TreatmentCost = {
  id: string;
  condition: string;
  figure: string;
  what: string;
  citations: readonly Citation[];
};

export const treatmentCosts: readonly TreatmentCost[] = [
  {
    id: "hip-medical",
    condition: "Hip dysplasia, medical management",
    figure: "About $500 a year",
    what: "Nationwide’s claim-based figure, as stated on its hip-dysplasia page. Not a single surgery bill.",
    citations: [nationwideHip],
  },
  {
    id: "hip-surgery",
    condition: "Hip dysplasia, surgery",
    figure: "Over $6,000 per hip",
    what: "Same Nationwide 2024 claims data. The page also mentions possible rehab and ongoing pain management. This is not a single closed bill, and it is not doubled here for two hips.",
    citations: [nationwideHip],
  },
  {
    id: "tplo",
    condition: "Cranial cruciate ligament surgery (TPLO)",
    figure: "$3,000 to $6,000 or more",
    what: "A veterinarian-quoted range (Dr. Robyn Jaynes, D.V.M., PetSmart Charities), not a claims average. The article says there is no industry standard for what the bill includes.",
    citations: [forbesTplo],
  },
  {
    id: "ear-nationwide",
    condition: "Ear infection (otitis externa)",
    figure: "$304",
    what: "80th percentile of costs Nationwide policyholders reported in the first 30 days after diagnosis. Nationwide’s March 2025 release, from a database of more than 1 million actively insured pets.",
    citations: [nationwideClaims],
  },
  {
    id: "ear-fetch-2021",
    condition: "Ear infection, sick visit",
    figure: "About $474",
    what: "Fetch’s claims-data average sick-visit cost for ear infections, in an article dated December 22, 2021. Older than the 2025 Nationwide release above.",
    citations: [fetchVetVisit],
  },
  {
    id: "skin",
    condition: "Skin allergies",
    figure: "$265 in the first 30 days; $841 in the first year",
    what: "Nationwide 80th-percentile costs after diagnosis. Related to skin disease, and not the same as a hot spot. The release discusses skin allergies as a chronic condition.",
    citations: [nationwideClaims],
  },
  {
    id: "osteoarthritis",
    condition: "Osteoarthritis",
    figure: "$414 in the first 30 days; $1,093 in the first year",
    what: "Same Nationwide 80th-percentile method. Context for orthopedic aging, not a Golden-only average.",
    citations: [nationwideClaims],
  },
  {
    id: "lymphoma",
    condition: "Lymphoma, cancer therapy in dogs",
    figure: "$5,254 national average; $5,176 Florida average",
    what: "2025 Synchrony Average Procedural Cost Study, conducted by ASQ360° Market Research, as reported by CareCredit. The Florida figure is the same table’s state average, not a Golden Retriever average.",
    citations: [careCreditLymphoma],
  },
  {
    id: "cornell-cancer",
    condition: "Cancer work-up, surgery, chemotherapy, and radiation",
    figure: "Radiation approximately $2,500–$7,000, plus CT if needed",
    what: "Cornell teaching-hospital ranges, not averages. Initial evaluation: several hundred dollars upward. Major surgery: about $500 upward. Chemotherapy: several hundred dollars for palliative oral treatment, to several thousand dollars over a three-to-six-month period.",
    citations: [cornellCancer],
  },
  {
    id: "trupanion-cancer-cost",
    condition: "Cancer treatment, as cited by Trupanion",
    figure: "Chemotherapy typically $150–$600 per dose",
    what: "Trupanion’s cancer FAQ says totals often exceed $10,000 once consults and monitoring are added. The page also repeats Cornell’s radiation range and the $5,254 lymphoma average. Those repeats are citations, not new measurements. This page does not multiply a per-dose figure by a number of doses.",
    citations: [trupanionCancer],
  },
];

export const treatmentGaps: readonly TreatmentCost[] = [
  {
    id: "hot-spots",
    condition: "Hot spots (pyotraumatic dermatitis)",
    figure: "Not yet verified",
    what: "No dated insurer-claims or veterinary-hospital cost average was found in the December 6, 2026 review. VCA describes typical treatment and does not publish a price.",
    citations: [vcaHotSpots],
  },
  {
    id: "hemangiosarcoma",
    condition: "Hemangiosarcoma",
    figure: "Not yet verified",
    what: "No dated primary average for an emergency splenectomy plus a chemotherapy protocol was found. Cornell and CareCredit ranges above are general cancer context only. A combined “typical Golden” cost is not shown.",
    citations: [cornellCancer, careCreditLymphoma],
  },
];

export const illustrationAssumptions = {
  deductible: "$500 annual deductible",
  reimbursement: "80% reimbursement",
  limitNote:
    "The annual limit is assumed high enough not to cut off the insurer’s share. MoneyGeek’s model used a $5,000 limit with this deductible and reimbursement. That limit is not applied as a cap in the rows below.",
  eligibility:
    "The example assumes the bill is fully eligible, the deductible is not yet met for the year, and no waiting period or pre-existing exclusion applies. A policy can fail any of those assumptions.",
};

export type Illustration = {
  id: string;
  condition: string;
  sourcedBill: string;
  ownerShare: string;
  insurerShare: string;
  arithmetic: string;
  citations: readonly Citation[];
};

export const illustrations: readonly Illustration[] = [
  {
    id: "tplo-low",
    condition: "TPLO, at $3,000",
    sourcedBill: "$3,000",
    ownerShare: "$1,000",
    insurerShare: "$2,000",
    arithmetic:
      "Owner pays the $500 deductible plus 20% of the remaining $2,500 ($500). The insurer’s share in this example is 80% of $2,500 ($2,000). Forbes’ range continues with the words “or more,” so $3,000 is only the low end that the article states.",
    citations: [forbesTplo],
  },
  {
    id: "tplo-high",
    condition: "TPLO, at $6,000",
    sourcedBill: "$6,000",
    ownerShare: "$1,600",
    insurerShare: "$4,400",
    arithmetic:
      "Owner pays $500 plus 20% of the remaining $5,500 ($1,100). The insurer’s share in this example is 80% of $5,500 ($4,400). The source says “$6,000 or more,” so a higher bill is outside this row.",
    citations: [forbesTplo],
  },
  {
    id: "lymphoma-us",
    condition: "Lymphoma therapy, national average",
    sourcedBill: "$5,254",
    ownerShare: "$1,450.80",
    insurerShare: "$3,803.20",
    arithmetic:
      "Remainder after the $500 deductible is $4,754. Owner pays $500 plus 20% of $4,754 ($950.80). The insurer’s share in this example is 80% of $4,754 ($3,803.20). The $5,254 figure is a study average, not a quote for one dog.",
    citations: [careCreditLymphoma],
  },
  {
    id: "lymphoma-fl",
    condition: "Lymphoma therapy, Florida average from the same study",
    sourcedBill: "$5,176",
    ownerShare: "$1,435.20",
    insurerShare: "$3,740.80",
    arithmetic:
      "Remainder after the $500 deductible is $4,676. Owner pays $500 plus 20% of $4,676 ($935.20). The insurer’s share in this example is 80% of $4,676 ($3,740.80).",
    citations: [careCreditLymphoma],
  },
  {
    id: "ear",
    condition: "Ear infection, first 30 days, 80th percentile",
    sourcedBill: "$304",
    ownerShare: "$304",
    insurerShare: "$0",
    arithmetic:
      "The sourced figure is below the example $500 deductible, so the owner pays $304 and the insurer’s share in this example is $0. The $304 figure is an 80th percentile, not a bill for every dog.",
    citations: [nationwideClaims],
  },
];

export const hipSurgeryIllustrationNote =
  "No dollar result is shown for hip-dysplasia surgery. Nationwide’s 2024 claims figure is “over $6,000 per hip,” which is not a single bill. This page does not substitute $6,000, and it does not multiply the figure for a second hip. Medical management “about $500 a year” is also left as published, without a computed share.";

export const ofaHips = {
  citations: [ofaStats],
  rank: "54",
  evaluations: "193,927",
  rows: [
    { grade: "Normal (Excellent + Good + Fair)", share: "78.3%" },
    { grade: "Excellent", share: "5.9%" },
    { grade: "Good", share: "50.2%" },
    { grade: "Fair", share: "22.2%" },
    { grade: "Dysplastic (Mild + Moderate + Severe)", share: "19.3%" },
    { grade: "Mild", share: "12.7%" },
    { grade: "Moderate", share: "5.8%" },
    { grade: "Severe", share: "0.7%" },
  ],
  caveat:
    "These are voluntarily submitted radiographs, weighted toward breeding dogs, and they likely understate prevalence in the pet population. Normal and dysplastic do not sum to 100% because borderline grades are counted separately. This page does not fill in a borderline percentage.",
};

export const ofaElbows = {
  citations: [ofaStats],
  evaluations: "85,061",
  normal: "88.1%",
  abnormal: "11.8%",
  grades: [
    { grade: "Grade 1", share: "9.2%" },
    { grade: "Grade 2", share: "2.1%" },
    { grade: "Grade 3", share: "0.5%" },
  ],
  caveat: "Same voluntary-submission caveat as the hip table. Retrieved the same day from the same database.",
};

export const grlsNote = {
  citations: [morrisGrls],
  text: "The Golden Retriever Lifetime Study’s primary goal is incidence and risk factors for hemangiosarcoma, osteosarcoma, lymphoma, and high-grade mast cell tumors in a large Golden cohort. The December 6, 2026 review did not extract a prevalence percentage from Morris Animal Foundation’s 2025 outcomes article. No percentage is shown here.",
};

export const naphiaCommonClaims = {
  citations: [naphiaPdf],
  note: "Most-common dog claims in the NAPHIA 2026 highlights, Section 6, for North America. Member-contributed data. Not Golden-specific. The list is a reason ear, skin, and musculoskeletal costs appear above. It is not a price list.",
  items: [
    "Gastrointestinal",
    "Otitis / ear infection",
    "Skin conditions",
    "Anxiety / behavioral / neuro",
    "Allergies",
    "Growth / mass",
    "Eye / vision",
    "Diarrhea",
    "Urinary tract infection",
    "Musculoskeletal",
    "Exam / wellness",
    "Vomiting",
  ],
};

function pushCitations(target: Citation[], seen: Set<string>, citations: readonly Citation[]) {
  for (const citation of citations) {
    if (seen.has(citation.id)) continue;
    seen.add(citation.id);
    target.push(citation);
  }
}

export function collectCitations(): Citation[] {
  const target: Citation[] = [];
  const seen = new Set<string>();
  pushCitations(target, seen, naphiaBenchmark.citations);
  for (const row of goldenAgeRows) pushCitations(target, seen, row.citations);
  for (const row of goldenPooledRows) pushCitations(target, seen, row.citations);
  pushCitations(target, seen, pawlicySamples.citations);
  pushCitations(target, seen, forbesAllDogByAge.citations);
  pushCitations(target, seen, forbesAge3Neighbors.citations);
  pushCitations(target, seen, forbesFlorida.citations);
  pushCitations(target, seen, nerdWalletAgeDirection.citations);
  pushCitations(target, seen, insurifyAllDogAges.citations);
  for (const plan of carrierPlans) pushCitations(target, seen, plan.citations);
  for (const cost of treatmentCosts) pushCitations(target, seen, cost.citations);
  for (const cost of treatmentGaps) pushCitations(target, seen, cost.citations);
  for (const row of illustrations) pushCitations(target, seen, row.citations);
  pushCitations(target, seen, ofaHips.citations);
  pushCitations(target, seen, ofaElbows.citations);
  pushCitations(target, seen, grlsNote.citations);
  pushCitations(target, seen, naphiaCommonClaims.citations);
  return target;
}
