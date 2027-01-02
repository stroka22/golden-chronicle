/**
 * The Golden Care Guide short videos shown on /care-guide.
 * To add a newly approved short: put the compressed MP4 (H.264, faststart) in
 * public/videos/care-guide/<id>.mp4 and its poster JPG in public/videos/care-guide/posters/<id>.jpg,
 * then add one entry to careGuideEpisodes below. Nothing else needs to change.
 *
 * Episodes 8-21 were approved and published on 2026-12-26, so every /care-guide topic now has its
 * Claire short. Each topic points at its video id (videoId in src/content/care-guide.ts). A topic
 * whose id is missing from careGuideEpisodes falls back to a "coming soon" thumbnail.
 */

export type CareGuideVideo = {
  /** File name without extension, e.g. "feel-the-ribs". Also used as the anchor on /care-guide (#video-<id>). */
  id: string;
  title: string;
  /** Small label above the title, e.g. "Episode 2". */
  label: string;
  /** One-line summary under the player. */
  summary: string;
  /** Longer description for VideoObject structured data. */
  description: string;
  /** Display length, m:ss. */
  duration: string;
  /** ISO 8601 length for structured data. */
  durationIso: string;
  /** Date the video was published on the site (YYYY-MM-DD). */
  uploadDate: string;
  /** Matching Health & Care guides. */
  guides: { href: string; title: string }[];
};

const dir = "/videos/care-guide";

export function careGuideVideoSrc(video: CareGuideVideo) {
  return `${dir}/${video.id}.mp4`;
}

export function careGuideVideoPoster(video: CareGuideVideo) {
  return `${dir}/posters/${video.id}.jpg`;
}

export function careGuideVideoAnchor(video: CareGuideVideo) {
  return `video-${video.id}`;
}

export const careGuideIntroVideo: CareGuideVideo = {
  id: "meet-the-golden-care-guide",
  title: "Meet the Golden Care Guide",
  label: "Intro",
  summary: "A short welcome, and what the Golden Care Guide shares each week.",
  description:
    "The Golden Care Guide welcomes Golden Retriever owners and shares natural care ideas, from soothing dry paws to coat and wellness tips, always as options to talk over with your vet.",
  duration: "0:25",
  durationIso: "PT25S",
  uploadDate: "2026-12-21T12:00:00-05:00",
  guides: [],
};

export const careGuideEpisodes: CareGuideVideo[] = [
  {
    id: "holiday-table-scraps",
    title: "Holiday Table Scraps",
    label: "Episode 1",
    summary: "Which holiday bites to skip, from turkey bones and gravy to chocolate.",
    description:
      "The Golden Care Guide explains which holiday table scraps are risky for Goldens, including turkey bones, rich gravy, cooked bones, alcohol and macadamia nuts, and suggests plain turkey breast as a gentler option.",
    duration: "0:33",
    durationIso: "PT33S",
    uploadDate: "2026-12-21T12:00:00-05:00",
    guides: [
      { href: "/library/holiday-foods", title: "Holiday foods that are dangerous for dogs" },
      { href: "/library/treats-and-table-scraps", title: "Treats and table scraps" },
    ],
  },
  {
    id: "feel-the-ribs",
    title: "Feel the Ribs: The Hands-On Body-Condition Check",
    label: "Episode 2",
    summary: "A gentle hands-on way to check your Golden's body condition under the coat.",
    description:
      "The Golden Care Guide shows a hands-on body-condition check: gently run your fingertips along your Golden's ribs under the coat, and compare the feel with the knuckles on the back of your hand.",
    duration: "0:30",
    durationIso: "PT30S",
    uploadDate: "2026-12-21T12:00:00-05:00",
    guides: [{ href: "/library/body-condition-score", title: "Body condition score, how to feel the ribs" }],
  },
  {
    id: "senior-comfort-at-home",
    title: "Senior Comfort at Home",
    label: "Episode 3",
    summary: "Rugs on slippery floors, an easy-in bed, and shorter walks more often for senior Goldens.",
    description:
      "The Golden Care Guide shares small home tweaks for senior Goldens: non-slip runner rugs on slick hardwood or tile, a low, supportive easy-in bed near the family, and shorter, gentler walks more often, with a vet check-in if a senior seems stiff or slower getting up.",
    duration: "0:33",
    durationIso: "PT33S",
    uploadDate: "2026-12-25T12:00:00-05:00",
    guides: [
      { href: "/library/senior-golden-care", title: "Caring for a senior Golden Retriever" },
      { href: "/library/arthritis", title: "Arthritis in dogs" },
    ],
  },
  {
    id: "winter-paws-salt-ice-melt",
    title: "Winter Paws: Salt, Ice Melt & the Post-Walk Wipe",
    label: "Episode 4",
    summary: "A quick 60-second paw wipe after winter walks to clear road salt and ice melt.",
    description:
      "The Golden Care Guide explains how road salt and ice melt can dry out a Golden's pads, and shows a quick 60-second wipe with a warm damp towel after every walk, paying attention between the toes and pads, plus trimming long feathering between the pads to help stop ice balls.",
    duration: "0:40",
    durationIso: "PT40S",
    uploadDate: "2026-12-25T12:00:00-05:00",
    guides: [
      { href: "/library/winter-paws", title: "Winter paws, salt, and ice melt" },
      { href: "/library/paw-care", title: "Paw care and pad cracks" },
    ],
  },
  {
    id: "fireworks-and-loud-noises",
    title: "New Year's Eve Fireworks: A Calm-Night Plan",
    label: "Episode 5",
    summary: "A cozy safe spot, ID tags and closed doors ready before the fireworks start.",
    description:
      "The Golden Care Guide shares a calm-night plan for fireworks: set up a cozy safe spot inside with a soft bed, a favorite chew and gentle background sound, check ID tags and that doors and gates are closed before dark, and ask your vet ahead of time about calming options if fireworks really stress your Golden.",
    duration: "0:31",
    durationIso: "PT31S",
    uploadDate: "2026-12-25T12:00:00-05:00",
    guides: [
      { href: "/library/fireworks", title: "Fireworks and the Fourth of July" },
      { href: "/library/noise-fear", title: "Fear of thunderstorms and fireworks" },
    ],
  },
  {
    id: "christmas-tree-water-tinsel-ornaments",
    title: "Christmas Tree Water, Tinsel & Ornaments",
    label: "Episode 6",
    summary: "Keeping curious Goldens safe around the tree, its water, tinsel and ornaments.",
    description:
      "The Golden Care Guide covers Christmas hazards for Goldens: tree water, tinsel, ribbons and small glass ornaments, and keeping the tree and decorations out of reach.",
    duration: "0:32",
    durationIso: "PT32S",
    uploadDate: "2026-12-21T12:00:00-05:00",
    guides: [{ href: "/library/holiday-foods", title: "Holiday foods that are dangerous for dogs" }],
  },
  {
    id: "how-cold-is-too-cold-for-a-walk",
    title: "How Cold Is Too Cold for a Walk?",
    label: "Episode 7",
    summary: "The shiver, paw-lift and slow-down signs that say it's time to head home.",
    description:
      "The Golden Care Guide explains that a Golden's thick double coat helps in winter but isn't a permission slip to stay out as long as you like, and covers the signs to watch for, such as shivering, lifting a paw off the snow, slowing down or trying to curl up, plus shorter walks and a warm spot inside.",
    duration: "0:43",
    durationIso: "PT43S",
    uploadDate: "2026-12-25T12:00:00-05:00",
    guides: [
      { href: "/library/winter-exercise", title: "Cold-weather exercise" },
      { href: "/library/do-golden-retrievers-need-a-winter-coat", title: "Do Golden Retrievers need a winter coat?" },
    ],
  },
  {
    id: "overtired-puppy-naps",
    title: "The Overtired Puppy: Naps Are Training Too",
    label: "Episode 8",
    summary: "A wild, nippy evening puppy is often overtired, and quiet nap breaks are part of training.",
    description:
      "The Golden Care Guide explains that a wild, nippy evening Golden puppy usually isn't being naughty but overtired. Young puppies often need 18 to 20 hours of sleep a day, so quiet, predictable nap breaks in a cozy crate or playpen after about an hour of play are part of training, and unusual restlessness is worth talking over with your vet.",
    duration: "0:38",
    durationIso: "PT38S",
    uploadDate: "2026-12-26T12:00:00-05:00",
    guides: [{ href: "/library/puppy-naps", title: "Sleep and overtired puppies" }],
  },
  {
    id: "sniff-walks-nose-work",
    title: "Sniff Walks: Letting the Nose Do the Work",
    label: "Episode 9",
    summary: "A slower sniff walk lets your Golden's nose do the work and can settle them better than a fast march.",
    description:
      "The Golden Care Guide suggests slowing down for a sniff walk when a Golden comes home from a long walk still bouncing off the walls. Letting a Golden follow their nose for twenty minutes gives their brain a real workout, often settling them better than a fast march while keeping things easy on their joints.",
    duration: "0:38",
    durationIso: "PT38S",
    uploadDate: "2026-12-26T12:00:00-05:00",
    guides: [{ href: "/library/mental-exercise", title: "Mental exercise" }],
  },
  {
    id: "fresh-food-diets",
    title: "Fresh Food Diets",
    label: "Episode 10",
    summary: "What a refrigerated fresh diet is, how it differs from home-cooked or raw, and what to ask before switching.",
    description:
      "The Golden Care Guide explains that fresh dog food usually means a commercial diet sold refrigerated or frozen, often gently cooked, and that fresh isn't the same as a home-cooked recipe or raw. It still has to be complete and balanced for your Golden's life stage, so before switching bowls, ask your vet who formulated it and how much of it is peas, lentils, or beans.",
    duration: "0:34",
    durationIso: "PT34S",
    uploadDate: "2026-12-26T12:00:00-05:00",
    guides: [{ href: "/library/fresh-food-diets", title: "Fresh and gently cooked dog food" }],
  },
  {
    id: "home-cooked-diets",
    title: "Home-Cooked Diets",
    label: "Episode 11",
    summary: "Why online recipes often miss key nutrients, and how a veterinary nutritionist can build a balanced plan.",
    description:
      "The Golden Care Guide explains that cooking for a Golden usually comes from love, but recipes found online often miss key nutrients or add too much of others, and cooking helps with food safety without making the bowl complete. A board-certified veterinary nutritionist can build a home-cooked plan that's balanced for your dog, and your vet can give a referral.",
    duration: "0:34",
    durationIso: "PT34S",
    uploadDate: "2026-12-26T12:00:00-05:00",
    guides: [{ href: "/library/home-cooked-diets", title: "Home-cooked diets" }],
  },
  {
    id: "feeding-by-life-stage",
    title: "Feeding by Life Stage",
    label: "Episode 12",
    summary: "One Golden, three bowls: how feeding changes from puppy growth to the lean adult and senior years.",
    description:
      "The Golden Care Guide explains that what goes in the bowl changes as a Golden grows up. Large-breed puppies do best growing steadily on food made for growth, the adult years are about staying lean, and a senior's needs can change again, so check any food transition with your vet and switch bowls gradually over several days.",
    duration: "0:32",
    durationIso: "PT32S",
    uploadDate: "2026-12-26T12:00:00-05:00",
    guides: [{ href: "/library/feeding-by-life-stage", title: "Feeding a Golden Retriever by life stage" }],
  },
  {
    id: "supplements",
    title: "Before You Add a Supplement",
    label: "Episode 13",
    summary: "A supplement a friend swears by is still a question for your vet, and what to bring to that conversation.",
    description:
      "The Golden Care Guide explains that a powder or chew a friend swears by is still a question for your vet first. Start with what's already in your Golden's food, since a complete diet may not need anything extra and supplements can overlap or quietly add calories, and bring the food you feed, every extra you already give, and what you hope the new one will do.",
    duration: "0:34",
    durationIso: "PT34S",
    uploadDate: "2026-12-26T12:00:00-05:00",
    guides: [{ href: "/library/supplements", title: "Supplements: what not to add" }],
  },
  {
    id: "grooming-and-shedding",
    title: "Grooming & Shedding",
    label: "Episode 14",
    summary: "Why the double coat is worth keeping, how shedding renews it, and a calm grooming rhythm.",
    description:
      "The Golden Care Guide explains that a Golden's double coat helps protect the skin from heat and from cold, which is why shaving isn't the shortcut it seems. Shedding is how the coat renews and brushing keeps up with it, and a calm rhythm covers brushing, nails, ears, and feet, with a vet chat if something looks unusual.",
    duration: "0:37",
    durationIso: "PT37S",
    uploadDate: "2026-12-26T12:00:00-05:00",
    guides: [{ href: "/library/grooming-and-shedding", title: "Grooming and shedding: living with the Golden coat" }],
  },
  {
    id: "how-often-to-brush",
    title: "How Often to Brush",
    label: "Episode 15",
    summary: "Little and often beats a monthly wrestling match: weekly brushing, and daily during a blowing coat.",
    description:
      "The Golden Care Guide explains that for a Golden's coat, little and often beats a monthly wrestling match. In ordinary weeks a thorough brush about once a week is plenty, and when the coat is blowing a daily brush keeps loose undercoat in the brush, not the house, focusing on the feathering behind the ears and legs and keeping sessions short and calm.",
    duration: "0:39",
    durationIso: "PT39S",
    uploadDate: "2026-12-26T12:00:00-05:00",
    guides: [{ href: "/library/how-often-to-brush", title: "How often to brush a Golden Retriever" }],
  },
  {
    id: "how-often-to-bathe",
    title: "Bath Day: Why the Rinse Matters Most",
    label: "Episode 16",
    summary: "A bath about once a month for most companion Goldens, and why a thorough rinse matters most.",
    description:
      "The Golden Care Guide explains that most companion Goldens do well with a bath about once a month so natural oils stay balanced. The rinse matters most, because leftover shampoo is a hidden cause of itchy skin, so rinse until the coat feels squeaky clean, then rinse once more, and afterwards dry the floppy ears you can see.",
    duration: "0:40",
    durationIso: "PT40S",
    uploadDate: "2026-12-26T12:00:00-05:00",
    guides: [{ href: "/library/how-often-to-bathe", title: "How often to bathe a Golden Retriever" }],
  },
  {
    id: "dental-care",
    title: "Gentle Dental Care: Starting a Finger-Brush Routine",
    label: "Episode 17",
    summary: "A slow two-week on-ramp, from lifting the lip to one gentle finger-brush swipe, for tooth checks.",
    description:
      "The Golden Care Guide explains that you don't start with a full toothbrush on day one. For the first few days, lift the lip, touch a tooth, and offer a treat, then try one gentle swipe with a finger brush and stop while it's still easy. Over about two weeks, that calm on-ramp helps a Golden accept tooth checks, and your vet can say when a professional cleaning makes sense.",
    duration: "0:40",
    durationIso: "PT40S",
    uploadDate: "2026-12-26T12:00:00-05:00",
    guides: [{ href: "/library/dental-care", title: "Dental care for a Golden Retriever" }],
  },
  {
    id: "exercise-needs",
    title: "Daily Exercise by Age",
    label: "Episode 18",
    summary: "Matching walks, play, and rest to each chapter, from short puppy play to gentler senior outings.",
    description:
      "The Golden Care Guide explains that Goldens were bred to work beside people, so steady daily movement helps them stay happy, settled, and comfortable. Puppies do well with short play they can stop, healthy adults with daily walks, some play, and a little sniffing or training, and senior years often fit shorter, gentler outings, so ask your vet what suits your Golden.",
    duration: "0:39",
    durationIso: "PT39S",
    uploadDate: "2026-12-26T12:00:00-05:00",
    guides: [{ href: "/library/exercise-needs", title: "Exercise needs through a Golden’s life" }],
  },
  {
    id: "weight-exercise-and-lean-living",
    title: "Weight, Exercise & Lean Living",
    label: "Episode 19",
    summary: "Keeping an adult Golden lean with measured meals, treats counted in, and hands-on checks under the coat.",
    description:
      "The Golden Care Guide explains that keeping an adult Golden lean is one of the best things you can do for their joints and energy. Measure meals instead of scooping by eye, count treats as part of the day's total, and check by hand since a thick coat can hide a slow gain, then pair steady daily movement with regular weight checks and talk with your vet about keeping your Golden lean.",
    duration: "0:37",
    durationIso: "PT37S",
    uploadDate: "2026-12-26T12:00:00-05:00",
    guides: [{ href: "/knowledge/weight-exercise-and-lean-living", title: "Lean living: weight and exercise for the adult Golden" }],
  },
  {
    id: "life-stages",
    title: "Golden Retriever Life Stages",
    label: "Episode 20",
    summary: "How a Golden's routine evolves from puppy days through the young adult, prime adult, and senior chapters.",
    description:
      "The Golden Care Guide explains that a Golden's daily routine keeps evolving, from puppy days through the young adult stretch, the prime adult years, and the senior chapter. Puppies need short play and plenty of rest, and noticing small shifts early helps you and your vet keep every chapter comfortable.",
    duration: "0:39",
    durationIso: "PT39S",
    uploadDate: "2026-12-26T12:00:00-05:00",
    guides: [{ href: "/library/life-stages", title: "Puppy, adolescent, adult, senior" }],
  },
  {
    id: "wellness-visit-checklist",
    title: "Getting the Most From a Wellness Visit",
    label: "Episode 21",
    summary: "A quick note on your phone before an ordinary vet visit: food, changes you've noticed, and your top questions.",
    description:
      "The Golden Care Guide explains that before an ordinary wellness visit, a quick note on your phone beats trying to remember it all in the exam room. Jot down the food and treats you give, any changes in appetite or energy, and a limp or lump you've been watching, then bring your top questions, like what to watch and when to come back.",
    duration: "0:39",
    durationIso: "PT39S",
    uploadDate: "2026-12-26T12:00:00-05:00",
    guides: [{ href: "/library/wellness-visit-checklist", title: "How to use a wellness visit" }],
  },
  {
    id: "puzzle-feeders-rainy-days",
    title: "Puzzle Feeders for Rainy Days",
    label: "Episode 22",
    summary: "Three easy kitchen-cupboard games that give a Golden a busy brain on a rainy day, without a mile of walking.",
    description:
      "The Golden Care Guide shares three easy kitchen-cupboard games for a rainy day, since a busy brain can tire a Golden without a mile of walking. Hide a few pieces of their regular meal in a muffin tin and cover each cup with a tennis ball, roll kibble in a towel, or tuck some into a box of crumpled paper. Use part of their usual meal, stay close while they play, and ask your vet what suits your puppy or adult Golden.",
    duration: "0:37",
    durationIso: "PT37S",
    uploadDate: "2026-12-26T12:00:00-05:00",
    guides: [
      { href: "/library/mental-exercise", title: "Mental exercise" },
      { href: "/library/best-puzzle-toys-for-golden-retrievers", title: "Best puzzle toys for Golden Retrievers" },
    ],
  },
  {
    id: "weekly-paw-check",
    title: "The Weekly Paw Check",
    label: "Episode 23",
    summary: "A calm weekly minute to check the hair between the pads, look for small cracks, and see if anything is stuck between the toes.",
    description:
      "The Golden Care Guide suggests taking a calm minute once a week to check your Golden's paws: look at the hair between the pads, check for small cracks, and see if anything is stuck between the toes. A calm weekly check can catch little things early, and if something looks off, talk it over with your vet.",
    duration: "0:31",
    durationIso: "PT31S",
    uploadDate: "2026-12-28T12:00:00-05:00",
    guides: [{ href: "/library/paw-care", title: "Paw care and pad cracks" }],
  },
  {
    id: "ear-checks-after-baths-swims",
    title: "Ear Checks After Baths and Swims",
    label: "Episode 24",
    summary: "A quick look and sniff for your adult Golden's floppy ears after a bath or swim, and when to call your vet.",
    description:
      "The Golden Care Guide explains that a Golden Retriever's floppy ears can trap moisture after a bath or swim. Gently lift each ear flap for a quick look and sniff, then blot the outside with a soft, dry towel, and never put anything down into the ear canal. If you notice a strange smell, redness, or discharge, or your dog keeps shaking their head, call your vet, and ask your vet which ear care routine is right for your Golden.",
    duration: "0:43",
    durationIso: "PT43S",
    uploadDate: "2026-12-30T12:00:00-05:00",
    guides: [
      { href: "/library/how-often-to-bathe", title: "How often to bathe a Golden Retriever" },
      { href: "/library/swimming-safety", title: "Swimming safety for Golden Retrievers" },
    ],
  },
  {
    id: "senior-nights",
    title: "Senior Nights: Helping an Older Golden Settle",
    label: "Episode 25",
    summary: "Small evening changes that may help an older Golden settle at night, and when restlessness is a reason to call your vet.",
    description:
      "The Golden Care Guide shares evening changes for an older Golden who paces or wakes up at night: a soft night-light, one last toilet trip right before bedtime, a bed near the family, and a calm, predictable bedtime. If your Golden is panting, whining, or seems confused at night, or the restlessness keeps happening, call your vet, and ask your vet which evening changes suit your dog.",
    duration: "0:42",
    durationIso: "PT42S",
    uploadDate: "2027-01-01T12:00:00-05:00",
    guides: [
      { href: "/library/senior-golden-care", title: "Caring for a senior Golden Retriever" },
      { href: "/library/cognitive-dysfunction", title: "Canine cognitive dysfunction" },
    ],
  },
  {
    id: "gentle-nail-care",
    title: "Gentle Nail Care",
    label: "Episode 26",
    summary: "Calm nail care for Goldens of every age: practice touching the feet, take a little off the tip, and let a vet or groomer help when needed.",
    description:
      "The Golden Care Guide shares gentle nail care for puppies, adult Goldens, and seniors. If you hear a click with every step, the nails are due. Practice calm handling by briefly touching a foot, praising your Golden, and letting go. Take a little off the tip and stop, or have your vet or groomer do the trim while you keep practicing at home. If a senior suddenly dislikes nail trims, mention it to your vet.",
    duration: "0:41",
    durationIso: "PT41S",
    uploadDate: "2027-01-02T12:00:00-05:00",
    guides: [
      { href: "/library/nail-trims", title: "Nail trims" },
    ],
  },
];

export const careGuideAllVideos: CareGuideVideo[] = [careGuideIntroVideo, ...careGuideEpisodes];

/** Videos to feature on a Health & Care article, keyed by page path. */
export const careGuideVideoPlacements: Readonly<Record<string, string[]>> = {
  "/library/holiday-foods": ["holiday-table-scraps", "christmas-tree-water-tinsel-ornaments"],
  "/library/treats-and-table-scraps": ["holiday-table-scraps"],
  "/library/body-condition-score": ["feel-the-ribs"],
  "/library/senior-golden-care": ["senior-comfort-at-home", "senior-nights"],
  "/library/cognitive-dysfunction": ["senior-nights"],
  "/library/arthritis": ["senior-comfort-at-home"],
  "/library/winter-paws": ["winter-paws-salt-ice-melt"],
  "/library/paw-care": ["weekly-paw-check", "winter-paws-salt-ice-melt"],
  "/library/fireworks": ["fireworks-and-loud-noises"],
  "/library/noise-fear": ["fireworks-and-loud-noises"],
  "/library/winter-exercise": ["how-cold-is-too-cold-for-a-walk"],
  "/library/do-golden-retrievers-need-a-winter-coat": ["how-cold-is-too-cold-for-a-walk"],
  "/library/puppy-naps": ["overtired-puppy-naps"],
  "/library/mental-exercise": ["sniff-walks-nose-work", "puzzle-feeders-rainy-days"],
  "/library/best-puzzle-toys-for-golden-retrievers": ["puzzle-feeders-rainy-days"],
  "/library/fresh-food-diets": ["fresh-food-diets"],
  "/library/home-cooked-diets": ["home-cooked-diets"],
  "/library/feeding-by-life-stage": ["feeding-by-life-stage"],
  "/library/supplements": ["supplements"],
  "/library/grooming-and-shedding": ["grooming-and-shedding"],
  "/library/how-often-to-brush": ["how-often-to-brush"],
  "/library/how-often-to-bathe": ["how-often-to-bathe", "ear-checks-after-baths-swims"],
  "/library/swimming-safety": ["ear-checks-after-baths-swims"],
  "/library/nail-trims": ["gentle-nail-care"],
  "/library/dental-care": ["dental-care"],
  "/library/exercise-needs": ["exercise-needs"],
  "/library/life-stages": ["life-stages"],
  "/library/wellness-visit-checklist": ["wellness-visit-checklist"],
};

export function careGuideVideosForPath(path: string): CareGuideVideo[] {
  return (careGuideVideoPlacements[path] ?? [])
    .map((id) => careGuideAllVideos.find((video) => video.id === id))
    .filter((video): video is CareGuideVideo => Boolean(video));
}

/** Seasonal and bonus shorts, shown in the "Seasonal & bonus shorts" strip on /care-guide. */
export const careGuideSeasonalVideoIds: readonly string[] = [
  "winter-paws-salt-ice-melt",
  "fireworks-and-loud-noises",
  "christmas-tree-water-tinsel-ornaments",
  "how-cold-is-too-cold-for-a-walk",
  "ear-checks-after-baths-swims",
];

export const careGuideSeasonalVideos: CareGuideVideo[] = careGuideSeasonalVideoIds
  .map((id) => careGuideAllVideos.find((video) => video.id === id))
  .filter((video): video is CareGuideVideo => Boolean(video));

export function careGuideVideoById(id: string): CareGuideVideo | undefined {
  return careGuideAllVideos.find((video) => video.id === id);
}

/**
 * Claire shorts planned for Care Guide topics that are not published yet.
 * The key is the video id the topic card looks for; the value is the working episode title,
 * shown on the "coming soon" thumbnail. Empty now that Episodes 8-21 are published.
 *
 * To publish one after Brian approves it:
 *   1. add public/videos/care-guide/<id>.mp4 and public/videos/care-guide/posters/<id>.jpg
 *   2. add its entry to careGuideEpisodes above
 *   3. delete its line here
 * If a finished video ends up with a different file name, change the id here and the matching
 * videoId in src/content/care-guide.ts.
 */
export const careGuideUpcomingTopics: Readonly<Record<string, string>> = {};
