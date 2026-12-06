/**
 * Daily Golden trivia bank. Every question rests only on the verified facts
 * gathered in SPEC_B2 (AKC history article, GRCA study guide and archives,
 * GRCA/AKC official standard, AKC breed page, Morris Animal Foundation pages,
 * Wang et al. 2020, AAHA 2021 guidelines Box 1). Distractors are clearly
 * incorrect alternatives, never statements of fact.
 * Keep this file self-contained (no imports) so the daily-set picker and the
 * bank can also be verified directly with Node.
 */
export type TriviaSource = { title: string; publisher: string; url: string };

export type TriviaQuestion = {
  id: string;
  question: string;
  options: [string, string, string, string];
  answerIndex: number;
  explanation: string;
  source: TriviaSource;
};

const akcHistory: TriviaSource = {
  title: "Golden Retriever History: Behind the Breed’s ‘Unfashionable’ Past",
  publisher: "American Kennel Club",
  url: "https://www.akc.org/expert-advice/dog-breeds/golden-retriever-history/",
};

const grcaStudyGuide: TriviaSource = {
  title: "The Golden Retriever: An Illustrated Guide to the Breed (study guide)",
  publisher: "Golden Retriever Club of America",
  url: "https://grca.org/wp-content/uploads/2015/08/II.F.6_-_FinalGRCAStudyGuide20151.pdf",
};

const grcaArchives: TriviaSource = {
  title: "Notes and Quotes from the Archives (Anne Shannon)",
  publisher: "Golden Retriever Club of America",
  url: "https://grca.org/wp-content/uploads/2015/08/notesandquotes.pdf",
};

const grcaStandard: TriviaSource = {
  title: "Official Standard of the Golden Retriever",
  publisher: "Golden Retriever Club of America / AKC",
  url: "https://grca.org/about-the-breed/akc-breed-standard/",
};

const akcBreedPage: TriviaSource = {
  title: "Golden Retriever dog breed page",
  publisher: "American Kennel Club",
  url: "https://www.akc.org/dog-breeds/golden-retriever/",
};

const mafStudyPage: TriviaSource = {
  title: "Golden Retriever Lifetime Study",
  publisher: "Morris Animal Foundation",
  url: "https://www.morrisanimalfoundation.org/golden-retriever-lifetime-study",
};

const mafTakingStock: TriviaSource = {
  title: "Taking Stock of the Golden Retriever Lifetime Study",
  publisher: "Morris Animal Foundation",
  url: "https://www.morrisanimalfoundation.org/article/taking-stock-golden-retriever-lifetime-study",
};

const hemangiosarcomaPaper: TriviaSource = {
  title: "Descriptive analysis of haemangiosarcoma…",
  publisher: "Veterinary and Comparative Oncology",
  url: "https://doi.org/10.1111/vco.12933",
};

const agingStudy: TriviaSource = {
  title: "Quantitative Translation of Dog-to-Human Aging by Conserved Remodeling of the DNA Methylome (Wang et al.)",
  publisher: "Cell Systems",
  url: "https://doi.org/10.1016/j.cels.2020.06.006",
};

const aahaBox1: TriviaSource = {
  title: "2021 AAHA Nutrition and Weight Management Guidelines for Dogs and Cats, Box 1: Energy Requirement Calculations",
  publisher: "American Animal Hospital Association",
  url: "https://www.aaha.org/wp-content/uploads/globalassets/02-guidelines/2021-nutrition-and-weight-management/resourcepdfs/nutritiongl_box1.pdf",
};

export const triviaBank: readonly TriviaQuestion[] = [
  {
    id: "nous-brighton-year",
    question: "In which year did Dudley Marjoribanks meet Nous, the wavy-coated yellow dog, in Brighton?",
    options: ["1865", "1868", "1840", "1890"],
    answerIndex: 0,
    explanation: "Dudley Marjoribanks, later the 1st Baron Tweedmouth, met the wavy-coated yellow dog Nous in Brighton in 1865.",
    source: akcHistory,
  },
  {
    id: "nous-owner",
    question: "Who owned Nous when Marjoribanks met him in Brighton?",
    options: ["A fisherman from the River Tweed", "A cobbler", "A Russian circus trainer", "A gamekeeper at Guisachan"],
    answerIndex: 1,
    explanation: "Nous belonged to a cobbler when Marjoribanks met him in Brighton in 1865.",
    source: akcHistory,
  },
  {
    id: "nous-parents-color",
    question: "What color were Nous’s parents?",
    options: ["Golden", "Liver", "White", "Black"],
    answerIndex: 3,
    explanation: "Nous was a yellow dog, but his parents were black.",
    source: akcHistory,
  },
  {
    id: "nous-belle-year",
    question: "In which year was Nous bred to Belle, the Tweed Water Spaniel?",
    options: ["1865", "1873", "1868", "1890"],
    answerIndex: 2,
    explanation: "Three years after acquiring Nous, in 1868, Marjoribanks bred him to Belle, a Tweed Water Spaniel.",
    source: akcHistory,
  },
  {
    id: "tweed-spaniel-status",
    question: "What is the Tweed Water Spaniel’s status today?",
    options: ["It is a popular show breed today", "It was merged into the Poodle breed", "It is the same breed as the Golden Retriever", "It is extinct"],
    answerIndex: 3,
    explanation: "The Tweed Water Spaniel, Belle’s breed, is now extinct.",
    source: akcHistory,
  },
  {
    id: "tweed-spaniel-color",
    question: "What color was the Tweed Water Spaniel?",
    options: ["Golden", "Black", "Liver", "White"],
    answerIndex: 2,
    explanation: "The Tweed Water Spaniel was liver-colored and was associated with fishermen on the River Tweed.",
    source: akcHistory,
  },
  {
    id: "first-litter-names",
    question: "Which pups were in the 1868 litter considered the world’s first Golden Retrievers?",
    options: ["Belle, Nous and Tweed", "Cowslip, Crocus and Primrose", "Lomberdale Blondin and Dan Hill Judy", "Guisachan, Firs and Brighton"],
    answerIndex: 1,
    explanation: "The 1868 litter from Nous and Belle included pups named Cowslip, Crocus and Primrose, considered the world’s first Golden Retrievers.",
    source: akcHistory,
  },
  {
    id: "guisachan-meaning",
    question: "What does “Guisachan”, the name of Lord Tweedmouth’s Scottish Highlands estate, translate to?",
    options: ["Golden meadow", "Place of the firs", "House on the River Tweed", "Water spaniel’s home"],
    answerIndex: 1,
    explanation: "Guisachan, Lord Tweedmouth’s estate in the Scottish Highlands, translates as “place of the firs.”",
    source: akcHistory,
  },
  {
    id: "circus-dog-myth",
    question: "What is the truth behind the popular story that the breed began with Russian circus dogs?",
    options: [
      "Marjoribanks really did buy Russian circus dogs",
      "His record book confirms a Russian purchase",
      "It is a myth; the documented origin is the breeding of Nous to Belle",
      "Russian dogs were crossed into the breed later, in 1925",
    ],
    answerIndex: 2,
    explanation: "The Russian circus dog story is a myth. The documented origin is the 1868 breeding of Nous to Belle, the Tweed Water Spaniel.",
    source: akcHistory,
  },
  {
    id: "record-book-start",
    question: "About when did Lord Tweedmouth’s breeding record book begin?",
    options: ["1865", "1890", "1925", "About 1840"],
    answerIndex: 3,
    explanation: "The record book was kept from about 1840 until 1890.",
    source: grcaStudyGuide,
  },
  {
    id: "record-book-publication",
    question: "Who made Lord Tweedmouth’s record book public in 1952?",
    options: ["His great-nephew, the sixth Lord Ilchester", "The American Kennel Club", "Colonel Samuel S. Magoffin", "Mrs. W. M. Charlesworth"],
    answerIndex: 0,
    explanation: "The record book was made public in 1952 by his great-nephew, the sixth Lord Ilchester.",
    source: grcaStudyGuide,
  },
  {
    id: "first-field-trial",
    question: "The winner of the first retriever field trial in 1904 was sired by which dog?",
    options: ["A Russian circus dog", "A Tweed Water Spaniel", "A Tweedmouth dog", "A Labrador retriever"],
    answerIndex: 2,
    explanation: "The winner of the first retriever field trial in 1904 was sired by a Tweedmouth dog.",
    source: grcaStudyGuide,
  },
  {
    id: "charlesworth-recognition",
    question: "Who was nearly single-handedly responsible for Goldens gaining recognition in their own right in Britain in 1913?",
    options: ["Mrs. W. M. Charlesworth", "Colonel Samuel S. Magoffin", "Robert Appleton", "The sixth Lord Ilchester"],
    answerIndex: 0,
    explanation: "Mrs. W. M. Charlesworth was nearly single-handedly responsible for the recognition of Goldens in their own right in 1913, in Britain.",
    source: grcaStudyGuide,
  },
  {
    id: "first-akc-registration",
    question: "In which year was the first Golden Retriever registered by the AKC?",
    options: ["1913", "1938", "1925", "1952"],
    answerIndex: 2,
    explanation: "The first Golden registered by the AKC was in 1925.",
    source: grcaStudyGuide,
  },
  {
    id: "retrievers-popularity",
    question: "According to the GRCA study guide, what drove the rise of retrieving dogs?",
    options: [
      "The popularity of Russian circus performances",
      "The extinction of the Tweed Water Spaniel",
      "The founding of British kennel clubs",
      "The breech-loading shotgun, which demanded an efficient retrieving dog",
    ],
    answerIndex: 3,
    explanation: "Retrievers rose in popularity because the breech-loading shotgun demanded an efficient retrieving dog.",
    source: grcaStudyGuide,
  },
  {
    id: "first-akc-goldens",
    question: "Which dogs were the first and second Goldens registered by the AKC in 1925?",
    options: ["Cowslip and Primrose", "Lomberdale Blondin and Dan Hill Judy", "Nous and Belle", "Guisachan and Tweed"],
    answerIndex: 1,
    explanation: "The first and second Goldens registered by the AKC in 1925 were Lomberdale Blondin and Dan Hill Judy.",
    source: grcaArchives,
  },
  {
    id: "appleton-owner",
    question: "Who owned Lomberdale Blondin and Dan Hill Judy, the first two AKC-registered Goldens?",
    options: [
      "Mrs. W. M. Charlesworth",
      "Robert Appleton of East Hampton, Long Island, New York",
      "Colonel Samuel S. Magoffin of Colorado",
      "The sixth Lord Ilchester",
    ],
    answerIndex: 1,
    explanation: "Lomberdale Blondin and Dan Hill Judy were owned by Robert Appleton of East Hampton, Long Island, New York.",
    source: grcaArchives,
  },
  {
    id: "grca-state",
    question: "In which state was the Golden Retriever Club of America incorporated on May 6, 1938?",
    options: ["Colorado", "New York", "California", "Illinois"],
    answerIndex: 0,
    explanation: "GRCA was incorporated in the State of Colorado on May 6, 1938.",
    source: grcaArchives,
  },
  {
    id: "magoffin-driving-force",
    question: "Who was the driving force behind the founding of the Golden Retriever Club of America?",
    options: ["Robert Appleton", "Dudley Marjoribanks", "Anne Shannon", "Colonel Samuel S. Magoffin"],
    answerIndex: 3,
    explanation: "Colonel Samuel S. Magoffin was the driving force behind GRCA’s incorporation in Colorado on May 6, 1938.",
    source: grcaArchives,
  },
  {
    id: "standard-coat",
    question: "How does the official breed standard describe the Golden’s coat?",
    options: ["Silky and flat, with no undercoat", "Coarse and wiry, like a terrier’s", "Dense and water repellent, with a good undercoat", "Curly, like a Poodle’s"],
    answerIndex: 2,
    explanation: "The standard calls for a dense and water-repellent coat with a good undercoat.",
    source: grcaStandard,
  },
  {
    id: "standard-outer-coat",
    question: "According to the standard, the outer coat may be…",
    options: ["Curly or corded", "Straight or wavy", "Always straight", "Always wavy"],
    answerIndex: 1,
    explanation: "The outer coat is firm and resilient, neither coarse nor silky, and may be straight or wavy.",
    source: grcaStandard,
  },
  {
    id: "standard-color",
    question: "What color does the official standard describe for the Golden Retriever?",
    options: ["Rich, lustrous golden of various shades", "Any color at all", "Uniform dark mahogany only", "Pure cream or pure red"],
    answerIndex: 0,
    explanation: "The standard describes a rich, lustrous golden of various shades; the feathering may be lighter.",
    source: grcaStandard,
  },
  {
    id: "standard-grooming",
    question: "Which grooming does the official standard allow?",
    options: ["A full body clip for summer", "Dyeing the coat a richer gold", "Trimming the feet and neatening stray hairs only", "Shaping the outline with scissors for the show ring"],
    answerIndex: 2,
    explanation: "The standard allows the feet to be trimmed and stray hairs neatened, but the natural appearance of coat or outline should not be altered by cutting or clipping.",
    source: grcaStandard,
  },
  {
    id: "standard-revision",
    question: "Which revision of the official standard is the current one effective from?",
    options: ["May 1938", "January 1952", "September 1990", "April 2015"],
    answerIndex: 2,
    explanation: "The current official standard is the revision effective September 1990.",
    source: grcaStandard,
  },
  {
    id: "akc-male-height",
    question: "Per the AKC breed page, how tall is a male Golden Retriever?",
    options: ["21.5–22.5 in", "23–24 in", "18–20 in", "25–27 in"],
    answerIndex: 1,
    explanation: "The AKC breed page lists the male at 23–24 inches; the female at 21.5–22.5 inches.",
    source: akcBreedPage,
  },
  {
    id: "akc-female-height",
    question: "Per the AKC breed page, how tall is a female Golden Retriever?",
    options: ["23–24 in", "20–21 in", "24–26 in", "21.5–22.5 in"],
    answerIndex: 3,
    explanation: "The AKC breed page lists the female at 21.5–22.5 inches; the male at 23–24 inches.",
    source: akcBreedPage,
  },
  {
    id: "akc-male-weight",
    question: "Per the AKC breed page, how much does a male Golden Retriever weigh?",
    options: ["55–65 lb", "65–75 lb", "75–85 lb", "85–95 lb"],
    answerIndex: 1,
    explanation: "The AKC breed page lists the male at 65–75 lb and the female at 55–65 lb.",
    source: akcBreedPage,
  },
  {
    id: "akc-life-expectancy",
    question: "What life expectancy does the AKC breed page list for the Golden Retriever?",
    options: ["10–12 years", "7–9 years", "8–10 years", "13–15 years"],
    answerIndex: 0,
    explanation: "The AKC breed page lists a life expectancy of 10–12 years.",
    source: akcBreedPage,
  },
  {
    id: "lifetime-study-enrollment",
    question: "How many dogs does the Morris Animal Foundation’s Golden Retriever Lifetime Study enroll?",
    options: ["3,000+ golden retrievers", "300+ golden retrievers", "3,000+ Labrador retrievers", "Dogs of many breeds"],
    answerIndex: 0,
    explanation: "The Golden Retriever Lifetime Study enrolls 3,000+ golden retrievers.",
    source: mafStudyPage,
  },
  {
    id: "lifetime-study-recruitment",
    question: "How many dogs were recruited for the Golden Retriever Lifetime Study between June 2012 and April 2015?",
    options: ["About 300", "3,044", "About 1,000", "About 30,000"],
    answerIndex: 1,
    explanation: "3,044 dogs were recruited between June 2012 and April 2015, as reported in the study cohort’s descriptive analysis.",
    source: hemangiosarcomaPaper,
  },
  {
    id: "lifetime-study-cause-of-death",
    question: "Per Morris Animal Foundation (July 2023), what is the leading cause of death in the Study’s dogs?",
    options: ["Cancer", "Trauma", "Old-age kidney failure", "Heartworm disease"],
    answerIndex: 0,
    explanation: "The Foundation reported in July 2023 that cancer is the leading cause of death in the Study’s dogs.",
    source: mafTakingStock,
  },
  {
    id: "hemangiosarcoma-share",
    question: "Per Morris Animal Foundation (July 2023), about what share of cancer deaths in the Study’s dogs is attributable to hemangiosarcoma?",
    options: ["About 10%", "About 30%", "About 50%", "About 70%"],
    answerIndex: 3,
    explanation: "About 70% of the Study’s cancer deaths are attributable to hemangiosarcoma, per the Foundation’s July 2023 report.",
    source: mafTakingStock,
  },
  {
    id: "aging-formula",
    question: "What formula did Wang et al. 2020 publish for translating dog age to human-equivalent years?",
    options: ["Dog age × 7", "16 × dog age + 31", "31 × ln(dog age) + 16", "16 × ln(dog age) + 31"],
    answerIndex: 3,
    explanation: "The published formula is 16 × ln(dog age) + 31, where ln is the natural logarithm.",
    source: agingStudy,
  },
  {
    id: "aging-eight-weeks",
    question: "In the Wang et al. 2020 aging study, an 8-week-old dog is compared to which human age?",
    options: ["A 9-month-old human", "A 1-year-old human", "A newborn human", "A 4-year-old human"],
    answerIndex: 0,
    explanation: "The study’s comparisons include an 8-week-old dog being roughly like a 9-month-old human.",
    source: agingStudy,
  },
  {
    id: "aging-twelve-years",
    question: "In the study’s reported comparisons, a 12-year-old Labrador is like a human of about…",
    options: ["60 years old", "70 years old", "84 years old", "96 years old"],
    answerIndex: 1,
    explanation: "A 12-year-old Labrador is reported as roughly like a 70-year-old human.",
    source: agingStudy,
  },
  {
    id: "aging-study-breed",
    question: "Which breed made up most of the sample in the Wang et al. 2020 aging study?",
    options: ["Golden Retrievers", "Labrador Retrievers", "Beagles", "Mixed-breed dogs"],
    answerIndex: 1,
    explanation: "The study sampled 104 dogs, mostly Labrador Retrievers — which is why its formula is not Golden-specific.",
    source: agingStudy,
  },
  {
    id: "rer-formula",
    question: "Per the AAHA 2021 guidelines (Box 1), what is the formula for a dog’s resting energy requirement (RER)?",
    options: ["70 × body weight in kg", "30 × body weight in kg + 70", "70 × (body weight in kg)^0.75", "16 × ln(body weight in kg) + 31"],
    answerIndex: 2,
    explanation: "RER = 70 × (body weight in kg)^0.75, as given in Box 1 of the AAHA 2021 Nutrition and Weight Management Guidelines.",
    source: aahaBox1,
  },
  {
    id: "growth-factor",
    question: "Per the AAHA 2021 guidelines, which growth factor applies to a puppy younger than 4 months?",
    options: ["1.0", "1.6", "2.0", "3.0"],
    answerIndex: 3,
    explanation: "The growth factor is 3.0 for dogs younger than 4 months, and 2.0 for dogs 4 months and older.",
    source: aahaBox1,
  },
];

/** Unique sources used by the bank, in order of first appearance. */
const usedSources: TriviaSource[] = [];
for (const question of triviaBank) {
  if (!usedSources.some((source) => source.url === question.source.url)) usedSources.push(question.source);
}
export const triviaSources: readonly TriviaSource[] = usedSources;
