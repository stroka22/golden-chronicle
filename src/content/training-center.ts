// Data for the /training Training Center: six core drills, each with a Leo "before" Short,
// a training video, and a Drill Kit of Amazon products from the checked list.
// Nothing here is invented: Leo ids come from src/data/leo-videos.ts, videos from
// src/content/training-videos.ts, and ASINs from src/data/amazon-picks.ts (all enforced by
// training-center.test.ts). Captions describe only what each Short's verified title says.

export type TrainingStageId = "all" | "puppy" | "adolescent" | "adult";

export const trainingCenterStages: readonly { id: TrainingStageId; label: string; note: string }[] = [
  { id: "all", label: "All ages", note: "Every drill works at any age. Pick the problem you are living with today." },
  {
    id: "puppy",
    label: "Puppy · 8–20 wks",
    note: "Start with calm, polite habits before the big-dog bounce arrives. Short, tasty reps.",
  },
  {
    id: "adolescent",
    label: "Adolescent · 5–18 mo",
    note: "Energy and independence peak. Recall, leash manners, and jumping need steady, boring repetition now.",
  },
  {
    id: "adult",
    label: "Adult",
    note: "Old habits can change. Make the right behavior pay better than the wrong one, every time.",
  },
];

export type TrainingDrill = {
  id: string;
  /** Library guide slug. Also the key into trainingVideos. */
  slug: string;
  /** Short label on the challenge chip. */
  chip: string;
  /** Card heading: the problem, in the owner's words. */
  problem: string;
  /** The behavior being taught. */
  goal: string;
  /** Life stages where this drill is a good place to start. */
  startsAt: readonly Exclude<TrainingStageId, "all">[];
  /** A Leo Says No Short on YouTube that fits this problem (link only). */
  leo: { id: string; caption: string };
  /** AI-animated Leo clip of the rule being broken: public/videos/training/leo-before-<id>.mp4 (+ -poster.jpg). */
  before: { caption: string; /** Leo's voiceover line (Lip voice), also burned in as captions. */ line: string };
  /** A Golden owner's confession, for personality. */
  confession: string;
  /** Three plain steps, condensed from the training video. */
  steps: readonly [string, string, string];
  /** Verified ASINs from src/data/amazon-picks.ts, with why each is in this kit. */
  kit: readonly { asin: string; why: string }[];
};

export const trainingDrills: readonly TrainingDrill[] = [
  {
    id: "jumping",
    slug: "jumping",
    chip: "Jumping on guests",
    problem: "Jumping on people",
    goal: "Four paws on the floor to say hello",
    startsAt: ["puppy", "adolescent"],
    before: { caption: "Leo answers the door before you can. With his whole body.", line: "Personal space is a myth. Welcome to my house." },
    confession: "Yes, he knows “off.” No, he does not care when guests walk in.",
    leo: {
      id: "MSQNZGj65Sc",
      caption: "Leo hears the doorbell… on TV. A real guest at the door is the same big moment, with paws.",
    },
    steps: [
      "When paws come up, turn away and go quiet. No eye contact, no talking.",
      "The second all four paws touch down (or he sits), turn back and say hello.",
      "Greet at his level with a treat and calm petting, only while the paws stay down.",
    ],
    kit: [
      { asin: "B000H0ZJIG", why: "Small, soft treats to pay for four paws down." },
      { asin: "B0CQQF67P1", why: "A pouch keeps rewards at your hip, ready at the door." },
      { asin: "B0GG92XCQT", why: "A gate manages the first ten seconds when guests walk in." },
    ],
  },
  {
    id: "pulling",
    slug: "loose-leash-walking",
    chip: "Pulling on leash",
    problem: "Pulling on the leash",
    goal: "A slack leash from the door to the corner",
    startsAt: ["adolescent", "adult"],
    before: { caption: "Leo, the furry sled dog, has somewhere to be.", line: "I don’t pull. You just walk terribly slow." },
    confession: "He doesn’t mean to pull. He just has urgent business 40 feet ahead.",
    leo: {
      id: "U0vWMnoPGEw",
      caption: "Leo goes on strike during the walk. A tight leash and a stubborn Golden are the same standoff.",
    },
    steps: [
      "Start indoors: reward him for standing next to you on a slack leash.",
      "Outside, the moment he pulls, stop and plant your feet. Wait for slack.",
      "Praise and treat at your side when the leash loosens, then walk on. Let sniffing be a reward too.",
    ],
    kit: [
      { asin: "B01M8JT6FT", why: "A no-pull harness with front and back clips." },
      { asin: "B099WM7ZT7", why: "A 6 ft rope leash with a padded handle." },
      { asin: "B0D9GFLLYP", why: "A 2-cup magnetic treat pouch for rewards at your side." },
    ],
  },
  {
    id: "counter-surfing",
    slug: "counter-surfing",
    chip: "Counter surfing",
    problem: "Counter surfing",
    goal: "Four feet on the floor while you cook",
    startsAt: ["adolescent", "adult"],
    before: { caption: "Paws on the counter. Eyes on the sandwich. Innocence: claimed.", line: "Unattended sandwich on the counter. Legally, that’s mine." },
    confession: "The sandwich was unattended for four seconds. He considers that an invitation.",
    leo: {
      id: "pocH_GtvxaA",
      caption: "Leo hears a cheese wrapper. If food is in reach, the kitchen is next on his list.",
    },
    steps: [
      "Prevention first: food lives in the fridge or a cabinet, never at the edge of the counter.",
      "While you cook, send him to a mat, a gate, or a leash, and pay him there with part of his dinner.",
      "If he steals something safe, do not chase. Toss kibble away and trade.",
    ],
    kit: [
      { asin: "B0GG92XCQT", why: "A tall gate keeps the kitchen off-limits while you cook." },
      { asin: "B09FPTDBRZ", why: "A lick mat gives him a calm job on his mat." },
      { asin: "B00N54E9MI", why: "A stuffable toy turns part of his dinner into a reward." },
    ],
  },
  {
    id: "recall",
    slug: "recall",
    chip: "Ignoring recall",
    problem: "Ignoring “come”",
    goal: "A fast, happy U-turn when you call",
    startsAt: ["puppy", "adolescent"],
    before: { caption: "A squirrel said hi. Leo has left the conversation.", line: "Did you say come? Sorry, I heard squirrel." },
    confession: "He comes every single time. Unless anything at all is more interesting.",
    leo: {
      id: "acrsbv7UA_8",
      caption: "Operation Squirrel: Leo versus a squirrel. Your voice has to beat that, so make coming back the best offer.",
    },
    steps: [
      "In a quiet room, say “come” once and deliver a treat. Repeat until it is automatic.",
      "Toss a treat a short way and call him back as he turns. Add a few steps so he chases you.",
      "Outside, use a long line in a safe, enclosed area. Treat before you touch the collar.",
    ],
    kit: [
      { asin: "B072MNCJ8K", why: "A 30 ft training line for safe freedom (use it with a harness)." },
      { asin: "B000H0ZJIG", why: "Soft, low-calorie treats that are quick to eat." },
      { asin: "B0CQQF67P1", why: "A pouch keeps treats close enough to pay the instant he arrives." },
    ],
  },
  {
    id: "settle",
    slug: "settle-and-place",
    chip: "Won’t settle",
    problem: "Won’t settle, always wound up",
    goal: "Lying on a mat while life goes on",
    startsAt: ["puppy", "adult"],
    before: { caption: "Everyone is relaxing except the zoomie department.", line: "Relaxing? No thank you. Watch me do another lap." },
    confession: "He has two speeds: asleep and laps around the coffee table.",
    leo: {
      id: "Vomr49VdOhY",
      caption: "Leo joins the staff meeting. Calm is a skill: this drill teaches him to park on a mat instead.",
    },
    steps: [
      "Pick one mat and leave it where you actually need it. Guide him on.",
      "When he lies down, or simply stays, mark it and pay. Release him before he leaves on his own.",
      "Use it while you cook or eat. If he will not settle, make it easier and end while it is still easy.",
    ],
    kit: [
      { asin: "B07PF1LDMP", why: "An elevated cot makes a clear, comfortable “place”." },
      { asin: "B09D2XLCNK", why: "A washable large bed for the room where you spend the evening." },
      { asin: "B09FPTDBRZ", why: "A lick mat rewards him for staying put." },
    ],
  },
  {
    id: "drop-it",
    slug: "drop-it-and-leave-it",
    chip: "Stealing / won’t drop it",
    problem: "Stealing things and won’t give them back",
    goal: "A happy trade instead of a tug-of-war",
    startsAt: ["puppy", "adult"],
    before: { caption: "One sock, one victory lap, zero intention of giving it back.", line: "It’s my sock now. You can negotiate with my lawyer." },
    confession: "We own eleven single socks. He owns the twelfth.",
    leo: {
      id: "0UJ4GTmXAzc",
      caption: "Leo is the reason you only have one sock. The fix is a trade, not a chase.",
    },
    steps: [
      "Start with a low-value toy and a few seconds of play. Hold a treat at his nose.",
      "When the toy falls, mark and pay. While he eats, the toy goes behind your back.",
      "Give the toy back. Add the words “drop it” once he drops at the sight of the treat.",
    ],
    kit: [
      { asin: "B000H0ZJIG", why: "Soft treats for the trade." },
      { asin: "B0017JDGZO", why: "A rope tug for supervised play that teaches letting go." },
      { asin: "B0002DHNZA", why: "A sturdy rubber toy he can have instead of your socks." },
    ],
  },
];

/** Number of days in the printable 7-Day Fix. */
export const TRACKER_DAYS = 7;

/** What to do on each day, as an index into a drill's three steps (day 7 is the real-life test). */
export const trackerPlan: readonly { day: number; stepIndex: 0 | 1 | 2 | null; label: string }[] = [
  { day: 1, stepIndex: 0, label: "Step 1, in a quiet room" },
  { day: 2, stepIndex: 0, label: "Step 1 again, a little longer" },
  { day: 3, stepIndex: 1, label: "Step 2, in the same room" },
  { day: 4, stepIndex: 1, label: "Step 2, with a small distraction" },
  { day: 5, stepIndex: 2, label: "Step 3, new spot in the house" },
  { day: 6, stepIndex: 2, label: "Step 3, out in real life" },
  { day: 7, stepIndex: null, label: "Real-life test, then celebrate" },
];
