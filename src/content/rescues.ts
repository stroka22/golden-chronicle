import type { Source } from "@/content/types";
import { usStates, type StateCode } from "@/content/us-states";
import { canadianProvinces } from "@/content/canada";
import type { DirectoryCard, DirectorySection } from "@/content/directory-types";
import { isProvinceCode, isStateCode, regionKind, regionName, type RegionCode } from "@/content/regions";
import type { RescueDraft, RescueListing, RescueSource } from "@/content/rescue-types";
import { independentRescues } from "@/content/rescues-independent";
import { nearestStates, stateNeighbors } from "@/content/state-neighbors";

export type { RescueListing, RescueSource };

/**
 * Golden Retriever rescues.
 * The first set is the GRCA CARE table
 * (https://grca.org/find-a-golden/care-grca-committee-to-assist-rescue-efforts/),
 * which the page labels “Revised 09/09/2026”.
 * Each of those sites was opened on 2026-12-07.
 * Groups in rescues-independent.ts were opened on their own sites on 2026-12-08
 * and were not taken from that table.
 * No phone numbers, personal names, or street addresses are stored here.
 */
export const rescuesPath = "/golden-retriever-rescues";
export const rescuesTitle = "Golden Retriever Rescues by State";
export const rescuesChecked = "2026-12-08";
export const grcaRescuesChecked = "2026-12-07";
export const rescuesDescription =
  "Golden Retriever rescues by state and Canadian province. GRCA CARE groups were checked on December 7, 2026. Additional groups were checked on their own sites on December 8, 2026. Informational, not an endorsement.";

export const grcaCareSource = {
  title: "CARE: GRCA Committee to Assist Rescue Efforts",
  publisher: "Golden Retriever Club of America",
  url: "https://grca.org/find-a-golden/care-grca-committee-to-assist-rescue-efforts/",
} as const satisfies Source;

export const grccWantAGoldenSource = {
  title: "Want a Golden?",
  publisher: "Golden Retriever Club of Canada",
  url: "https://grcc.net/want-a-golden/",
} as const satisfies Source;

const grcaRescueDrafts: readonly RescueDraft[] = [
  {
    id: "wags",
    name: "With A Golden Spirit, Inc.",
    websiteUrl: "http://wagsrescue.homestead.com/",
    homeState: "PA",
    alsoServes: [],
    areaServed: "Southwestern Pennsylvania. GRCA lists the home state as Pennsylvania.",
    base: null,
    verification: "verified_on_own_site",
    note: "The group’s site describes WAGS Golden Retriever Rescue in southwestern Pennsylvania.",
  },
  {
    id: "love-a-golden",
    name: "Love a Golden Rescue",
    websiteUrl: "https://loveagolden.com/",
    homeState: "MO",
    alsoServes: ["KS"],
    areaServed: "Missouri, and eastern Kansas.",
    base: null,
    verification: "verified_on_own_site",
    note: null,
  },
  {
    id: "ragom",
    name: "Retrieve a Golden of the Midwest",
    websiteUrl: "https://www.ragom.org/",
    homeState: "MN",
    alsoServes: ["IA", "ND", "SD", "WI"],
    areaServed: "Minnesota, Iowa, North Dakota, South Dakota, and Wisconsin. GRCA lists those states. The site names western Wisconsin.",
    base: "Minnetonka, Minnesota",
    verification: "verified_on_own_site",
    note: "The site publishes a Minnetonka street address. This directory records the city only.",
  },
  {
    id: "rag-arizona",
    name: "Rescue A Golden of Arizona",
    websiteUrl: "https://golden-retriever.org/",
    homeState: "AZ",
    alsoServes: [],
    areaServed: "Arizona.",
    base: null,
    verification: "verified_on_own_site",
    note: null,
  },
  {
    id: "scgrr",
    name: "Southern California Golden Retriever Rescue",
    websiteUrl: "https://scgrrescue.org/",
    homeState: "CA",
    alsoServes: [],
    areaServed: "Southern California.",
    base: null,
    verification: "verified_on_own_site",
    note: "The site describes foster placement and adoption of Golden Retrievers.",
  },
  {
    id: "triad",
    name: "Triad Golden Retriever Rescue",
    websiteUrl: "https://www.tgrr.org/",
    homeState: "NC",
    alsoServes: ["VA", "TN", "SC"],
    areaServed: "North Carolina, and also Virginia, Tennessee, and South Carolina.",
    base: null,
    verification: "verified_on_own_site",
    note: null,
  },
  {
    id: "montana-precious-gold",
    name: "Montana's Precious Gold Golden Retriever Rescue",
    websiteUrl: "http://www.mtgrr.com/",
    homeState: "MT",
    alsoServes: ["WY", "SD", "ND", "ID"],
    areaServed: "Montana, and also Wyoming, South Dakota, North Dakota, and Idaho.",
    base: null,
    verification: "verified_on_own_site",
    note: null,
  },
  {
    id: "homeward-bound",
    name: "Homeward Bound Golden Retriever Rescue & Sanctuary, Inc.",
    websiteUrl: "https://homewardboundgoldens.org/",
    homeState: "CA",
    alsoServes: ["NV"],
    areaServed: "California. GRCA also lists Reno, Nevada.",
    base: null,
    verification: "verified_on_own_site",
    note: null,
  },
  {
    id: "grrh",
    name: "Golden Retriever Rescue of Houston",
    websiteUrl: "https://www.grrh.org/",
    homeState: "TX",
    alsoServes: [],
    areaServed: "Houston, Texas.",
    base: "Houston, Texas",
    verification: "verified_on_own_site",
    note: "GRCA lists the home area as Houston, Texas. The site is the group’s adoption site.",
  },
  {
    id: "golden-beginnings",
    name: "Golden Beginnings Golden Retriever Rescue",
    websiteUrl: "https://gbgrr.org/",
    homeState: "TX",
    alsoServes: [],
    areaServed: "Houston, Texas.",
    base: "Houston, Texas",
    verification: "verified_on_own_site",
    note: "The site title says Golden Retriever rescue in Houston, Texas. GRCA lists the same home area.",
  },
  {
    id: "grrmf",
    name: "Golden Retriever Rescue of Mid Florida, Inc.",
    websiteUrl: "https://www.grrmf.org/",
    homeState: "FL",
    alsoServes: [],
    areaServed: "Mid-Florida.",
    base: null,
    verification: "verified_on_own_site",
    note: null,
  },
  {
    id: "agn",
    name: "Middle TN Golden Retriever Rescue (Adopt a Golden Nashville)",
    websiteUrl: "https://www.adoptagoldennashville.org/",
    homeState: "TN",
    alsoServes: ["KY", "AL"],
    areaServed: "Nashville, Tennessee. GRCA also lists southern Kentucky and northern Alabama.",
    base: "Nashville, Tennessee",
    verification: "verified_on_own_site",
    note: "GRCA’s table uses the legal name Middle TN Golden Retriever Rescue DBA Adopt A Golden Nashville. The site uses Adopt a Golden Nashville and describes Golden Retriever rescue.",
  },
  {
    id: "sagrr",
    name: "Southern Arizona Golden Retriever Rescue",
    websiteUrl: "https://www.southern-az-golden-retriever-rescue.org/",
    homeState: "AZ",
    alsoServes: [],
    areaServed: "Southern Arizona.",
    base: null,
    verification: "verified_on_own_site",
    note: "GRCA lists www.sagrr.org, which redirected to this address.",
  },
  {
    id: "gold-ribbon",
    name: "Gold Ribbon Rescue",
    websiteUrl: "https://grr-tx.com/",
    homeState: "TX",
    alsoServes: [],
    areaServed: "Central Texas.",
    base: null,
    verification: "verified_on_own_site",
    note: "The site describes rescue and adoption of Goldens. GRCA lists the home area as central Texas.",
  },
  {
    id: "grrinj",
    name: "Golden Re-Triever Rescue Inc. of New Jersey",
    websiteUrl: "https://grrinj.org/",
    homeState: "NJ",
    alsoServes: [],
    areaServed: "New Jersey.",
    base: null,
    verification: "verified_on_own_site",
    note: null,
  },
  {
    id: "grroiowa",
    name: "Golden Retriever Rescue of Iowa",
    websiteUrl: "https://grroiowa.org/",
    homeState: "IA",
    alsoServes: [],
    areaServed: "Iowa.",
    base: null,
    verification: "verified_on_own_site",
    note: null,
  },
  {
    id: "golden-bond",
    name: "Golden Bond Rescue of Oregon",
    websiteUrl: "https://goldenbondrescue.org/",
    homeState: "OR",
    alsoServes: ["WA"],
    areaServed: "Oregon and Washington. The site says Oregon and the Pacific Northwest.",
    base: null,
    verification: "verified_on_own_site",
    note: "GRCA lists www.goldenbondrescue.com. That host did not serve the rescue’s pages. goldenbondrescue.org did, and its description names Golden Bond Retriever Rescue for Golden Retrievers and retriever mixes.",
  },
  {
    id: "ngrr",
    name: "Norcal Golden Retriever Rescue",
    websiteUrl: "https://ngrr.org/",
    homeState: "CA",
    alsoServes: ["NV"],
    areaServed: "Northern California and Nevada.",
    base: null,
    verification: "verified_on_own_site",
    note: null,
  },
  {
    id: "sunshine",
    name: "Sunshine Golden Retriever Rescue",
    websiteUrl: "https://sunshinegoldenrescue.com/index.html",
    homeState: "CT",
    alsoServes: ["ME", "MA", "NY", "NJ", "NH", "VT"],
    areaServed:
      "Connecticut, Maine, Massachusetts, eastern New York, New Jersey, New Hampshire, and Vermont. GRCA’s table says Connecticut and the Northeast US. The list above is from the group’s about page.",
    base: null,
    verification: "verified_on_own_site",
    note: "The site says it places Golden Retrievers, Golden mixes, and other retriever mixes.",
  },
  {
    id: "idaho",
    name: "Idaho Golden Retriever Rescue",
    websiteUrl: "https://www.idahogoldenretrieverrescue.org/",
    homeState: "ID",
    alsoServes: ["UT", "MT", "NV", "WY", "OR", "WA"],
    areaServed: "Idaho, and also Utah, Montana, Nevada, Wyoming, Oregon, and Washington.",
    base: null,
    verification: "verified_on_own_site",
    note: null,
  },
  {
    id: "south-florida",
    name: "Golden Rescue South Florida",
    websiteUrl: "https://www.goldenrescuesouthflorida.com/",
    homeState: "FL",
    alsoServes: [],
    areaServed: "Southern Florida.",
    base: null,
    verification: "verified_on_own_site",
    note: "The site lists adoptable dogs and describes Golden Retrievers in its adoption pages. GRCA lists the home area as southern Florida.",
  },
  {
    id: "grateful-goldens",
    name: "Grateful Goldens Rescue of the Low Country",
    websiteUrl: "https://www.ggrlc.org/",
    homeState: "SC",
    alsoServes: [],
    areaServed: "South Carolina’s Low Country.",
    base: null,
    verification: "verified_on_own_site",
    note: "The site describes itself as a Golden Retriever rescue placing Goldens and Golden mixes.",
  },
  {
    id: "grand-strand",
    name: "Grand Strand Golden Retriever Rescue",
    websiteUrl: "https://grandstrandgrr.org/",
    homeState: "SC",
    alsoServes: ["NC"],
    areaServed: "South Carolina, and also North Carolina. The site describes rescue and rehoming around Myrtle Beach.",
    base: "Myrtle Beach, South Carolina",
    verification: "verified_on_own_site",
    note: null,
  },
  {
    id: "grrand",
    name: "Golden Retriever Rescue & Adoption of Needy Dogs",
    websiteUrl: "https://grrand.org/",
    homeState: "KY",
    alsoServes: ["OH", "IN"],
    areaServed: "Kentucky, and also Ohio and Indiana.",
    base: null,
    verification: "verified_on_own_site",
    note: null,
  },
  {
    id: "grrswf",
    name: "Golden Retriever Rescue of Southwest Florida",
    websiteUrl: "https://grrswf.org/",
    homeState: "FL",
    alsoServes: [],
    areaServed: "Central and southwest Florida.",
    base: null,
    verification: "verified_on_own_site",
    note: null,
  },
  {
    id: "grrsn",
    name: "Golden Retriever Rescue Southern Nevada",
    websiteUrl: "https://grrsn.org/",
    homeState: "NV",
    alsoServes: ["UT"],
    areaServed: "Southern Nevada and Utah.",
    base: null,
    verification: "verified_on_own_site",
    note: "GRCA’s table spells the name “Golden Retriever Resscue Southern Nevada.” The group’s site uses Rescue.",
  },
  {
    id: "golden-treasures",
    name: "Golden Treasures Golden Retriever Rescue",
    websiteUrl: "https://goldentreasuresrescue.org/wp/",
    homeState: "OH",
    alsoServes: ["PA", "WV", "MI", "IN", "KY"],
    areaServed: "Ohio, and also Pennsylvania, West Virginia, Michigan, Indiana, and Kentucky.",
    base: "Bath, Ohio",
    verification: "verified_on_own_site",
    note: "The site states a Bath, Ohio mailing address. This directory records the city only.",
  },
  {
    id: "grrr",
    name: "Golden Retriever Rescue Resource",
    websiteUrl: "https://gr-rescue.org/wp/",
    homeState: "OH",
    alsoServes: ["IN", "MI"],
    areaServed: "Ohio, and also Indiana and Michigan.",
    base: null,
    verification: "verified_on_own_site",
    note: "GRCA lists the name as Golden Retriever Rescue Resource, Inc.",
  },
  {
    id: "grcgla-rescue",
    name: "Golden Retriever Club of Greater Los Angeles Rescue",
    websiteUrl: "https://www.grcglarescue.org/",
    homeState: "CA",
    alsoServes: [],
    areaServed: "Los Angeles, Orange, Riverside, San Bernardino, San Diego, and Ventura Counties.",
    base: "Los Angeles, California",
    verification: "verified_on_own_site",
    note: "The site says the group rescues Golden Retrievers and also helps other dogs. It lists a Los Angeles post office box. GRCA’s home area is Los Angeles, California.",
  },
  {
    id: "egrr",
    name: "Everglades Golden Retriever Rescue",
    websiteUrl: "https://www.egrr.org/",
    homeState: "FL",
    alsoServes: [],
    areaServed: "Southeast Florida.",
    base: null,
    verification: "verified_on_own_site",
    note: null,
  },
  {
    id: "rockies",
    name: "Golden Retriever Rescue of the Rockies",
    websiteUrl: "https://www.goldenrescue.com/",
    homeState: "CO",
    alsoServes: ["UT", "SD", "IA", "TX", "NM", "WY"],
    areaServed: "Colorado, and also Utah, South Dakota, Iowa, Texas, New Mexico, and Wyoming.",
    base: null,
    verification: "verified_on_own_site",
    note: null,
  },
  {
    id: "touch-of-grace",
    name: "A Touch of Grace Golden Retriever Rescue of NE Oklahoma",
    websiteUrl: "https://www.facebook.com/ATGGoldens/",
    homeState: "OK",
    alsoServes: [],
    areaServed: "Northeastern Oklahoma.",
    base: null,
    verification: "verified_on_own_site",
    note: "GRCA links this Facebook page rather than a separate website. The page name matches the rescue.",
  },
  {
    id: "grreat",
    name: "Golden Retriever Rescue Education and Training",
    websiteUrl: "https://www.grreat.org/",
    homeState: "MD",
    alsoServes: ["VA", "DC", "DE", "PA", "WV"],
    areaServed: "Maryland, and also Virginia, the District of Columbia, Delaware, Pennsylvania, and West Virginia.",
    base: null,
    verification: "verified_on_own_site",
    note: "The site uses the name GRREAT. GRCA lists Golden Retriever Rescue Education and Training, Inc.",
  },
  {
    id: "grra",
    name: "Golden Retriever Rescue of Atlanta",
    websiteUrl: "https://www.grra.com/",
    homeState: "GA",
    alsoServes: ["AL", "NC", "SC"],
    areaServed: "Georgia, and also Alabama, North Carolina, and South Carolina.",
    base: null,
    verification: "verified_on_own_site",
    note: "The site’s description says the group rehomes Golden Retrievers and Labrador Retrievers.",
  },
  {
    id: "grrin",
    name: "Golden Retriever Rescue in Nebraska",
    websiteUrl: "https://grrin.org/",
    homeState: "NE",
    alsoServes: ["IA", "MO", "KS"],
    areaServed: "Nebraska, and also Iowa, Missouri, and Kansas.",
    base: null,
    verification: "verified_on_own_site",
    note: null,
  },
  {
    id: "dvgrr",
    name: "Delaware Valley Golden Retriever Rescue",
    websiteUrl: "https://dvgrr.org/",
    homeState: "PA",
    alsoServes: ["NJ", "MD", "NY", "DE"],
    areaServed: "Pennsylvania, and also New Jersey, Maryland, New York, and Delaware.",
    base: null,
    verification: "verified_on_own_site",
    note: null,
  },
  {
    id: "grrom",
    name: "Golden Retriever Rescue of Michigan",
    websiteUrl: "https://www.grrom.com/",
    homeState: "MI",
    alsoServes: ["OH", "WI", "IN"],
    areaServed: "Michigan, and also Ohio, Wisconsin, and Indiana.",
    base: null,
    verification: "verified_on_own_site",
    note: null,
  },
  {
    id: "as-good-as-gold",
    name: "As Good as Gold — Golden Retriever Rescue of Illinois",
    websiteUrl: "https://www.asgoodasgold.org/",
    homeState: "IL",
    alsoServes: ["WI", "IA", "MO", "IN"],
    areaServed: "Illinois, and also Wisconsin, Iowa, Missouri, and Indiana.",
    base: null,
    verification: "verified_on_own_site",
    note: null,
  },
  {
    id: "grin",
    name: "Golden Retrievers in Need Rescue Service",
    websiteUrl: "https://www.grinrescue.org/",
    homeState: "OH",
    alsoServes: ["PA"],
    areaServed: "Northeastern Ohio and western Pennsylvania.",
    base: null,
    verification: "verified_on_own_site",
    note: null,
  },
  {
    id: "arizona-golden-rescue",
    name: "Arizona Golden Rescue",
    websiteUrl: "https://www.arizonagoldenrescue.org/",
    homeState: "AZ",
    alsoServes: [],
    areaServed: "Arizona.",
    base: null,
    verification: "verified_on_own_site",
    note: "This is a separate Arizona group from Rescue A Golden of Arizona and from Southern Arizona Golden Retriever Rescue. GRCA lists all three.",
  },
  {
    id: "seva",
    name: "Southeastern Virginia Golden Retriever Rescue, Education and Training",
    websiteUrl: "https://www.adoptagolden.com/",
    homeState: "VA",
    alsoServes: [],
    areaServed: "Southeastern Virginia.",
    base: "Yorktown, Virginia",
    verification: "verified_on_own_site",
    note: "The site, which uses the name SEVA GRREAT, lists a Yorktown mailing address and describes Golden Retriever rescue. This directory records the city only.",
  },
  {
    id: "grrnt",
    name: "Golden Retriever Rescue of North Texas",
    websiteUrl: "https://www.goldenretrievers.org/",
    homeState: "TX",
    alsoServes: [],
    areaServed: "North Texas.",
    base: "Dallas–Fort Worth, Texas",
    verification: "verified_on_own_site",
    note: "The site title says Golden Retriever rescue in Dallas–Fort Worth.",
  },
  {
    id: "great-ne-florida",
    name: "G.R.E.A.T. Rescue of NE Florida",
    websiteUrl: "https://www.greatrescue.org/",
    homeState: "FL",
    alsoServes: ["GA"],
    areaServed: "Northeast Florida and southeast Georgia.",
    base: "Jacksonville, Florida",
    verification: "verified_on_own_site",
    note: "The site says G.R.E.A.T. means Golden Retriever Emergency Assistance Team and lists a Jacksonville mailing address. This directory records the city only.",
  },
];

export const rescues: readonly RescueListing[] = [
  ...grcaRescueDrafts.map((rescue) => ({
    ...rescue,
    source: "grca-care" as const,
    checked: grcaRescuesChecked,
  })),
  ...independentRescues,
];

const checkedLabel = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export function rescueSourceLabel(rescue: RescueListing) {
  const when = checkedLabel.format(new Date(`${rescue.checked}T00:00:00Z`));
  if (rescue.verification === "listed_by_grca_site_unreachable") {
    return `GRCA CARE list. The group’s site could not be opened on ${when}.`;
  }
  if (rescue.source === "grca-care") return `GRCA CARE list. Site checked ${when}.`;
  return `Independently verified, checked ${when}. Not on the GRCA CARE list.`;
}

export function rescuePlace(rescue: RescueListing) {
  return rescue.base ?? regionName(rescue.homeState);
}

export function rescueServesLabel(rescue: RescueListing, viewedCode: RegionCode) {
  const place = rescuePlace(rescue);
  const kind = regionKind(viewedCode);
  const noun = kind === "province" ? "province" : "state";
  return `Serves this ${noun}, based in ${place}`;
}

function toCard(rescue: RescueListing, viewedCode: RegionCode, placement: DirectoryCard["placement"], placementLabel: string | null): DirectoryCard {
  return {
    id: rescue.id,
    name: rescue.name,
    area: rescue.areaServed,
    base: placement === "based-here" ? rescue.base : null,
    href: rescue.websiteUrl,
    linkLabel: "Visit site",
    note: [rescueSourceLabel(rescue), rescue.note].filter(Boolean).join(" "),
    placement,
    placementLabel,
  };
}

function rescuesTouching(code: RegionCode) {
  return rescues
    .filter((rescue) => rescue.homeState === code || rescue.alsoServes.includes(code))
    .sort((a, b) => {
      const aHome = a.homeState === code ? 0 : 1;
      const bHome = b.homeState === code ? 0 : 1;
      if (aHome !== bHome) return aHome - bHome;
      return a.name.localeCompare(b.name, "en");
    });
}

export function rescueCardsFor(code: RegionCode): DirectoryCard[] {
  return rescuesTouching(code).map((rescue) =>
    toCard(
      rescue,
      code,
      rescue.homeState === code ? "based-here" : "also-serves",
      rescue.homeState === code ? null : rescueServesLabel(rescue, code),
    ),
  );
}

export type CoverageLevel = "based" | "served" | "none";

export function stateCoverage(code: StateCode): CoverageLevel {
  const here = rescues.filter((rescue) => rescue.homeState === code || rescue.alsoServes.includes(code));
  if (here.some((rescue) => rescue.homeState === code)) return "based";
  if (here.length > 0) return "served";
  return "none";
}

export const stateCoverageByCode: Record<StateCode, CoverageLevel> = Object.fromEntries(
  usStates.map((state) => [state.code, stateCoverage(state.code)]),
) as Record<StateCode, CoverageLevel>;

export function neighborFallback(code: StateCode): { heading: string; cards: DirectoryCard[] } | null {
  if (stateCoverage(code) !== "none") return null;
  const neighbors = stateNeighbors[code];
  const nearest = neighbors.length > 0 ? neighbors : (nearestStates[code] ?? []);
  const nearbyWord = neighbors.length > 0 ? "neighboring" : "nearest";
  const cards = nearest.flatMap((neighbor) =>
    rescues
      .filter((rescue) => rescue.homeState === neighbor)
      .sort((a, b) => a.name.localeCompare(b.name, "en"))
      .map((rescue) =>
        toCard(rescue, code, "also-serves", `Based in a ${nearbyWord} state, ${rescuePlace(rescue)}`),
      ),
  );
  return {
    heading:
      neighbors.length > 0
        ? `No group in this directory is based in ${regionName(code)} or says it serves ${regionName(code)}. These groups are based in neighboring states.`
        : `No group in this directory is based in ${regionName(code)} or says it serves ${regionName(code)}. These groups are based in the nearest state in this directory.`,
    cards,
  };
}

export function parseRescueRegion(value: string | undefined) {
  if (!value) return null;
  const code = value.trim().toUpperCase();
  if (isStateCode(code) || isProvinceCode(code)) return code;
  return null;
}

function sectionsFor(regions: readonly { code: RegionCode; name: string }[], idPrefix: string): DirectorySection[] {
  return regions.flatMap((region) => {
    const cards = rescueCardsFor(region.code);
    if (cards.length === 0) return [];
    return [{ id: `${idPrefix}-${region.code.toLowerCase()}`, label: region.name, cards }];
  });
}

export function rescueSections(): DirectorySection[] {
  return [...sectionsFor(usStates, "state"), ...sectionsFor(canadianProvinces, "province")];
}

export function canadaRescueSections(): DirectorySection[] {
  return sectionsFor(canadianProvinces, "province");
}

export function statesWithoutRescues() {
  return usStates.filter((state) => stateCoverage(state.code) === "none").map((state) => state.name);
}

export function statesWithoutBasedRescue() {
  return usStates.filter((state) => !rescues.some((rescue) => rescue.homeState === state.code)).map((state) => state.name);
}

export function rescuesBasedIn(code: RegionCode) {
  return rescues.filter((rescue) => rescue.homeState === code).length;
}

export const rescueVerifiedCount = rescues.filter((rescue) => rescue.verification === "verified_on_own_site").length;
export const rescueUnreachableCount = rescues.length - rescueVerifiedCount;
export const grcaRescueCount = rescues.filter((rescue) => rescue.source === "grca-care").length;
export const independentRescueCount = rescues.filter((rescue) => rescue.source === "independently-verified").length;
export const canadianRescueCount = rescues.filter((rescue) => isProvinceCode(rescue.homeState)).length;

export const rescueStateCounts = usStates
  .map((state) => ({
    code: state.code,
    name: state.name,
    basedHere: rescues.filter((rescue) => rescue.homeState === state.code).length,
    alsoServes: rescues.filter((rescue) => rescue.alsoServes.includes(state.code)).length,
  }))
  .filter((state) => state.basedHere + state.alsoServes > 0);
