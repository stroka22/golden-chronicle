// Leo's Instagram reels, in the exact order of his Instagram grid
// (https://www.instagram.com/leothegoldensaysno/), newest grid position first,
// with the pinned reel first. Last synced Dec 27, 2026. Image posts are left out.
//
// To sync new reels: add each new reel at the top of `catalog` (right after any
// pinned reel), save its cover as public/leo/ig/<code>.webp (9:16, 540x960,
// WebP), and set `matchedVideoId` only when the reel clearly matches a Short in
// src/data/leo-videos.ts. Topic and guide/gear links are copied from that Short.
import { getLeoVideo, type LeoTopic } from "@/data/leo-videos";

export type LeoInstagramReel = {
  /** Instagram shortcode. */
  code: string;
  url: string;
  title: string;
  /** Self-hosted Instagram cover, public/leo/ig/<code>.webp. */
  cover: string;
  pinned: boolean;
  /** Id of the matching Short in src/data/leo-videos.ts, when clearly the same video. */
  matchedVideoId?: string;
  topic?: LeoTopic;
  relatedGuide?: string;
  relatedGear?: string;
};

type ReelInput = {
  code: string;
  title: string;
  pinned?: boolean;
  matchedVideoId?: string;
};

const catalog: readonly ReelInput[] = [
  { code: "Dgmd8Stqf-D", title: "Hi, I’m Leo.", pinned: true, matchedVideoId: "8Q17epiHrxE" },
  { code: "DhcmzKhxP1G", title: "Attendance: Perfect." },
  { code: "DhaFpUzx9Bn", title: "Hundreds of dollars in Christmas dog toys... and Leo still picked the empty cardboard box." },
  { code: "DhYI9fNqJh1", title: "Merry Christmas from Leo (and his human)" },
  { code: "DhXuLgNBr5A", title: "Leo usually has plenty to say, but on Christmas morning he discovered the greatest gift of all wasn’t wrapped under the tree." },
  { code: "DhU6oP8Rm6Q", title: "Wait… doesn’t Santa get cookies at EVERY house?!" },
  { code: "DhSXVlBxRQ8", title: "Leo’s very first full-length Christmas special, “A Perfectly Imperfect Christmas,” premieres TOMORROW (Christmas Eve) at 5:00 PM ET on YouTube (LeoSaysNo)!" },
  { code: "DhP2PRKRRGa", title: "“Santa has undercover employees?!” Leo spent all week earning an EXCEPTIONAL rating from the holiday delivery drivers… only for Dad to completely betray him at the finish line" },
  { code: "DhNN2ngxcCg", title: "Happy 4th Birthday, Leo! Four years of walks, adventures, belly rubs, and making this family ridiculously happy (plus one very strict birthday rule at the end)." },
  { code: "DhKxZhhRPao", title: "Leo crushed Santa’s reindeer tryouts—right up until he heard “no sleeping until morning.”" },
  { code: "DhIU91FxtSf", title: "Dad spent all day setting up the Christmas village. Leo took one look and appointed himself mayor." },
  { code: "DhFobCsRiAm", title: "Carolers came to sing for us. Leo took it as an audition." },
  { code: "DhC7ro3BaeO", title: "When your stocking is clearly too small for a whole year of being a very good boy" },
  { code: "DhAqEWORvuu", title: "Dad: “Christmas tradition. You get a kiss under the mistletoe.”" },
  { code: "Dg-gGgGRAQX", title: "Dad: “See, buddy? That wasn’t so bad.”" },
  { code: "Dg7V2HKRUf3", title: "Dad: “Santa sent him to make sure you’re behaving.”" },
  { code: "Dg5DOBQRItp", title: "Dad: “Leo, sometimes I just need a little personal space.”" },
  { code: "Dg2dFqCRMhr", title: "Dad: “How do you still have any hair left?”" },
  { code: "DgzkQIzxcL1", title: "Your Honor, I can explain." },
  { code: "Dgw0pVihmP3", title: "Leo has a nemesis. It throws nutshells.", matchedVideoId: "acrsbv7UA_8" },
  { code: "DguXzXJqLKG", title: "Who authorized another dog?!", matchedVideoId: "hth_C-UhwlU" },
  {
    code: "Dgr7k0bq855",
    title: "“I have been advised not to comment.” Where do the missing socks go?",
    matchedVideoId: "0UJ4GTmXAzc",
  },
  {
    code: "DgpcMW1KxAD",
    title: "State your name and your business. Every December, the yard gets a new suspect.",
    matchedVideoId: "F43S7Licrhw",
  },
  { code: "DgkWJj6KhmI", title: "Towel ready. Plan ready. Living room, not so ready.", matchedVideoId: "u75S0e3LdKM" },
  { code: "DghvL06q47i", title: "Walk over. Strike declared. Treat mentioned. Strike suspended.", matchedVideoId: "U0vWMnoPGEw" },
  { code: "DgfLNkmqiP1", title: "He grew me a ball tree.", matchedVideoId: "sTGjfhXNIVw" },
  { code: "DgcmpY8xe1n", title: "Started the call like a professional. Ended it with a rubber chicken.", matchedVideoId: "Vomr49VdOhY" },
  { code: "DgZ7iKax6dT", title: "Then the stuffed reindeer came out and it was over." },
  { code: "DgXZE8Jxl6S", title: "Faked the throw one time and the trust was gone.", matchedVideoId: "xWDEDCj_FbY" },
  { code: "DgU5oz5xH0J", title: "Pulled up to the drive-thru and got completely blocked out of my own order.", matchedVideoId: "7hfG1kxiJX4" },
  { code: "DgSDeayBRtv", title: "He finished dinner, went black and white, and asked for one scoop a day.", matchedVideoId: "se6wtBoULx4" },
  { code: "DgPja4kx_Al", title: "Said “tre—“ and he was already sitting there with his paw out.", matchedVideoId: "f_Y1LNq2qX8" },
  { code: "DgN6rFsBYjX", title: "Happy Thanksgiving from Leo. Full table surveillance.", matchedVideoId: "z5lvONLbh7s" },
  { code: "DgNE7KDhaIv", title: "Called him for turkey. He’d been at the table since Tuesday.", matchedVideoId: "vW5lKvmJxO0" },
  { code: "DgKwoQ6RQkb", title: "He heard the doorbell. It was the TV.", matchedVideoId: "MSQNZGj65Sc" },
  { code: "DgIhhUvKK_U", title: "Said “vet.” Leo is now legally dead.", matchedVideoId: "mdZZr0mGov0" },
  { code: "DgIIW1Lqo8v", title: "He heard “walk”… then he saw the rain", matchedVideoId: "G-BcEQkwl4s" },
  { code: "DgDXguYKzi_", title: "He heard the word bath", matchedVideoId: "SBQ9CahA2p0" },
  { code: "DgDXX7JKbAB", title: "Golden retriever hears cheese wrapper", matchedVideoId: "pocH_GtvxaA" },
];

export function leoInstagramCoverPath(code: string) {
  return `/leo/ig/${code}.webp`;
}

export const leoInstagramReels: readonly LeoInstagramReel[] = catalog.map((reel) => {
  const match = reel.matchedVideoId ? getLeoVideo(reel.matchedVideoId) : undefined;
  return {
    code: reel.code,
    url: `https://www.instagram.com/reel/${reel.code}/`,
    title: reel.title,
    cover: leoInstagramCoverPath(reel.code),
    pinned: reel.pinned ?? false,
    matchedVideoId: reel.matchedVideoId,
    topic: match?.topic,
    relatedGuide: match?.relatedGuide,
    relatedGear: match?.relatedGear,
  };
});
