import type { Source } from "@/content/types";
import type { StateCode } from "@/content/us-states";

/**
 * Golden Retriever rescues for /golden-retriever-rescues.
 * United States rows come from the GRCA CARE list revised September 9, 2026.
 * Each website was opened on 2026-12-07. Nothing here was added from memory.
 * Phone numbers and personal emails on those sites are not copied.
 */

export const rescuesPath = "/golden-retriever-rescues";

export const rescuesTitle = "Golden Retriever rescues, state by state";

export const rescuesDescription =
  "A state-by-state directory of Golden Retriever rescue groups on the GRCA CARE list, checked against each group’s own website on December 7, 2026, plus one Canadian rescue confirmed on its own site.";

export const rescuesChecked = "2026-12-07";

export const grcaCareList = {
  title: "CARE: GRCA Committee to Assist Rescue Efforts",
  publisher: "Golden Retriever Club of America",
  url: "https://grca.org/find-a-golden/care-grca-committee-to-assist-rescue-efforts/",
  revised: "2026-09-09",
} as const satisfies Source & { revised: string };

export type RescueVerification = "verified" | "unreachable";

export type RescueListing = {
  id: string;
  name: string;
  /** State where the card is filed first. */
  homeState: StateCode;
  /** Every state a reader in that state should be able to find this group from. */
  states: readonly StateCode[];
  area: string;
  /** City and state only when the group or GRCA states it. No street address. */
  base: string | null;
  website: string;
  verification: RescueVerification;
  note: string | null;
};

export const rescues: readonly RescueListing[] = [
  {
    id: "wags",
    name: "With A Golden Spirit, Inc. (WAGS)",
    homeState: "PA",
    states: ["PA"],
    area: "Pennsylvania. The group’s site says southwestern Pennsylvania.",
    base: null,
    website: "https://wagsrescue.homestead.com/",
    verification: "verified",
    note: "GRCA lists the site as www.wagsrescue.homestead.com. The page title is “WAGS: Golden Retriever Rescue.”",
  },
  {
    id: "love-a-golden",
    name: "Love a Golden Rescue",
    homeState: "MO",
    states: ["MO", "KS"],
    area: "Missouri. GRCA also lists eastern Kansas.",
    base: null,
    website: "https://loveagolden.com/",
    verification: "verified",
    note: "The site describes a volunteer nonprofit working to rescue Golden Retrievers, and says it has done so since 2001. It does not name a city on the homepage.",
  },
  {
    id: "ragom",
    name: "Retrieve a Golden of the Midwest (RAGOM)",
    homeState: "MN",
    states: ["MN", "IA", "ND", "SD", "WI"],
    area: "Minnesota. GRCA also lists Iowa, North Dakota, South Dakota, and Wisconsin.",
    base: "Minnetonka, Minnesota",
    website: "https://www.ragom.org/",
    verification: "verified",
    note: "The site says foster homes and some dog-related roles are in Minnesota, Iowa, North Dakota, South Dakota, and western Wisconsin. The address on the site is in Minnetonka.",
  },
  {
    id: "rescue-a-golden-arizona",
    name: "Rescue A Golden of Arizona",
    homeState: "AZ",
    states: ["AZ"],
    area: "Arizona.",
    base: null,
    website: "https://golden-retriever.org/",
    verification: "verified",
    note: null,
  },
  {
    id: "southern-california",
    name: "Southern California Golden Retriever Rescue",
    homeState: "CA",
    states: ["CA"],
    area: "Southern California, as GRCA lists it.",
    base: null,
    website: "https://www.scgrrescue.org/",
    verification: "verified",
    note: "The site welcomes readers to Southern California Golden Retriever Rescue and describes foster placement and veterinary care before adoption.",
  },
  {
    id: "triad",
    name: "Triad Golden Retriever Rescue",
    homeState: "NC",
    states: ["NC", "VA", "TN", "SC"],
    area: "North Carolina. GRCA also lists Virginia, Tennessee, and South Carolina.",
    base: null,
    website: "https://tgrr.org/",
    verification: "verified",
    note: null,
  },
  {
    id: "montana-precious-gold",
    name: "Montana’s Precious Gold Golden Retriever Rescue",
    homeState: "MT",
    states: ["MT", "WY", "SD", "ND", "ID"],
    area: "Montana. GRCA also lists Wyoming, South Dakota, North Dakota, and Idaho.",
    base: null,
    website: "https://www.mtgrr.com/",
    verification: "verified",
    note: "The site identifies the group as Montana Precious Gold, a Golden Retriever rescue. The other states are GRCA’s “other areas served” column. The homepage that loaded did not restate them.",
  },
  {
    id: "homeward-bound",
    name: "Homeward Bound Golden Retriever Rescue & Sanctuary, Inc.",
    homeState: "CA",
    states: ["CA", "NV"],
    area: "California. GRCA also lists Reno, Nevada.",
    base: null,
    website: "https://homewardboundgoldens.org/",
    verification: "verified",
    note: null,
  },
  {
    id: "houston",
    name: "Golden Retriever Rescue of Houston",
    homeState: "TX",
    states: ["TX"],
    area: "Houston, Texas, as GRCA lists the home area.",
    base: "Houston, Texas",
    website: "https://www.grrh.org/",
    verification: "verified",
    note: null,
  },
  {
    id: "golden-beginnings",
    name: "Golden Beginnings Golden Retriever Rescue",
    homeState: "TX",
    states: ["TX"],
    area: "Houston, Texas.",
    base: "Houston, Texas",
    website: "https://gbgrr.org/",
    verification: "verified",
    note: "The page title says “Golden Retriever Rescue in Houston, TX.”",
  },
  {
    id: "mid-florida",
    name: "Golden Retriever Rescue of Mid Florida, Inc.",
    homeState: "FL",
    states: ["FL"],
    area: "Mid-Florida, as GRCA lists it.",
    base: null,
    website: "https://www.grrmf.org/",
    verification: "verified",
    note: "The site says it has been saving Goldens since 1991.",
  },
  {
    id: "adopt-a-golden-nashville",
    name: "Middle TN Golden Retriever Rescue, doing business as Adopt a Golden Nashville",
    homeState: "TN",
    states: ["TN", "KY", "AL"],
    area: "Nashville, Tennessee. GRCA also lists southern Kentucky and northern Alabama.",
    base: "Nashville, Tennessee",
    website: "https://www.adoptagoldennashville.org/",
    verification: "verified",
    note: "The site says Adopt a Golden Nashville is an all-volunteer 501(c)(3) established in 1998, dedicated to the rescue and placement of Golden Retrievers. The Kentucky and Alabama areas are from GRCA’s list.",
  },
  {
    id: "southern-arizona",
    name: "Southern Arizona Golden Retriever Rescue",
    homeState: "AZ",
    states: ["AZ"],
    area: "Southern Arizona, as GRCA lists it.",
    base: null,
    website: "https://www.southern-az-golden-retriever-rescue.org/",
    verification: "verified",
    note: "GRCA lists www.sagrr.org. That address redirected to this site, whose title is Southern Arizona Golden Retriever Rescue.",
  },
  {
    id: "gold-ribbon",
    name: "Gold Ribbon Rescue",
    homeState: "TX",
    states: ["TX"],
    area: "Central Texas, as GRCA lists it.",
    base: null,
    website: "https://grr-tx.com/",
    verification: "verified",
    note: "The page title says the group rescues Goldens.",
  },
  {
    id: "grri-nj",
    name: "Golden Re-Triever Rescue Inc. of New Jersey",
    homeState: "NJ",
    states: ["NJ"],
    area: "New Jersey.",
    base: null,
    website: "https://grrinj.org/",
    verification: "verified",
    note: "The site says GRRI-NJ is a volunteer nonprofit dedicated to supporting and rehoming purebred Golden Retrievers.",
  },
  {
    id: "iowa",
    name: "Golden Retriever Rescue of Iowa",
    homeState: "IA",
    states: ["IA"],
    area: "Iowa.",
    base: null,
    website: "https://grroiowa.org/",
    verification: "verified",
    note: null,
  },
  {
    id: "golden-bond",
    name: "Golden Bond Rescue of Oregon Inc.",
    homeState: "OR",
    states: ["OR", "WA"],
    area: "Oregon. GRCA also lists Washington.",
    base: null,
    website: "https://www.goldenbondrescue.com/",
    verification: "unreachable",
    note: "GRCA still lists www.goldenbondrescue.com. On December 7, 2026 the address returned a host’s default page saying the domain is not pointed at a site. It is kept here for that reason and marked as unreachable.",
  },
  {
    id: "norcal-rescue",
    name: "Norcal Golden Retriever Rescue",
    homeState: "CA",
    states: ["CA", "NV"],
    area: "Northern California. GRCA also lists Nevada.",
    base: null,
    website: "https://ngrr.org/",
    verification: "verified",
    note: null,
  },
  {
    id: "sunshine",
    name: "Sunshine Golden Retriever Rescue Corp.",
    homeState: "CT",
    states: ["CT", "ME", "MA", "NY", "NJ", "NH", "RI", "VT"],
    area: "Connecticut. The site says it serves Connecticut, Maine, Massachusetts, eastern New York, New Jersey, New Hampshire, Rhode Island, and Vermont.",
    base: null,
    website: "https://www.sunshinegoldenrescue.com/",
    verification: "verified",
    note: "GRCA’s other-areas column says “Northeast US.” The state list above is the one written on the rescue’s site. The site says the volunteers have rescued Golden Retrievers, Golden mixes, and Golden-hearted dogs since 2005.",
  },
  {
    id: "idaho",
    name: "Idaho Golden Retriever Rescue Inc.",
    homeState: "ID",
    states: ["ID", "UT", "MT", "NV", "WY", "OR", "WA"],
    area: "Idaho. GRCA also lists Utah, Montana, Nevada, Wyoming, Oregon, and Washington.",
    base: null,
    website: "https://www.idahogoldenretrieverrescue.org/",
    verification: "verified",
    note: "The site says it rescues Golden Retrievers. The extra states are from GRCA’s list.",
  },
  {
    id: "south-florida",
    name: "Golden Rescue South Florida Inc.",
    homeState: "FL",
    states: ["FL"],
    area: "Southeast Florida. The site says from Key West to Cocoa Beach.",
    base: "Plantation, Florida",
    website: "https://www.goldenrescuesouthflorida.com/",
    verification: "verified",
    note: "The about page says the group is a foster-based 501(c)(3) that has rescued and rehomed Golden Retrievers and “Golden at Heart” dogs since 2005. The mailing address on that page is in Plantation. GRCA’s column says southern Florida.",
  },
  {
    id: "grateful-goldens",
    name: "Grateful Goldens Rescue of the Low Country",
    homeState: "SC",
    states: ["SC"],
    area: "South Carolina.",
    base: null,
    website: "https://www.ggrlc.org/",
    verification: "verified",
    note: "The site describes a Golden Retriever rescue placing Goldens and Golden mixes.",
  },
  {
    id: "grand-strand",
    name: "Grand Strand Golden Retriever Rescue",
    homeState: "SC",
    states: ["SC", "NC"],
    area: "South Carolina. GRCA also lists North Carolina.",
    base: null,
    website: "https://grandstrandgrr.org/",
    verification: "verified",
    note: null,
  },
  {
    id: "grrand",
    name: "Golden Retriever Rescue & Adoption of Needy Dogs (GRRAND)",
    homeState: "KY",
    states: ["KY", "OH", "IN"],
    area: "Kentucky. GRCA also lists Ohio and Indiana.",
    base: null,
    website: "https://grrand.org/",
    verification: "verified",
    note: null,
  },
  {
    id: "southwest-florida",
    name: "Golden Retriever Rescue of Southwest Florida Inc.",
    homeState: "FL",
    states: ["FL"],
    area: "Central and southwest Florida, as GRCA lists it.",
    base: null,
    website: "https://grrswf.org/",
    verification: "verified",
    note: null,
  },
  {
    id: "southern-nevada",
    name: "Golden Retriever Rescue Southern Nevada",
    homeState: "NV",
    states: ["NV", "UT"],
    area: "Southern Nevada. GRCA also lists Utah.",
    base: null,
    website: "https://grrsn.org/",
    verification: "verified",
    note: "GRCA’s table spells the name “Golden Retriever Resscue Southern Nevada.” The site title is Golden Retriever Rescue Southern Nevada. This page uses the site’s spelling.",
  },
  {
    id: "golden-treasures",
    name: "Golden Treasures Golden Retriever Rescue, Inc.",
    homeState: "OH",
    states: ["OH", "PA", "WV", "MI", "IN", "KY"],
    area: "Ohio. GRCA also lists Pennsylvania, West Virginia, Michigan, Indiana, and Kentucky.",
    base: "Bath, Ohio",
    website: "https://goldentreasuresrescue.org/",
    verification: "verified",
    note: "The site gives a mailing address in Bath, Ohio, and uses the name Golden Treasures Rescue. The other states are from GRCA’s list.",
  },
  {
    id: "rescue-resource",
    name: "Golden Retriever Rescue Resource, Inc.",
    homeState: "OH",
    states: ["OH", "IN", "MI"],
    area: "Ohio. GRCA also lists Indiana and Michigan.",
    base: null,
    website: "https://gr-rescue.org/",
    verification: "verified",
    note: "The page title says “Adopt A Golden Retriever” and “Golden Retriever Rescue Resource.”",
  },
  {
    id: "grcgla-rescue",
    name: "Golden Retriever Club of Greater Los Angeles Rescue",
    homeState: "CA",
    states: ["CA"],
    area: "Los Angeles, California, as GRCA lists it.",
    base: "Los Angeles, California",
    website: "https://www.grcglarescue.org/",
    verification: "verified",
    note: "The site says it is dedicated to the rescue, rehabilitation, and rehoming of abandoned and homeless Golden Retrievers.",
  },
  {
    id: "everglades-rescue",
    name: "Everglades Golden Retriever Rescue Inc.",
    homeState: "FL",
    states: ["FL"],
    area: "Southeast Florida. The site says from Vero Beach to Key West.",
    base: null,
    website: "https://www.egrr.org/",
    verification: "verified",
    note: "The site says the group is an all-volunteer nonprofit providing veterinary care, evaluation, and adoptive homes for Golden Retrievers.",
  },
  {
    id: "rockies",
    name: "Golden Retriever Rescue of the Rockies",
    homeState: "CO",
    states: ["CO", "UT", "SD", "IA", "TX", "NM", "WY"],
    area: "Colorado. GRCA also lists Utah, South Dakota, Iowa, Texas, New Mexico, and Wyoming.",
    base: "Arvada, Colorado",
    website: "https://www.goldenrescue.com/",
    verification: "verified",
    note: "The about page says the home base is Phoebe’s Place in Arvada, and that dogs are there or, rarely, in a foster home in metro Denver. The other states are GRCA’s list. The about page that loaded did not restate them.",
  },
  {
    id: "touch-of-grace",
    name: "A Touch of Grace Golden Retriever Rescue of NE Oklahoma",
    homeState: "OK",
    states: ["OK"],
    area: "Northeastern Oklahoma.",
    base: null,
    website: "https://www.facebook.com/ATGGoldens/",
    verification: "verified",
    note: "GRCA lists a Facebook page as the website, not a separate site. The Facebook page title is the rescue’s name. This row links to that page.",
  },
  {
    id: "grreat",
    name: "Golden Retriever Rescue Education and Training, Inc. (GRREAT)",
    homeState: "MD",
    states: ["MD", "VA", "DC", "DE", "PA", "WV"],
    area: "Maryland. GRCA also lists Virginia, the District of Columbia, Delaware, Pennsylvania, and West Virginia.",
    base: null,
    website: "https://grreat.org/",
    verification: "verified",
    note: null,
  },
  {
    id: "atlanta",
    name: "Golden Retriever Rescue of Atlanta",
    homeState: "GA",
    states: ["GA", "AL", "NC", "SC"],
    area: "Georgia. GRCA also lists Alabama, North Carolina, and South Carolina.",
    base: "Atlanta, Georgia",
    website: "https://www.grra.com/",
    verification: "verified",
    note: "The site says it rescues and rehomes Golden Retrievers and Labrador Retrievers. It is still the Golden Retriever rescue GRCA lists.",
  },
  {
    id: "nebraska",
    name: "Golden Retriever Rescue in Nebraska, Inc. (GRRIN)",
    homeState: "NE",
    states: ["NE", "IA", "MO", "KS"],
    area: "Nebraska. GRCA also lists Iowa, Missouri, and Kansas.",
    base: null,
    website: "https://grrin.org/",
    verification: "verified",
    note: null,
  },
  {
    id: "delaware-valley",
    name: "Delaware Valley Golden Retriever Rescue, Inc.",
    homeState: "PA",
    states: ["PA", "NJ", "MD", "NY", "DE"],
    area: "Pennsylvania. GRCA also lists New Jersey, Maryland, New York, and Delaware.",
    base: null,
    website: "https://dvgrr.org/",
    verification: "verified",
    note: null,
  },
  {
    id: "michigan",
    name: "Golden Retriever Rescue of Michigan",
    homeState: "MI",
    states: ["MI", "OH", "WI", "IN"],
    area: "Michigan. GRCA also lists Ohio, Wisconsin, and Indiana.",
    base: null,
    website: "https://www.grrom.com/",
    verification: "verified",
    note: null,
  },
  {
    id: "as-good-as-gold",
    name: "As Good as Gold — Golden Retriever Rescue of Illinois",
    homeState: "IL",
    states: ["IL", "WI", "IA", "MO", "IN"],
    area: "Illinois. GRCA also lists Wisconsin, Iowa, Missouri, and Indiana.",
    base: null,
    website: "https://www.asgoodasgold.org/",
    verification: "verified",
    note: null,
  },
  {
    id: "grin",
    name: "Golden Retrievers in Need Rescue Service, Inc. (GRIN)",
    homeState: "OH",
    states: ["OH", "PA"],
    area: "Northeastern Ohio. GRCA also lists western Pennsylvania.",
    base: null,
    website: "https://www.grinrescue.org/",
    verification: "verified",
    note: "The site says GRIN is a volunteer-run rescue for Golden Retrievers and Golden mixes.",
  },
  {
    id: "arizona-golden-rescue",
    name: "Arizona Golden Rescue",
    homeState: "AZ",
    states: ["AZ"],
    area: "Arizona.",
    base: null,
    website: "https://www.arizonagoldenrescue.org/",
    verification: "verified",
    note: "This is a different group from Rescue A Golden of Arizona. The site says it rescues displaced Golden Retrievers and mostly-Golden mixes.",
  },
  {
    id: "seva-grreat",
    name: "Southeastern Virginia Golden Retriever Rescue, Education and Training, Inc. (SEVA GRREAT)",
    homeState: "VA",
    states: ["VA"],
    area: "Virginia.",
    base: "Yorktown, Virginia",
    website: "https://www.adoptagolden.com/",
    verification: "verified",
    note: "The site gives a mailing address in Yorktown and says the group rescues abandoned and unwanted Golden Retrievers. A service-area page is linked from the site. This directory does not restate a boundary the homepage did not spell out.",
  },
  {
    id: "north-texas",
    name: "Golden Retriever Rescue of North Texas",
    homeState: "TX",
    states: ["TX"],
    area: "Texas. The site presents itself as a Dallas–Fort Worth rescue.",
    base: "Dallas–Fort Worth, Texas",
    website: "https://www.goldenretrievers.org/",
    verification: "verified",
    note: null,
  },
  {
    id: "great-ne-florida",
    name: "G.R.E.A.T. Rescue of NE Florida, Inc.",
    homeState: "FL",
    states: ["FL", "GA"],
    area: "Northeast Florida and southeast Georgia. The site states that service area. GRCA also lists southeast Georgia.",
    base: "Jacksonville, Florida",
    website: "https://www.greatrescue.org/",
    verification: "verified",
    note: "The site says G.R.E.A.T. (Golden Retriever Emergency Assistance Team) is a volunteer Golden Retriever rescue, and gives a mailing address in Jacksonville.",
  },
];

export type CanadaRescue = {
  id: string;
  name: string;
  area: string;
  base: string;
  website: string;
  note: string;
};

export const canadaRescues: readonly CanadaRescue[] = [
  {
    id: "golden-rescue-canada",
    name: "Golden Rescue (The Canadian Golden Retriever Adoption Service)",
    area: "The site says it has found homes for Golden Retrievers throughout Canada.",
    base: "Barrie, Ontario",
    website: "https://goldenrescue.ca/",
    note: "Not on the GRCA CARE list. Included because the group’s own site describes a Golden Retriever rescue that has worked since 1990 and places dogs throughout Canada. The mailing address on the site is in Barrie. This page does not reprint the phone number or email.",
  },
];

export const rescueFaqs = [
  {
    question: "How do I find a Golden Retriever rescue in my state?",
    answer:
      "Use the state list on this page. A group appears under its home state and under every other state GRCA lists for it, or under the states its own site names. Open the group’s website for the current dogs and the application. This page is a directory, not an application.",
  },
  {
    question: "Does a listing here mean Golden Chronicle endorses the rescue?",
    answer:
      "No. The United States names come from the Golden Retriever Club of America’s CARE list of rescues that meet GRCA’s published affiliation criteria. Golden Chronicle checked that each linked site was a Golden Retriever rescue, or marked the site unreachable. A listing is information, not an endorsement, a placement service, or a promise about a particular dog.",
  },
  {
    question: "Why is a rescue still listed if its website did not load?",
    answer:
      "GRCA still lists it. Those rows stay, with the words “Listed by GRCA, site unreachable,” so a dead website is not mistaken for a confirmed one and is not quietly dropped.",
  },
  {
    question: "How does adopting from a Golden rescue usually work?",
    answer:
      "The rescues on this list describe some mix of the same steps: read their process, apply, answer questions about your home, and meet a dog who has often been living with a foster family. Many say they provide veterinary care before adoption and that the dog can come back if the match is wrong. The exact steps, fees, and which dogs they take are on each rescue’s site. They are not the same everywhere.",
  },
] as const;

export function rescueVerificationLabel(rescue: RescueListing) {
  return rescue.verification === "verified" ? "Verified on own site" : "Listed by GRCA, site unreachable";
}

export function rescuesInState(code: StateCode) {
  return rescues.filter((rescue) => rescue.states.includes(code));
}

export function rescueCounts() {
  const verified = rescues.filter((rescue) => rescue.verification === "verified").length;
  const unreachable = rescues.filter((rescue) => rescue.verification === "unreachable").length;
  return { total: rescues.length, verified, unreachable, canada: canadaRescues.length };
}
