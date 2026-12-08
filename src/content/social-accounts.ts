import { formatIsoDate } from "@/lib/dates";

export function formatCountDate(iso: string) {
  const [year, month, day] = iso.slice(0, 10).split("-").map(Number);
  if (!year || !month || !day) return iso;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

/**
 * Public Golden Retriever social accounts for /most-followed-golden-retrievers.
 * Refresh this file from a new research pass. Counts are copied from that pass;
 * countDisplay is the figure the source showed, including platform rounding.
 *
 * Last checked: 2026-12-07.
 *
 * avatarUrl is a hotlinked image from that account's own platform.
 * YouTube URLs are the channel image_src avatar. X URLs are the profile image on the public profile page.
 * Facebook uses the page's graph picture address, which stays put while the CDN link behind it expires.
 * TikTok and Instagram had only expiring CDN links, so those avatarUrl fields are null.
 *
 * Left out on purpose (not rendered):
 * - The Moriarty Family (@imbluethesiberian): husky-led, not mainly Golden Retrievers.
 * - Drake the Pupstar, TikTok and Instagram (@drakethepupstar): the bio does not name the breed, and neither the name nor the recorded description shows Golden Retrievers.
 * - Leo Says No (YouTube @LeoSaysNo and TikTok @leosaysno): this site’s own channel.
 * - "Golden Retriever Dog Life / Dixie" and "Bailey and Chester/Charlie (Rolf Kubitschek)": those names could not be verified. Dixie, Daisy & Woody is a separate channel and is listed under its own name.
 * - Charlie the Golden (@charlie_the_golden18): no current count.
 * - Golden Retriever Club of America on Instagram (@golden_retriever_news): the handle came from a search summary only, and there is no count.
 * - Salt Lake Goldens is included. The account name says Goldens. The description quotes a bio that does not name the breed.
 */

export const socialAccountsPath = "/most-followed-golden-retrievers";

export const socialAccountsTitle = "The Most-Followed Golden Retrievers on Social Media";

export const socialAccountsLastChecked = "2026-12-07";

export const socialAccountsCheckedLabel = formatIsoDate(socialAccountsLastChecked);

export const socialAccountsAsOfLabel = formatCountDate(socialAccountsLastChecked);

export const socialAccountsDescription = `Ranked Golden Retriever accounts on YouTube, TikTok, Instagram, Facebook, and X, plus breed clubs and rescues. Counts checked ${socialAccountsCheckedLabel}.`;

export const feedspotGoldenList = {
  label: "Feedspot’s Golden Retriever Instagram list",
  url: "https://influencers.feedspot.com/golden_retriever_instagram_influencers/",
  updated: "2026-11-23",
} as const;

export const tuckerMemorial = {
  heading: "Tucker & Todd",
  before: "In memory of Tucker. Tucker died on September 2, 2026, per the",
  sourceLabel: "Straits Times (September 6, 2026)",
  sourceUrl:
    "https://www.straitstimes.com/life/tucker-the-internets-beloved-golden-retriever-dies-after-battling-cancer",
  after: "The accounts remain active and feature his son Todd.",
} as const;

export type SocialPlatformId = "youtube" | "tiktok" | "instagram" | "facebook" | "x";

export type CountType = "subscribers" | "followers";

export type SocialVerification = "verified_direct" | "verified_via_tracker" | "reported_by_tracker";

export type SocialAccount = {
  id: string;
  platform: SocialPlatformId;
  accountName: string;
  dogNames: readonly string[];
  owner: string | null;
  handle: string;
  /** Same id links this account to other platforms for one creator. Null for clubs and rescues. */
  creatorId: string | null;
  profileUrl: string;
  /** Hotlinked avatar from that account's own platform. Null when no stable image was found. */
  avatarUrl: string | null;
  count: number;
  countDisplay: string;
  countType: CountType;
  sourceUrl: string | null;
  sourceType: string;
  verification: SocialVerification;
  asOf: string;
  description: string;
  isOrganization: boolean;
  caveat: string | null;
  memorial: "tucker" | null;
};

export const creatorPlatforms: readonly {
  id: SocialPlatformId;
  title: string;
  summary: string;
}[] = [
  {
    id: "youtube",
    title: "YouTube",
    summary: "Subscriber counts read from each channel page.",
  },
  {
    id: "tiktok",
    title: "TikTok",
    summary: "Follower counts read from each profile page.",
  },
  {
    id: "instagram",
    title: "Instagram",
    summary:
      "Instagram did not return counts directly. “Via tracker” is a DolphinRadar count. “Reported” is a rounded figure from Feedspot.",
  },
  {
    id: "facebook",
    title: "Facebook",
    summary:
      "Follower counts for individual dogs and creators, read from Facebook’s public Page Plugin.",
  },
  {
    id: "x",
    title: "X",
    summary: "Follower counts read from the X API.",
  },
];

export const organizationSection = {
  id: "organizations",
  title: "Breed organizations and rescues",
  summary:
    "Facebook follower counts for the Golden Retriever Club of America and for Golden Retriever rescues. These pages are separate from the creator accounts.",
} as const;

export const socialAccounts: readonly SocialAccount[] = [
  {
    "id": "youtube:tuckerbudzyn",
    "creatorId": "tuckerbudzyn",
    "platform": "youtube",
    "accountName": "Tucker Budzyn",
    "dogNames": [
      "Tucker",
      "Todd"
    ],
    "owner": "Courtney Budzyn",
    "handle": "@TuckerBudzyn",
    "profileUrl": "https://www.youtube.com/@TuckerBudzyn",
    "avatarUrl": "https://yt3.googleusercontent.com/ytc/AIdro_l-vq31JD7UtRq9TdxFldVuuBr1hGbEr1_XKRU-7B2InlE=s176-c-k-c0x00ffffff-no-rj",
    "count": 5970000,
    "countDisplay": "5.97M",
    "countType": "subscribers",
    "sourceUrl": "https://www.youtube.com/@TuckerBudzyn",
    "sourceType": "youtube_channel_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Golden Retriever father-and-son channel (Tucker and Todd).",
    "isOrganization": false,
    "caveat": null,
    "memorial": "tucker"
  },
  {
    "id": "youtube:aguyandagolden",
    "creatorId": "aguyandagolden",
    "platform": "youtube",
    "accountName": "AGuyAndAGolden",
    "dogNames": [
      "Teddy",
      "Archie",
      "Ruby"
    ],
    "owner": null,
    "handle": "@aguyandagolden",
    "profileUrl": "https://www.youtube.com/@aguyandagolden",
    "avatarUrl": "https://yt3.googleusercontent.com/wJmu17wZhycqIqGG3DwpRWGLV9p_yCsQXL2Bt6W0r-uXrKs5ZZwTYKwN7dyLegp5ZsWNxrL9Hw=s176-c-k-c0x00ffffff-no-rj",
    "count": 5490000,
    "countDisplay": "5.49M",
    "countType": "subscribers",
    "sourceUrl": "https://www.youtube.com/@aguyandagolden",
    "sourceType": "youtube_channel_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Comedy and feel-good dog videos.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "youtube:daisyandpoppyyt",
    "creatorId": "youtube:daisyandpoppyyt",
    "platform": "youtube",
    "accountName": "Daisy and Poppy",
    "dogNames": [
      "Daisy",
      "Poppy"
    ],
    "owner": null,
    "handle": "@DaisyAndPoppyYT",
    "profileUrl": "https://www.youtube.com/@DaisyAndPoppyYT",
    "avatarUrl": "https://yt3.googleusercontent.com/qeM7z6NMJMG5Pq8o8ISHO4G_Y7DmHXtYcM6elMZFgLp1QRVgEwlYjckDwyNb2qirbVfK2RqYHOc=s176-c-k-c0x00ffffff-no-rj",
    "count": 3740000,
    "countDisplay": "3.74M",
    "countType": "subscribers",
    "sourceUrl": "https://www.youtube.com/@DaisyAndPoppyYT",
    "sourceType": "youtube_channel_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Channel presented by two Golden Retriever sisters.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "youtube:elliegoldenlife",
    "creatorId": "elliegoldenlife",
    "platform": "youtube",
    "accountName": "Ellie Golden Life",
    "dogNames": [
      "Ellie",
      "Emma"
    ],
    "owner": "Kevin",
    "handle": "@EllieGoldenLife",
    "profileUrl": "https://www.youtube.com/@EllieGoldenLife",
    "avatarUrl": "https://yt3.googleusercontent.com/PmWiUoCSQTpw9y-zxuafA4g1ltE4UIEUjeKlRcYCitnFjL3lbV0YufaGFlK8R9NHRIU7-Ybc=s176-c-k-c0x00ffffff-no-rj",
    "count": 3620000,
    "countDisplay": "3.62M",
    "countType": "subscribers",
    "sourceUrl": "https://www.youtube.com/@EllieGoldenLife",
    "sourceType": "youtube_channel_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Kevin and his two Goldens, Ellie and Emma, in Washington, D.C.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "youtube:peanutgoldenretriever",
    "creatorId": "youtube:peanutgoldenretriever",
    "platform": "youtube",
    "accountName": "PeaNut Golden Retriever",
    "dogNames": [
      "PeaNut"
    ],
    "owner": "Abhishek Kumar",
    "handle": "@peanutgoldenretriever",
    "profileUrl": "https://www.youtube.com/@peanutgoldenretriever",
    "avatarUrl": "https://yt3.googleusercontent.com/UxiZ71AsRBWPj4DaewGERJHY4tczagVllFu0xc38ivJsxfC8yy_uxjR3W9zga0xnxdEtdMG7=s176-c-k-c0x00ffffff-no-rj",
    "count": 1200000,
    "countDisplay": "1.2M",
    "countType": "subscribers",
    "sourceUrl": "https://www.youtube.com/@peanutgoldenretriever",
    "sourceType": "youtube_channel_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "India-based creator and his Golden, PeaNut.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "youtube:adventuringwithnala",
    "creatorId": "adventuringwithnala",
    "platform": "youtube",
    "accountName": "Adventuring With Nala",
    "dogNames": [
      "Nala"
    ],
    "owner": "Chris",
    "handle": "@AdventuringWithNala",
    "profileUrl": "https://www.youtube.com/@AdventuringWithNala",
    "avatarUrl": "https://yt3.googleusercontent.com/GOB2eB-O1Ip-QEIsS58Gi4gW7wOyMdn-VAoPHgY0eRDDVXhK_w0mH_joYyGh3nxkbo3lj89MhA=s176-c-k-c0x00ffffff-no-rj",
    "count": 1140000,
    "countDisplay": "1.14M",
    "countType": "subscribers",
    "sourceUrl": "https://www.youtube.com/@AdventuringWithNala",
    "sourceType": "youtube_channel_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Chris and his Golden Nala; outdoor adventures in Utah.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "youtube:marleynyc",
    "creatorId": "marleynyc",
    "platform": "youtube",
    "accountName": "MARLEY NYC",
    "dogNames": [
      "Marley"
    ],
    "owner": "Gary (trainer, per channel description)",
    "handle": "@MARLEYNYC",
    "profileUrl": "https://www.youtube.com/@MARLEYNYC",
    "avatarUrl": "https://yt3.googleusercontent.com/ytc/AIdro_lEEY0ewJkS2KSeZu44bHsMnC7DPl2EWW8Ain2jagEJE5M=s176-c-k-c0x00ffffff-no-rj",
    "count": 1060000,
    "countDisplay": "1.06M",
    "countType": "subscribers",
    "sourceUrl": "https://www.youtube.com/@MARLEYNYC",
    "sourceType": "youtube_channel_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Marley, a Golden trained as a medical-response service dog, NYC.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "youtube:thegoldenkobefamily",
    "creatorId": "youtube:thegoldenkobefamily",
    "platform": "youtube",
    "accountName": "The Golden Kobe Family",
    "dogNames": [
      "Kobe",
      "Moki (Doberman)"
    ],
    "owner": null,
    "handle": "@thegoldenkobefamily",
    "profileUrl": "https://www.youtube.com/@thegoldenkobefamily",
    "avatarUrl": "https://yt3.googleusercontent.com/pm2JrdookUovqsFxxqMnbhSooKT57BeGLHgNVby1jhC-LbyiORYjJ1oZjy6wq4Sg6HY_pdMTPg=s176-c-k-c0x00ffffff-no-rj",
    "count": 896000,
    "countDisplay": "896K",
    "countType": "subscribers",
    "sourceUrl": "https://www.youtube.com/@thegoldenkobefamily",
    "sourceType": "youtube_channel_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Rescue-focused channel with Golden Kobe and Doberman Moki.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "youtube:funnydogbailey",
    "creatorId": "youtube:funnydogbailey",
    "platform": "youtube",
    "accountName": "Funny Dog Bailey",
    "dogNames": [
      "Bailey",
      "Mia"
    ],
    "owner": null,
    "handle": "@FunnyDogBailey",
    "profileUrl": "https://www.youtube.com/@FunnyDogBailey",
    "avatarUrl": "https://yt3.googleusercontent.com/ytc/AIdro_ngViPS-MlqkdDz9o5h71WQlpM7f01N88L6KSLkrjbF5zw=s176-c-k-c0x00ffffff-no-rj",
    "count": 803000,
    "countDisplay": "803K",
    "countType": "subscribers",
    "sourceUrl": "https://www.youtube.com/@FunnyDogBailey",
    "sourceType": "youtube_channel_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Golden Bailey (born Jan 17, 2018) and companion Mia.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "youtube:bubblesthegoldenretriever",
    "creatorId": "youtube:bubblesthegoldenretriever",
    "platform": "youtube",
    "accountName": "Bubbles The Golden Retriever",
    "dogNames": [
      "Bubbles"
    ],
    "owner": null,
    "handle": "@bubblesthegoldenretriever",
    "profileUrl": "https://www.youtube.com/@bubblesthegoldenretriever",
    "avatarUrl": "https://yt3.googleusercontent.com/DG68SOX7UCsOhwdff5fgzzvIDJkA_8OGbrWgG-JczTDMR_HvEZhkg1pPPZk_KF62Vm5lsdI0=s176-c-k-c0x00ffffff-no-rj",
    "count": 731000,
    "countDisplay": "731K",
    "countType": "subscribers",
    "sourceUrl": "https://www.youtube.com/@bubblesthegoldenretriever",
    "sourceType": "youtube_channel_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Golden Bubbles; prank and everyday videos.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "youtube:goldenretrieverbuddy",
    "creatorId": "youtube:goldenretrieverbuddy",
    "platform": "youtube",
    "accountName": "Golden Retriever Buddy",
    "dogNames": [
      "Buddy"
    ],
    "owner": null,
    "handle": "@GoldenRetrieverBuddy",
    "profileUrl": "https://www.youtube.com/@GoldenRetrieverBuddy",
    "avatarUrl": "https://yt3.googleusercontent.com/2083FEyq3bNIzvc0aKtLrMAcSRXbbYvSVcRD-a85V6ShiJuLawE5fSccp7hTDMgWMoN2pM14_Q=s176-c-k-c0x00ffffff-no-rj",
    "count": 710000,
    "countDisplay": "710K",
    "countType": "subscribers",
    "sourceUrl": "https://www.youtube.com/@GoldenRetrieverBuddy",
    "sourceType": "youtube_channel_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Golden Retriever and kitten videos (per video titles).",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "youtube:daisythegoldiee",
    "creatorId": "daisy-maple",
    "platform": "youtube",
    "accountName": "Daisy & Maple",
    "dogNames": [
      "Daisy",
      "Maple"
    ],
    "owner": null,
    "handle": "@daisythegoldiee",
    "profileUrl": "https://www.youtube.com/@daisythegoldiee",
    "avatarUrl": "https://yt3.googleusercontent.com/aFtp4YTMONevntaSZHsdxjN7yBfuG_WOsqxYCyRECyn5FNyK3xTYcyXf6Vwi1I7dy8OMqY9wcks=s176-c-k-c0x00ffffff-no-rj",
    "count": 694000,
    "countDisplay": "694K",
    "countType": "subscribers",
    "sourceUrl": "https://www.youtube.com/@daisythegoldiee",
    "sourceType": "youtube_channel_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Golden Retriever sisters Daisy and Maple.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "youtube:thisisbailey",
    "creatorId": "youtube:thisisbailey",
    "platform": "youtube",
    "accountName": "This is Bailey",
    "dogNames": [
      "Bailey"
    ],
    "owner": null,
    "handle": "@ThisisBailey",
    "profileUrl": "https://www.youtube.com/@ThisisBailey",
    "avatarUrl": "https://yt3.googleusercontent.com/ytc/AIdro_ncQIojQNN148fbTQ0T6Z7pZYgLD6aB9YPc24GtYv0oHf0=s176-c-k-c0x00ffffff-no-rj",
    "count": 600000,
    "countDisplay": "600K",
    "countType": "subscribers",
    "sourceUrl": "https://www.youtube.com/@ThisisBailey",
    "sourceType": "youtube_channel_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Cream Golden Bailey (born Jan 17, 2018).",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "youtube:supercooper",
    "creatorId": "youtube:supercooper",
    "platform": "youtube",
    "accountName": "SuperCooper",
    "dogNames": [
      "Cooper"
    ],
    "owner": null,
    "handle": "@SuperCooper",
    "profileUrl": "https://www.youtube.com/@SuperCooper",
    "avatarUrl": "https://yt3.googleusercontent.com/ytc/AIdro_nQV1RyhxJk4GeEVzOJEo_xX3TGc-nr-RJuTkXs-zNb4w=s176-c-k-c0x00ffffff-no-rj",
    "count": 569000,
    "countDisplay": "569K",
    "countType": "subscribers",
    "sourceUrl": "https://www.youtube.com/@SuperCooper",
    "sourceType": "youtube_channel_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Channel about Cooper.",
    "isOrganization": false,
    "caveat": "The channel description does not name the breed. Famous Birthdays and Rover describe Cooper as a Golden Retriever.",
    "memorial": null
  },
  {
    "id": "youtube:rileythegoldenretriever",
    "creatorId": "youtube:rileythegoldenretriever",
    "platform": "youtube",
    "accountName": "Riley the Golden Retriever",
    "dogNames": [
      "Riley",
      "Twyla",
      "Bear"
    ],
    "owner": null,
    "handle": "@rileythegoldenretriever",
    "profileUrl": "https://www.youtube.com/@rileythegoldenretriever",
    "avatarUrl": "https://yt3.googleusercontent.com/gf5tJOc0g6WoHD480QNYYGB4lk_YrSdxSPkzeWly11-GGgfpr_khtevdtCP-fTbhbVWaPUg_pqU=s176-c-k-c0x00ffffff-no-rj",
    "count": 441000,
    "countDisplay": "441K",
    "countType": "subscribers",
    "sourceUrl": "https://www.youtube.com/@rileythegoldenretriever",
    "sourceType": "youtube_channel_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Family life with three Goldens.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "youtube:leofucarev",
    "creatorId": "youtube:leofucarev",
    "platform": "youtube",
    "accountName": "Leo Fucarev",
    "dogNames": [
      "Leo",
      "Nala",
      "Tiger (German Shepherd)"
    ],
    "owner": "Laura (per Famous Birthdays)",
    "handle": "@leofucarev",
    "profileUrl": "https://www.youtube.com/@leofucarev",
    "avatarUrl": "https://yt3.googleusercontent.com/K025i0JzKOKNvArPG12WRS3hMCIqKnOWrC851ojDfGMLWg0cViV3SZ7eQ1UiYO-6PxSrbepH=s176-c-k-c0x00ffffff-no-rj",
    "count": 381000,
    "countDisplay": "381K",
    "countType": "subscribers",
    "sourceUrl": "https://www.youtube.com/@leofucarev",
    "sourceType": "youtube_channel_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Two Goldens and a German Shepherd; videos voiced from Leo's view.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "youtube:lifeofsterlingnewton",
    "creatorId": "sterling-newton",
    "platform": "youtube",
    "accountName": "Life of Sterling Newton",
    "dogNames": [
      "Sterling",
      "Colin"
    ],
    "owner": null,
    "handle": "@LifeofSterlingNewton",
    "profileUrl": "https://www.youtube.com/@LifeofSterlingNewton",
    "avatarUrl": "https://yt3.googleusercontent.com/ytc/AIdro_n2XcX6DPvVJFVrSBrXFP3EKi1XOtiGSYPA7caxATw6UQI=s176-c-k-c0x00ffffff-no-rj",
    "count": 283000,
    "countDisplay": "283K",
    "countType": "subscribers",
    "sourceUrl": "https://www.youtube.com/@LifeofSterlingNewton",
    "sourceType": "youtube_channel_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Golden Sterling Newton and younger brother Colin.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "youtube:charliethegolden18",
    "creatorId": "charlie-the-golden-18",
    "platform": "youtube",
    "accountName": "Charlie The Golden 18",
    "dogNames": [
      "Charlie",
      "siblings"
    ],
    "owner": "Alicia and Stan Dixon (per thehappygolden.com, 2022)",
    "handle": "@CharlieTheGolden18",
    "profileUrl": "https://www.youtube.com/@CharlieTheGolden18",
    "avatarUrl": "https://yt3.googleusercontent.com/ytc/AIdro_lfaEb-f71R5D_6OcdlpTseHOo3kH1fjGy-sazxIlkYb9T2=s176-c-k-c0x00ffffff-no-rj",
    "count": 118000,
    "countDisplay": "118K",
    "countType": "subscribers",
    "sourceUrl": "https://www.youtube.com/@CharlieTheGolden18",
    "sourceType": "youtube_channel_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Ohio Golden Charlie and siblings.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "youtube:dixiedaisywoody",
    "creatorId": "youtube:dixiedaisywoody",
    "platform": "youtube",
    "accountName": "Dixie, Daisy & Woody",
    "dogNames": [
      "Dixie",
      "Daisy",
      "Woody (husky mix)"
    ],
    "owner": "Nok",
    "handle": "@DixieDaisyWoody",
    "profileUrl": "https://www.youtube.com/@DixieDaisyWoody",
    "avatarUrl": "https://yt3.googleusercontent.com/D3nJYtkU0hqX6u7YMVEho8muqyYspvaltUulDgM-QFIe_hHNHQigbiqOj1sf6RvpUh4PUC4uczY=s176-c-k-c0x00ffffff-no-rj",
    "count": 116000,
    "countDisplay": "116K",
    "countType": "subscribers",
    "sourceUrl": "https://www.youtube.com/@DixieDaisyWoody",
    "sourceType": "youtube_channel_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Two Goldens (Dixie, Daisy) and a rescue husky mix; Texas.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "youtube:mauithegoldenpup",
    "creatorId": "youtube:mauithegoldenpup",
    "platform": "youtube",
    "accountName": "Mauithegoldenpup",
    "dogNames": [
      "Maui"
    ],
    "owner": null,
    "handle": "@Mauithegoldenpup",
    "profileUrl": "https://www.youtube.com/@Mauithegoldenpup",
    "avatarUrl": "https://yt3.googleusercontent.com/6FOqSM7_0a1Qy9Rwt3WYz48iIfeoCTMQQ09o2j2rSztnnopVCHYFqQPZ0M6YDyBxxYEyVhZxKQ=s176-c-k-c0x00ffffff-no-rj",
    "count": 101000,
    "countDisplay": "101K",
    "countType": "subscribers",
    "sourceUrl": "https://www.youtube.com/@Mauithegoldenpup",
    "sourceType": "youtube_channel_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Comedy videos with Golden Maui.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "tiktok:tuckerbudzyn",
    "creatorId": "tuckerbudzyn",
    "platform": "tiktok",
    "accountName": "Tucker Budzyn",
    "dogNames": [
      "Tucker",
      "Todd"
    ],
    "owner": "Courtney Budzyn",
    "handle": "@tuckerbudzyn",
    "profileUrl": "https://www.tiktok.com/@tuckerbudzyn",
    "avatarUrl": null,
    "count": 11900000,
    "countDisplay": "11.9M",
    "countType": "followers",
    "sourceUrl": "https://www.tiktok.com/@tuckerbudzyn",
    "sourceType": "tiktok_profile_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Tucker and his son Todd (verified account).",
    "isOrganization": false,
    "caveat": null,
    "memorial": "tucker"
  },
  {
    "id": "tiktok:aguyandagolden",
    "creatorId": "aguyandagolden",
    "platform": "tiktok",
    "accountName": "AGuyandAGolden",
    "dogNames": [
      "Teddy"
    ],
    "owner": null,
    "handle": "@aguyandagolden",
    "profileUrl": "https://www.tiktok.com/@aguyandagolden",
    "avatarUrl": null,
    "count": 9500000,
    "countDisplay": "9.5M",
    "countType": "followers",
    "sourceUrl": "https://www.tiktok.com/@aguyandagolden",
    "sourceType": "tiktok_profile_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Dog comedy; Greenville, SC (verified).",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "tiktok:elliegoldenlife",
    "creatorId": "elliegoldenlife",
    "platform": "tiktok",
    "accountName": "Golden Retriever Life",
    "dogNames": [
      "Ellie",
      "Emma"
    ],
    "owner": "Kevin",
    "handle": "@elliegoldenlife",
    "profileUrl": "https://www.tiktok.com/@elliegoldenlife",
    "avatarUrl": null,
    "count": 8000000,
    "countDisplay": "8M",
    "countType": "followers",
    "sourceUrl": "https://www.tiktok.com/@elliegoldenlife",
    "sourceType": "tiktok_profile_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Kevin, Ellie and Emma; Washington, D.C. (verified).",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "tiktok:adventuringwithnala",
    "creatorId": "adventuringwithnala",
    "platform": "tiktok",
    "accountName": "adventuringwithnala",
    "dogNames": [
      "Nala"
    ],
    "owner": "Chris",
    "handle": "@adventuringwithnala",
    "profileUrl": "https://www.tiktok.com/@adventuringwithnala",
    "avatarUrl": null,
    "count": 7800000,
    "countDisplay": "7.8M",
    "countType": "followers",
    "sourceUrl": "https://www.tiktok.com/@adventuringwithnala",
    "sourceType": "tiktok_profile_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Chris and Nala; 'Home of the Nala stomps'.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "tiktok:ladyandtheblues",
    "creatorId": "ladyandtheblues",
    "platform": "tiktok",
    "accountName": "Ladyandtheblues",
    "dogNames": [
      "Lady"
    ],
    "owner": null,
    "handle": "@ladyandtheblues",
    "profileUrl": "https://www.tiktok.com/@ladyandtheblues",
    "avatarUrl": null,
    "count": 2400000,
    "countDisplay": "2.4M",
    "countType": "followers",
    "sourceUrl": "https://www.tiktok.com/@ladyandtheblues",
    "sourceType": "tiktok_profile_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Lady the Golden Retriever and family.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "tiktok:saltlake.goldens",
    "creatorId": "tiktok:saltlake.goldens",
    "platform": "tiktok",
    "accountName": "Salt Lake Goldens",
    "dogNames": [],
    "owner": null,
    "handle": "@saltlake.goldens",
    "profileUrl": "https://www.tiktok.com/@saltlake.goldens",
    "avatarUrl": null,
    "count": 2400000,
    "countDisplay": "2.4M",
    "countType": "followers",
    "sourceUrl": "https://www.tiktok.com/@saltlake.goldens",
    "sourceType": "tiktok_profile_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Golden-named account; bio 'May your day glitter with gold!'.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "tiktok:marleynyc",
    "creatorId": "marleynyc",
    "platform": "tiktok",
    "accountName": "MARLEY NYC",
    "dogNames": [
      "Marley"
    ],
    "owner": null,
    "handle": "@marleynyc",
    "profileUrl": "https://www.tiktok.com/@marleynyc",
    "avatarUrl": null,
    "count": 2000000,
    "countDisplay": "2M",
    "countType": "followers",
    "sourceUrl": "https://www.tiktok.com/@marleynyc",
    "sourceType": "tiktok_profile_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Medical-response dog who 'thinks he's human'; Golden per its YouTube description.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "tiktok:gamjamypotato",
    "creatorId": "gamja-chip",
    "platform": "tiktok",
    "accountName": "Gamja🥔 and Chip",
    "dogNames": [
      "Gamja",
      "Chip"
    ],
    "owner": null,
    "handle": "@gamjamypotato",
    "profileUrl": "https://www.tiktok.com/@gamjamypotato",
    "avatarUrl": null,
    "count": 1900000,
    "countDisplay": "1.9M",
    "countType": "followers",
    "sourceUrl": "https://www.tiktok.com/@gamjamypotato",
    "sourceType": "tiktok_profile_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Sweet & Smart Golden Retriever siblings.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "tiktok:agoldennamedkevin",
    "creatorId": "agoldennamedkevin",
    "platform": "tiktok",
    "accountName": "A Golden Named Kevin",
    "dogNames": [
      "Kevin"
    ],
    "owner": null,
    "handle": "@agoldennamedkevin",
    "profileUrl": "https://www.tiktok.com/@agoldennamedkevin",
    "avatarUrl": null,
    "count": 1700000,
    "countDisplay": "1.7M",
    "countType": "followers",
    "sourceUrl": "https://www.tiktok.com/@agoldennamedkevin",
    "sourceType": "tiktok_profile_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Golden named Kevin ('lil' Kev').",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "tiktok:chasin_chester",
    "creatorId": "chase-chester",
    "platform": "tiktok",
    "accountName": "Chase n Chester",
    "dogNames": [
      "Chester",
      "Chase"
    ],
    "owner": null,
    "handle": "@chasin_chester",
    "profileUrl": "https://www.tiktok.com/@chasin_chester",
    "avatarUrl": null,
    "count": 1200000,
    "countDisplay": "1.2M",
    "countType": "followers",
    "sourceUrl": "https://www.tiktok.com/@chasin_chester",
    "sourceType": "tiktok_profile_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Golden father and son in SoCal.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "tiktok:daisythegoldiee",
    "creatorId": "daisy-maple",
    "platform": "tiktok",
    "accountName": "Daisy & Maple the Goldens",
    "dogNames": [
      "Daisy",
      "Maple"
    ],
    "owner": null,
    "handle": "@daisythegoldiee",
    "profileUrl": "https://www.tiktok.com/@daisythegoldiee",
    "avatarUrl": null,
    "count": 1200000,
    "countDisplay": "1.2M",
    "countType": "followers",
    "sourceUrl": "https://www.tiktok.com/@daisythegoldiee",
    "sourceType": "tiktok_profile_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Golden sisters Daisy and Maple.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "tiktok:goldengirl_xena",
    "creatorId": "xena-finn",
    "platform": "tiktok",
    "accountName": "goldengirl_xena",
    "dogNames": [
      "Xena",
      "Finn"
    ],
    "owner": null,
    "handle": "@goldengirl_xena",
    "profileUrl": "https://www.tiktok.com/@goldengirl_xena",
    "avatarUrl": null,
    "count": 889900,
    "countDisplay": "889.9K",
    "countType": "followers",
    "sourceUrl": "https://www.tiktok.com/@goldengirl_xena",
    "sourceType": "tiktok_profile_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Golden Retriever siblings Xena and Finn.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "tiktok:goldenretriever_luna",
    "creatorId": "tiktok:goldenretriever_luna",
    "platform": "tiktok",
    "accountName": "lunas_golden_life",
    "dogNames": [
      "Luna",
      "Lenny"
    ],
    "owner": null,
    "handle": "@goldenretriever_luna",
    "profileUrl": "https://www.tiktok.com/@goldenretriever_luna",
    "avatarUrl": null,
    "count": 681400,
    "countDisplay": "681.4K",
    "countType": "followers",
    "sourceUrl": "https://www.tiktok.com/@goldenretriever_luna",
    "sourceType": "tiktok_profile_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Golden antics with Luna and Lenny.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "tiktok:eltonthegoldenretriever",
    "creatorId": "tiktok:eltonthegoldenretriever",
    "platform": "tiktok",
    "accountName": "Elton The Golden Retriever",
    "dogNames": [
      "Elton"
    ],
    "owner": null,
    "handle": "@eltonthegoldenretriever",
    "profileUrl": "https://www.tiktok.com/@eltonthegoldenretriever",
    "avatarUrl": null,
    "count": 546700,
    "countDisplay": "546.7K",
    "countType": "followers",
    "sourceUrl": "https://www.tiktok.com/@eltonthegoldenretriever",
    "sourceType": "tiktok_profile_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Golden Elton; supports Happy Paws Puppy Rescue.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "tiktok:goldengirlpacha",
    "creatorId": "pacha",
    "platform": "tiktok",
    "accountName": "Pacha and Bucket the Goldens",
    "dogNames": [
      "Pacha",
      "Bucket"
    ],
    "owner": null,
    "handle": "@goldengirlpacha",
    "profileUrl": "https://www.tiktok.com/@goldengirlpacha",
    "avatarUrl": null,
    "count": 375500,
    "countDisplay": "375.5K",
    "countType": "followers",
    "sourceUrl": "https://www.tiktok.com/@goldengirlpacha",
    "sourceType": "tiktok_profile_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Pet comedy and lifestyle with two Goldens.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "tiktok:hugoandursula",
    "creatorId": "hugo-ursula",
    "platform": "tiktok",
    "accountName": "Ursula",
    "dogNames": [
      "Hugo",
      "Huxley",
      "Henrietta"
    ],
    "owner": "Ursula",
    "handle": "@hugoandursula",
    "profileUrl": "https://www.tiktok.com/@hugoandursula",
    "avatarUrl": null,
    "count": 218300,
    "countDisplay": "218.3K",
    "countType": "followers",
    "sourceUrl": "https://www.tiktok.com/@hugoandursula",
    "sourceType": "tiktok_profile_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Ursula and her Goldens.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "tiktok:goldenchilidog",
    "creatorId": "chili",
    "platform": "tiktok",
    "accountName": "Chili Dog",
    "dogNames": [
      "Chili",
      "Stevie"
    ],
    "owner": "Gailin",
    "handle": "@goldenchilidog",
    "profileUrl": "https://www.tiktok.com/@goldenchilidog",
    "avatarUrl": null,
    "count": 201300,
    "countDisplay": "201.3K",
    "countType": "followers",
    "sourceUrl": "https://www.tiktok.com/@goldenchilidog",
    "sourceType": "tiktok_profile_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "NJ lake life with Golden Chili.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "tiktok:wreckitcooper",
    "creatorId": "tiktok:wreckitcooper",
    "platform": "tiktok",
    "accountName": "Cooper The Goldie",
    "dogNames": [
      "Cooper"
    ],
    "owner": null,
    "handle": "@wreckitcooper",
    "profileUrl": "https://www.tiktok.com/@wreckitcooper",
    "avatarUrl": null,
    "count": 151800,
    "countDisplay": "151.8K",
    "countType": "followers",
    "sourceUrl": "https://www.tiktok.com/@wreckitcooper",
    "sourceType": "tiktok_profile_page",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Singapore-based Golden Cooper.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "instagram:aguyandagoldenn",
    "creatorId": "aguyandagolden",
    "platform": "instagram",
    "accountName": "AGuyandAGolden",
    "dogNames": [
      "Teddy",
      "Archie",
      "Ruby"
    ],
    "owner": null,
    "handle": "@aguyandagoldenn",
    "profileUrl": "https://www.instagram.com/aguyandagoldenn/",
    "avatarUrl": null,
    "count": 5696527,
    "countDisplay": "5,696,527",
    "countType": "followers",
    "sourceUrl": "https://www.dolphinradar.com/instagram/aguyandagoldenn",
    "sourceType": "third_party_tracker",
    "verification": "verified_via_tracker",
    "asOf": "2026-12-08 (top daily row on DolphinRadar, likely a UTC date); fetched 2026-12-07 ~8:40 PM ET",
    "description": "Dog comedy; Teddy, Archie, Ruby.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "instagram:adventuringwithnala",
    "creatorId": "adventuringwithnala",
    "platform": "instagram",
    "accountName": "Chris & Nala",
    "dogNames": [
      "Nala"
    ],
    "owner": null,
    "handle": "@adventuringwithnala",
    "profileUrl": "https://www.instagram.com/adventuringwithnala/",
    "avatarUrl": null,
    "count": 4652409,
    "countDisplay": "4,652,409",
    "countType": "followers",
    "sourceUrl": "https://www.dolphinradar.com/instagram/adventuringwithnala",
    "sourceType": "third_party_tracker",
    "verification": "verified_via_tracker",
    "asOf": "2026-12-08 (top daily row on DolphinRadar, likely a UTC date); fetched 2026-12-07 ~8:40 PM ET",
    "description": "Chris and Golden Nala.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "instagram:tuckerbudzyn",
    "creatorId": "tuckerbudzyn",
    "platform": "instagram",
    "accountName": "TUCKER | The Golden Retriever",
    "dogNames": [
      "Tucker",
      "Todd"
    ],
    "owner": null,
    "handle": "@tuckerbudzyn",
    "profileUrl": "https://www.instagram.com/tuckerbudzyn/",
    "avatarUrl": null,
    "count": 4581971,
    "countDisplay": "4,581,971",
    "countType": "followers",
    "sourceUrl": "https://www.dolphinradar.com/instagram/tuckerbudzyn",
    "sourceType": "third_party_tracker",
    "verification": "verified_via_tracker",
    "asOf": "2026-12-08 (top daily row on DolphinRadar, likely a UTC date); fetched 2026-12-07 ~8:40 PM ET",
    "description": "Tucker and son Todd.",
    "isOrganization": false,
    "caveat": null,
    "memorial": "tucker"
  },
  {
    "id": "instagram:elliegoldenlife",
    "creatorId": "elliegoldenlife",
    "platform": "instagram",
    "accountName": "Golden Retriever Life",
    "dogNames": [
      "Ellie",
      "Emma"
    ],
    "owner": null,
    "handle": "@elliegoldenlife",
    "profileUrl": "https://www.instagram.com/elliegoldenlife/",
    "avatarUrl": null,
    "count": 3855635,
    "countDisplay": "3,855,635",
    "countType": "followers",
    "sourceUrl": "https://www.dolphinradar.com/instagram/elliegoldenlife",
    "sourceType": "third_party_tracker",
    "verification": "verified_via_tracker",
    "asOf": "2026-12-08 (top daily row on DolphinRadar, likely a UTC date); fetched 2026-12-07 ~8:40 PM ET",
    "description": "Kevin, Ellie and Emma.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "instagram:ladyandtheblues",
    "creatorId": "ladyandtheblues",
    "platform": "instagram",
    "accountName": "Lady",
    "dogNames": [
      "Lady"
    ],
    "owner": null,
    "handle": "@ladyandtheblues",
    "profileUrl": "https://www.instagram.com/ladyandtheblues/",
    "avatarUrl": null,
    "count": 1431453,
    "countDisplay": "1,431,453",
    "countType": "followers",
    "sourceUrl": "https://www.dolphinradar.com/instagram/ladyandtheblues",
    "sourceType": "third_party_tracker",
    "verification": "verified_via_tracker",
    "asOf": "2026-12-08 (top daily row on DolphinRadar, likely a UTC date); fetched 2026-12-07 ~8:40 PM ET",
    "description": "Golden Lady and family.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "instagram:wat.ki",
    "creatorId": "instagram:wat.ki",
    "platform": "instagram",
    "accountName": "Watson & Kiko (now Watson & Poet)",
    "dogNames": [
      "Watson",
      "Poet"
    ],
    "owner": null,
    "handle": "@wat.ki",
    "profileUrl": "https://www.instagram.com/wat.ki/",
    "avatarUrl": null,
    "count": 1000000,
    "countDisplay": "1M",
    "countType": "followers",
    "sourceUrl": "https://influencers.feedspot.com/golden_retriever_instagram_influencers/",
    "sourceType": "third_party_list",
    "verification": "reported_by_tracker",
    "asOf": "2026-11-23 (Feedspot 'Updated' date; page loaded 2026-12-07)",
    "description": "'The original Trust Fall Dog' account.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "instagram:maui_thegoldenpup",
    "creatorId": "instagram:maui_thegoldenpup",
    "platform": "instagram",
    "accountName": "Maui The Golden Pup",
    "dogNames": [
      "Maui",
      "Hugo"
    ],
    "owner": null,
    "handle": "@maui_thegoldenpup",
    "profileUrl": "https://www.instagram.com/maui_thegoldenpup/",
    "avatarUrl": null,
    "count": 955200,
    "countDisplay": "955.2K",
    "countType": "followers",
    "sourceUrl": "https://influencers.feedspot.com/golden_retriever_instagram_influencers/",
    "sourceType": "third_party_list",
    "verification": "reported_by_tracker",
    "asOf": "2026-11-23 (Feedspot 'Updated' date; page loaded 2026-12-07)",
    "description": "Newport Beach, CA; two Goldens and a corgi.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "instagram:sammythegolden247",
    "creatorId": "instagram:sammythegolden247",
    "platform": "instagram",
    "accountName": "Sammy & Charlie",
    "dogNames": [
      "Sammy",
      "Charlie"
    ],
    "owner": null,
    "handle": "@sammythegolden247",
    "profileUrl": "https://www.instagram.com/sammythegolden247/",
    "avatarUrl": null,
    "count": 636100,
    "countDisplay": "636.1K",
    "countType": "followers",
    "sourceUrl": "https://influencers.feedspot.com/golden_retriever_instagram_influencers/",
    "sourceType": "third_party_list",
    "verification": "reported_by_tracker",
    "asOf": "2026-11-23 (Feedspot 'Updated' date; page loaded 2026-12-07)",
    "description": "Arizona Golden duo.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "instagram:chasin_chester",
    "creatorId": "chase-chester",
    "platform": "instagram",
    "accountName": "Chase & Chester",
    "dogNames": [
      "Chester",
      "Chase"
    ],
    "owner": null,
    "handle": "@chasin_chester",
    "profileUrl": "https://www.instagram.com/chasin_chester/",
    "avatarUrl": null,
    "count": 599300,
    "countDisplay": "599.3K",
    "countType": "followers",
    "sourceUrl": "https://influencers.feedspot.com/golden_retriever_instagram_influencers/",
    "sourceType": "third_party_list",
    "verification": "reported_by_tracker",
    "asOf": "2026-11-23 (Feedspot 'Updated' date; page loaded 2026-12-07)",
    "description": "Golden father and son, SoCal.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "instagram:lizzie.bear",
    "creatorId": "instagram:lizzie.bear",
    "platform": "instagram",
    "accountName": "Lizzie & Ally",
    "dogNames": [
      "Ally",
      "Stevie"
    ],
    "owner": null,
    "handle": "@lizzie.bear",
    "profileUrl": "https://www.instagram.com/lizzie.bear/",
    "avatarUrl": null,
    "count": 564800,
    "countDisplay": "564.8K",
    "countType": "followers",
    "sourceUrl": "https://influencers.feedspot.com/golden_retriever_instagram_influencers/",
    "sourceType": "third_party_list",
    "verification": "reported_by_tracker",
    "asOf": "2026-11-23 (Feedspot 'Updated' date; page loaded 2026-12-07)",
    "description": "Senior dog and young sister.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "instagram:agoldennamedkevin",
    "creatorId": "agoldennamedkevin",
    "platform": "instagram",
    "accountName": "Kevin",
    "dogNames": [
      "Kevin"
    ],
    "owner": null,
    "handle": "@agoldennamedkevin",
    "profileUrl": "https://www.instagram.com/agoldennamedkevin/",
    "avatarUrl": null,
    "count": 491700,
    "countDisplay": "491.7K",
    "countType": "followers",
    "sourceUrl": "https://influencers.feedspot.com/golden_retriever_instagram_influencers/",
    "sourceType": "third_party_list",
    "verification": "reported_by_tracker",
    "asOf": "2026-11-23 (Feedspot 'Updated' date; page loaded 2026-12-07)",
    "description": "Tampa Golden named Kevin.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "instagram:goldenchilidog",
    "creatorId": "chili",
    "platform": "instagram",
    "accountName": "Chili",
    "dogNames": [
      "Chili",
      "Stevie"
    ],
    "owner": null,
    "handle": "@goldenchilidog",
    "profileUrl": "https://www.instagram.com/goldenchilidog/",
    "avatarUrl": null,
    "count": 472700,
    "countDisplay": "472.7K",
    "countType": "followers",
    "sourceUrl": "https://influencers.feedspot.com/golden_retriever_instagram_influencers/",
    "sourceType": "third_party_list",
    "verification": "reported_by_tracker",
    "asOf": "2026-11-23 (Feedspot 'Updated' date; page loaded 2026-12-07)",
    "description": "NJ lake life.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "instagram:hugoandursula",
    "creatorId": "hugo-ursula",
    "platform": "instagram",
    "accountName": "Ursula (Hugo, Huxley & Henrietta)",
    "dogNames": [
      "Hugo",
      "Huxley",
      "Henrietta"
    ],
    "owner": null,
    "handle": "@hugoandursula",
    "profileUrl": "https://www.instagram.com/hugoandursula/",
    "avatarUrl": null,
    "count": 440200,
    "countDisplay": "440.2K",
    "countType": "followers",
    "sourceUrl": "https://influencers.feedspot.com/golden_retriever_instagram_influencers/",
    "sourceType": "third_party_list",
    "verification": "reported_by_tracker",
    "asOf": "2026-11-23 (Feedspot 'Updated' date; page loaded 2026-12-07)",
    "description": "Ursula and three Goldens.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "instagram:gamjamypotato",
    "creatorId": "gamja-chip",
    "platform": "instagram",
    "accountName": "Gamja & Chip",
    "dogNames": [
      "Gamja",
      "Chip"
    ],
    "owner": null,
    "handle": "@gamjamypotato",
    "profileUrl": "https://www.instagram.com/gamjamypotato/",
    "avatarUrl": null,
    "count": 426000,
    "countDisplay": "426K",
    "countType": "followers",
    "sourceUrl": "https://influencers.feedspot.com/golden_retriever_instagram_influencers/",
    "sourceType": "third_party_list",
    "verification": "reported_by_tracker",
    "asOf": "2026-11-23 (Feedspot 'Updated' date; page loaded 2026-12-07)",
    "description": "California Golden duo.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "instagram:goldengirlpacha",
    "creatorId": "pacha",
    "platform": "instagram",
    "accountName": "Golden Girl Pacha",
    "dogNames": [
      "Pacha"
    ],
    "owner": null,
    "handle": "@goldengirlpacha",
    "profileUrl": "https://www.instagram.com/goldengirlpacha/",
    "avatarUrl": null,
    "count": 354600,
    "countDisplay": "354.6K",
    "countType": "followers",
    "sourceUrl": "https://influencers.feedspot.com/golden_retriever_instagram_influencers/",
    "sourceType": "third_party_list",
    "verification": "reported_by_tracker",
    "asOf": "2026-11-23 (Feedspot 'Updated' date; page loaded 2026-12-07)",
    "description": "Pet comedy and lifestyle.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "instagram:goldengirl_xena",
    "creatorId": "xena-finn",
    "platform": "instagram",
    "accountName": "Xena & Finn",
    "dogNames": [
      "Xena",
      "Finn"
    ],
    "owner": null,
    "handle": "@goldengirl_xena",
    "profileUrl": "https://www.instagram.com/goldengirl_xena/",
    "avatarUrl": null,
    "count": 333800,
    "countDisplay": "333.8K",
    "countType": "followers",
    "sourceUrl": "https://influencers.feedspot.com/golden_retriever_instagram_influencers/",
    "sourceType": "third_party_list",
    "verification": "reported_by_tracker",
    "asOf": "2026-11-23 (Feedspot 'Updated' date; page loaded 2026-12-07)",
    "description": "Golden siblings.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "instagram:oscarwonderpup",
    "creatorId": "instagram:oscarwonderpup",
    "platform": "instagram",
    "accountName": "Oscar Wonderpup",
    "dogNames": [
      "Oscar"
    ],
    "owner": null,
    "handle": "@oscarwonderpup",
    "profileUrl": "https://www.instagram.com/oscarwonderpup/",
    "avatarUrl": null,
    "count": 309200,
    "countDisplay": "309.2K",
    "countType": "followers",
    "sourceUrl": "https://influencers.feedspot.com/golden_retriever_instagram_influencers/",
    "sourceType": "third_party_list",
    "verification": "reported_by_tracker",
    "asOf": "2026-11-23 (Feedspot 'Updated' date; page loaded 2026-12-07)",
    "description": "India-based Golden.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "instagram:charlieandbodie",
    "creatorId": "instagram:charlieandbodie",
    "platform": "instagram",
    "accountName": "Charlie Bodie & Riggs",
    "dogNames": [
      "Charlie",
      "Bodie",
      "Riggs"
    ],
    "owner": null,
    "handle": "@charlieandbodie",
    "profileUrl": "https://www.instagram.com/charlieandbodie/",
    "avatarUrl": null,
    "count": 291000,
    "countDisplay": "291K",
    "countType": "followers",
    "sourceUrl": "https://influencers.feedspot.com/golden_retriever_instagram_influencers/",
    "sourceType": "third_party_list",
    "verification": "reported_by_tracker",
    "asOf": "2026-11-23 (Feedspot 'Updated' date; page loaded 2026-12-07)",
    "description": "Golden brothers.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "instagram:thatgoldendog",
    "creatorId": "instagram:thatgoldendog",
    "platform": "instagram",
    "accountName": "That Golden Dog",
    "dogNames": [],
    "owner": "Candice Sedighan",
    "handle": "@thatgoldendog",
    "profileUrl": "https://www.instagram.com/thatgoldendog/",
    "avatarUrl": null,
    "count": 290400,
    "countDisplay": "290.4K",
    "countType": "followers",
    "sourceUrl": "https://influencers.feedspot.com/golden_retriever_instagram_influencers/",
    "sourceType": "third_party_list",
    "verification": "reported_by_tracker",
    "asOf": "2026-11-23 (Feedspot 'Updated' date; page loaded 2026-12-07)",
    "description": "Dog photographer Candice Sedighan and her Golden.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "instagram:cooper.thegoldenboy",
    "creatorId": "instagram:cooper.thegoldenboy",
    "platform": "instagram",
    "accountName": "Cooper",
    "dogNames": [
      "Cooper"
    ],
    "owner": null,
    "handle": "@cooper.thegoldenboy",
    "profileUrl": "https://www.instagram.com/cooper.thegoldenboy/",
    "avatarUrl": null,
    "count": 145600,
    "countDisplay": "145.6K",
    "countType": "followers",
    "sourceUrl": "https://influencers.feedspot.com/golden_retriever_instagram_influencers/",
    "sourceType": "third_party_list",
    "verification": "reported_by_tracker",
    "asOf": "2026-11-23 (Feedspot 'Updated' date; page loaded 2026-12-07)",
    "description": "Dallas Golden; bio reads '2017-2026'.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "facebook:tuckerbudzyn",
    "creatorId": "tuckerbudzyn",
    "platform": "facebook",
    "accountName": "Tucker Budzyn",
    "dogNames": [
      "Tucker",
      "Todd"
    ],
    "owner": null,
    "handle": "tuckerbudzyn",
    "profileUrl": "https://www.facebook.com/tuckerbudzyn",
    "avatarUrl": "https://graph.facebook.com/tuckerbudzyn/picture?type=large",
    "count": 4960375,
    "countDisplay": "4,960,375",
    "countType": "followers",
    "sourceUrl": "https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Ftuckerbudzyn",
    "sourceType": "facebook_page_plugin",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Facebook Page for Tucker, Todd.",
    "isOrganization": false,
    "caveat": null,
    "memorial": "tucker"
  },
  {
    "id": "facebook:aguyandagolden",
    "creatorId": "aguyandagolden",
    "platform": "facebook",
    "accountName": "Aguyandagolden",
    "dogNames": [
      "Teddy"
    ],
    "owner": null,
    "handle": "aguyandagolden",
    "profileUrl": "https://www.facebook.com/aguyandagolden",
    "avatarUrl": "https://graph.facebook.com/aguyandagolden/picture?type=large",
    "count": 3800000,
    "countDisplay": "3.8M",
    "countType": "followers",
    "sourceUrl": "https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Faguyandagolden",
    "sourceType": "facebook_page_plugin",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Facebook Page for Teddy.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "facebook:elliegoldenlife",
    "creatorId": "elliegoldenlife",
    "platform": "facebook",
    "accountName": "Ellie Golden Life",
    "dogNames": [
      "Ellie",
      "Emma"
    ],
    "owner": null,
    "handle": "elliegoldenlife",
    "profileUrl": "https://www.facebook.com/elliegoldenlife",
    "avatarUrl": "https://graph.facebook.com/elliegoldenlife/picture?type=large",
    "count": 2600000,
    "countDisplay": "2.6M",
    "countType": "followers",
    "sourceUrl": "https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Felliegoldenlife",
    "sourceType": "facebook_page_plugin",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Facebook Page for Ellie, Emma.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "facebook:adventuringwithnala",
    "creatorId": "adventuringwithnala",
    "platform": "facebook",
    "accountName": "adventuringwithnala",
    "dogNames": [
      "Nala"
    ],
    "owner": null,
    "handle": "adventuringwithnala",
    "profileUrl": "https://www.facebook.com/adventuringwithnala",
    "avatarUrl": "https://graph.facebook.com/adventuringwithnala/picture?type=large",
    "count": 1797299,
    "countDisplay": "1,797,299",
    "countType": "followers",
    "sourceUrl": "https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fadventuringwithnala",
    "sourceType": "facebook_page_plugin",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Facebook Page for Nala.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "facebook:charliethegolden18",
    "creatorId": "charlie-the-golden-18",
    "platform": "facebook",
    "accountName": "Charlie The Golden",
    "dogNames": [
      "Charlie"
    ],
    "owner": null,
    "handle": "charliethegolden18",
    "profileUrl": "https://www.facebook.com/charliethegolden18",
    "avatarUrl": "https://graph.facebook.com/charliethegolden18/picture?type=large",
    "count": 1500000,
    "countDisplay": "1.5M",
    "countType": "followers",
    "sourceUrl": "https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fcharliethegolden18",
    "sourceType": "facebook_page_plugin",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Facebook Page for Charlie.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "facebook:lifeofsterlingnewton",
    "creatorId": "sterling-newton",
    "platform": "facebook",
    "accountName": "Sterling Newton",
    "dogNames": [
      "Sterling"
    ],
    "owner": null,
    "handle": "lifeofsterlingnewton",
    "profileUrl": "https://www.facebook.com/lifeofsterlingnewton",
    "avatarUrl": "https://graph.facebook.com/lifeofsterlingnewton/picture?type=large",
    "count": 793781,
    "countDisplay": "793,781",
    "countType": "followers",
    "sourceUrl": "https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Flifeofsterlingnewton",
    "sourceType": "facebook_page_plugin",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Facebook Page for Sterling.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "facebook:goldenchilidog",
    "creatorId": "chili",
    "platform": "facebook",
    "accountName": "Goldenchilidog",
    "dogNames": [
      "Chili"
    ],
    "owner": null,
    "handle": "goldenchilidog",
    "profileUrl": "https://www.facebook.com/goldenchilidog",
    "avatarUrl": "https://graph.facebook.com/goldenchilidog/picture?type=large",
    "count": 462000,
    "countDisplay": "462K",
    "countType": "followers",
    "sourceUrl": "https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fgoldenchilidog",
    "sourceType": "facebook_page_plugin",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Facebook Page for Chili.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "facebook:agoldennamedkevin",
    "creatorId": "agoldennamedkevin",
    "platform": "facebook",
    "accountName": "agoldennamedkevin",
    "dogNames": [
      "Kevin"
    ],
    "owner": null,
    "handle": "agoldennamedkevin",
    "profileUrl": "https://www.facebook.com/agoldennamedkevin",
    "avatarUrl": "https://graph.facebook.com/agoldennamedkevin/picture?type=large",
    "count": 260000,
    "countDisplay": "260K",
    "countType": "followers",
    "sourceUrl": "https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fagoldennamedkevin",
    "sourceType": "facebook_page_plugin",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Facebook Page for Kevin.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "facebook:chasinchester",
    "creatorId": "chase-chester",
    "platform": "facebook",
    "accountName": "Chase n Chester",
    "dogNames": [
      "Chester",
      "Chase"
    ],
    "owner": null,
    "handle": "chasinchester",
    "profileUrl": "https://www.facebook.com/chasinchester",
    "avatarUrl": "https://graph.facebook.com/chasinchester/picture?type=large",
    "count": 210237,
    "countDisplay": "210,237",
    "countType": "followers",
    "sourceUrl": "https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fchasinchester",
    "sourceType": "facebook_page_plugin",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Facebook Page for Chester, Chase.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "x:tuckerbudzyn",
    "creatorId": "tuckerbudzyn",
    "platform": "x",
    "accountName": "Tucker Budzyn",
    "dogNames": [
      "Tucker",
      "Todd"
    ],
    "owner": null,
    "handle": "@tuckerbudzyn",
    "profileUrl": "https://x.com/tuckerbudzyn",
    "avatarUrl": "https://pbs.twimg.com/profile_images/1081571330124902400/fzDJS9mY_400x400.jpg",
    "count": 71100,
    "countDisplay": "71,100",
    "countType": "followers",
    "sourceUrl": null,
    "sourceType": "platform_api",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Tucker & Todd, Golden Retriever father and son.",
    "isOrganization": false,
    "caveat": null,
    "memorial": "tucker"
  },
  {
    "id": "x:aguyandagolden",
    "creatorId": "aguyandagolden",
    "platform": "x",
    "accountName": "AGuyandAGolden",
    "dogNames": [
      "Teddy"
    ],
    "owner": "Johnathan",
    "handle": "@aguyandagolden",
    "profileUrl": "https://x.com/aguyandagolden",
    "avatarUrl": "https://pbs.twimg.com/profile_images/1572407325205340161/uOcnSk0s_400x400.jpg",
    "count": 20569,
    "countDisplay": "20,569",
    "countType": "followers",
    "sourceUrl": null,
    "sourceType": "platform_api",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Johnathan & Teddy; dog videos.",
    "isOrganization": false,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "facebook:grrswf",
    "creatorId": null,
    "platform": "facebook",
    "accountName": "Golden Retriever Rescue of Southwest Florida",
    "dogNames": [],
    "owner": null,
    "handle": "GRRSWF",
    "profileUrl": "https://www.facebook.com/GRRSWF",
    "avatarUrl": "https://graph.facebook.com/GRRSWF/picture?type=large",
    "count": 53259,
    "countDisplay": "53,259",
    "countType": "followers",
    "sourceUrl": "https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2FGRRSWF",
    "sourceType": "facebook_page_plugin",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Regional Golden rescue.",
    "isOrganization": true,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "facebook:goldenretrieverrescueofwisconsin",
    "creatorId": null,
    "platform": "facebook",
    "accountName": "Golden Retriever Rescue of Wisconsin (GRRoW)",
    "dogNames": [],
    "owner": null,
    "handle": "goldenretrieverrescueofwisconsin",
    "profileUrl": "https://www.facebook.com/goldenretrieverrescueofwisconsin",
    "avatarUrl": "https://graph.facebook.com/goldenretrieverrescueofwisconsin/picture?type=large",
    "count": 40227,
    "countDisplay": "40,227",
    "countType": "followers",
    "sourceUrl": "https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fgoldenretrieverrescueofwisconsin",
    "sourceType": "facebook_page_plugin",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Regional Golden rescue.",
    "isOrganization": true,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "facebook:tpghrescue",
    "creatorId": null,
    "platform": "facebook",
    "accountName": "Tattered Paws And Golden Hearts Rescue",
    "dogNames": [],
    "owner": null,
    "handle": "tpghrescue",
    "profileUrl": "https://www.facebook.com/tpghrescue",
    "avatarUrl": "https://graph.facebook.com/tpghrescue/picture?type=large",
    "count": 36000,
    "countDisplay": "36K",
    "countType": "followers",
    "sourceUrl": "https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Ftpghrescue",
    "sourceType": "facebook_page_plugin",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Golden rescue.",
    "isOrganization": true,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "facebook:adoptagoldennashville",
    "creatorId": null,
    "platform": "facebook",
    "accountName": "Adopt a Golden Nashville",
    "dogNames": [],
    "owner": null,
    "handle": "adoptagoldennashville",
    "profileUrl": "https://www.facebook.com/adoptagoldennashville",
    "avatarUrl": "https://graph.facebook.com/adoptagoldennashville/picture?type=large",
    "count": 32000,
    "countDisplay": "32K",
    "countType": "followers",
    "sourceUrl": "https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fadoptagoldennashville",
    "sourceType": "facebook_page_plugin",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Golden rescue, Nashville.",
    "isOrganization": true,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "facebook:adoptagoldenatlanta",
    "creatorId": null,
    "platform": "facebook",
    "accountName": "Adopt a Golden Atlanta",
    "dogNames": [],
    "owner": null,
    "handle": "adoptagoldenatlanta",
    "profileUrl": "https://www.facebook.com/adoptagoldenatlanta",
    "avatarUrl": "https://graph.facebook.com/adoptagoldenatlanta/picture?type=large",
    "count": 30000,
    "countDisplay": "30K",
    "countType": "followers",
    "sourceUrl": "https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fadoptagoldenatlanta",
    "sourceType": "facebook_page_plugin",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Golden rescue, Atlanta.",
    "isOrganization": true,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "facebook:asgoodasgold.ilgoldenrescue",
    "creatorId": null,
    "platform": "facebook",
    "accountName": "As Good as Gold - Golden Retriever Rescue of Illinois",
    "dogNames": [],
    "owner": null,
    "handle": "asgoodasgold.ilgoldenrescue",
    "profileUrl": "https://www.facebook.com/asgoodasgold.ilgoldenrescue",
    "avatarUrl": "https://graph.facebook.com/asgoodasgold.ilgoldenrescue/picture?type=large",
    "count": 25000,
    "countDisplay": "25K",
    "countType": "followers",
    "sourceUrl": "https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fasgoodasgold.ilgoldenrescue",
    "sourceType": "facebook_page_plugin",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "Golden rescue, Illinois.",
    "isOrganization": true,
    "caveat": null,
    "memorial": null
  },
  {
    "id": "facebook:grcoa",
    "creatorId": null,
    "platform": "facebook",
    "accountName": "Golden Retriever Club of America",
    "dogNames": [],
    "owner": null,
    "handle": "GRCoA",
    "profileUrl": "https://www.facebook.com/GRCoA",
    "avatarUrl": "https://graph.facebook.com/GRCoA/picture?type=large",
    "count": 25000,
    "countDisplay": "25K",
    "countType": "followers",
    "sourceUrl": "https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2FGRCoA",
    "sourceType": "facebook_page_plugin",
    "verification": "verified_direct",
    "asOf": "2026-12-07",
    "description": "AKC parent breed club.",
    "isOrganization": true,
    "caveat": null,
    "memorial": null
  }
];

export function dogLabel(account: SocialAccount): string | null {
  if (account.memorial === "tucker") return tuckerMemorial.heading;
  if (account.dogNames.length === 0) return null;
  if (account.dogNames.length === 1) return account.dogNames[0] ?? null;
  const last = account.dogNames[account.dogNames.length - 1];
  return `${account.dogNames.slice(0, -1).join(", ")} & ${last}`;
}

export function listingHeading(account: SocialAccount) {
  if (account.memorial === "tucker") return tuckerMemorial.heading;
  return account.accountName;
}

export function verificationLabel(account: SocialAccount): string | null {
  if (account.verification === "verified_via_tracker") return "via tracker";
  if (account.verification === "reported_by_tracker") {
    return `reported, ${formatCountDate(account.asOf)}`;
  }
  return null;
}

export function byFollowers(a: SocialAccount, b: SocialAccount) {
  if (b.count !== a.count) return b.count - a.count;
  return a.accountName.localeCompare(b.accountName, "en");
}

export function rankedAccounts(platform: SocialPlatformId) {
  return socialAccounts.filter((account) => account.platform === platform && !account.isOrganization).sort(byFollowers);
}

export function rankedOrganizations() {
  return socialAccounts.filter((account) => account.isOrganization).sort(byFollowers);
}

export function withRanks(accounts: readonly SocialAccount[]) {
  let previousCount: number | null = null;
  let previousRank = 0;
  return accounts.map((account, index) => {
    const rank = account.count === previousCount ? previousRank : index + 1;
    previousCount = account.count;
    previousRank = rank;
    return { account, rank };
  });
}

export const platformOrder: readonly SocialPlatformId[] = ["youtube", "tiktok", "instagram", "facebook", "x"];

const avatarPreference: readonly SocialPlatformId[] = ["youtube", "facebook", "x", "tiktok", "instagram"];

export type CreatorFilter = "all" | SocialPlatformId;

export type CreatorCard = {
  id: string;
  name: string;
  dogsLabel: string | null;
  description: string;
  owner: string | null;
  caveat: string | null;
  memorial: "tucker" | null;
  avatarUrl: string | null;
  accounts: SocialAccount[];
  total: number;
  hasIndirectCount: boolean;
};

function joinNames(names: readonly string[]) {
  if (names.length === 0) return null;
  if (names.length === 1) return names[0] ?? null;
  const last = names[names.length - 1];
  return `${names.slice(0, -1).join(", ")} & ${last}`;
}

function preferredAccount(accounts: readonly SocialAccount[], order: readonly SocialPlatformId[]) {
  for (const platform of order) {
    const match = accounts.find((account) => account.platform === platform);
    if (match) return match;
  }
  return accounts[0];
}

export function formatCountSum(total: number) {
  return new Intl.NumberFormat("en-US").format(total);
}

export function creatorCards(): CreatorCard[] {
  const grouped = new Map<string, SocialAccount[]>();
  for (const account of socialAccounts) {
    if (account.isOrganization || !account.creatorId) continue;
    const list = grouped.get(account.creatorId) ?? [];
    list.push(account);
    grouped.set(account.creatorId, list);
  }

  return [...grouped.entries()].map(([id, accounts]) => {
    const ordered = [...accounts].sort(
      (a, b) => platformOrder.indexOf(a.platform) - platformOrder.indexOf(b.platform),
    );
    const named = preferredAccount(ordered, platformOrder);
    const avatarSource = ordered.find((account) => avatarPreference.includes(account.platform) && account.avatarUrl) ??
      ordered.find((account) => account.avatarUrl);
    const avatar =
      [...avatarPreference]
        .map((platform) => ordered.find((account) => account.platform === platform && account.avatarUrl))
        .find(Boolean) ?? avatarSource;
    const dogs: string[] = [];
    for (const account of ordered) {
      for (const dog of account.dogNames) {
        if (!dogs.includes(dog)) dogs.push(dog);
      }
    }
    const description =
      ordered.find((account) => account.description && !account.description.startsWith("Facebook Page for"))?.description ??
      ordered[0]?.description ??
      "";
    const owners = [...new Set(ordered.map((account) => account.owner).filter((owner): owner is string => Boolean(owner)))];
    return {
      id,
      name: ordered.some((account) => account.memorial === "tucker") ? tuckerMemorial.heading : (named?.accountName ?? id),
      dogsLabel: joinNames(dogs),
      description,
      owner: owners.length === 1 ? owners[0] : null,
      caveat: ordered.find((account) => account.caveat)?.caveat ?? null,
      memorial: ordered.some((account) => account.memorial === "tucker") ? "tucker" : null,
      avatarUrl: avatar?.avatarUrl ?? null,
      accounts: ordered,
      total: ordered.reduce((sum, account) => sum + account.count, 0),
      hasIndirectCount: ordered.some((account) => account.verification !== "verified_direct"),
    };
  });
}

export function creatorSortCount(card: CreatorCard, filter: CreatorFilter) {
  if (filter === "all") return card.total;
  return card.accounts.find((account) => account.platform === filter)?.count ?? 0;
}

export function rankedCreators(filter: CreatorFilter = "all") {
  const cards = creatorCards().filter((card) => filter === "all" || card.accounts.some((account) => account.platform === filter));
  const sorted = [...cards].sort((a, b) => {
    const difference = creatorSortCount(b, filter) - creatorSortCount(a, filter);
    if (difference !== 0) return difference;
    return a.name.localeCompare(b.name, "en");
  });
  let previous: number | null = null;
  let previousRank = 0;
  return sorted.map((card, index) => {
    const count = creatorSortCount(card, filter);
    const rank = count === previous ? previousRank : index + 1;
    previous = count;
    previousRank = rank;
    return { card, rank };
  });
}
