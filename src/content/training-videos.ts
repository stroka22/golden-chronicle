export type TrainingVideo = {
  /** File name stem in public/videos/training (…-v1.mp4) and posters/. */
  id: string;
  title: string;
  /** Display duration, m:ss. */
  duration: string;
  /** ISO 8601 duration for structured data. */
  isoDuration: string;
  /** The narration, one line per caption, for the transcript. */
  narration: string[];
};

const JUMPING: TrainingVideo = {
  id: "jumping-v1",
  title: "Stop jumping on people",
  duration: "0:34",
  isoDuration: "PT34S",
  narration: [
    "Stop jumping on people.",
    "Step one. When the paws come up, take the attention away. Turn away, and go quiet.",
    "Step two. When all four paws touch the floor, or the dog sits, turn back.",
    "Step three. Now greet: a treat, down at the dog's level.",
    "Step four. Calm praise and petting, while the paws stay down.",
    "Be consistent. Full guide at goldenchronicle.com."
],
};

const DOOR_GREETINGS: TrainingVideo = {
  id: "door-greetings-v1",
  title: "Polite door greetings",
  duration: "0:36",
  isoDuration: "PT36S",
  narration: [
    "Polite door greetings.",
    "Step one. Manage the first ten seconds: a leash, a gate, or a mat a few feet back.",
    "Step two. Ask for the sit as you walk in the door, before the bounce builds.",
    "Step three. Or scatter a few treats on the floor. A sniffing dog isn't jumping.",
    "Step four. Guests ignore the dog until you say hello. Then greet four paws on the floor.",
    "Manage the door until it's boring. Full guide at goldenchronicle.com."
],
};

const COUNTER_SURFING: TrainingVideo = {
  id: "counter-surfing-v1",
  title: "Stop counter surfing",
  duration: "0:35",
  isoDuration: "PT35S",
  narration: [
    "Stop counter surfing.",
    "Step one. Prevention first. Food lives in the fridge or a cabinet, not on the counter.",
    "Step two. While you cook, your dog can be on a mat, behind a gate, or on a leash.",
    "Step three. Pay them for staying there, with a portion of their own dinner.",
    "Step four. If something safe is stolen, don't chase. Toss kibble away, and trade.",
    "Four feet on the floor gets paid. Full guide at goldenchronicle.com."
],
};

const RECALL: TrainingVideo = {
  id: "recall-v1",
  title: "Come when called",
  duration: "0:36",
  isoDuration: "PT36S",
  narration: [
    "Come when called.",
    "Step one. In a quiet room, say come once, and deliver a treat.",
    "Step two. Toss a treat a short way, and call again when your dog turns back.",
    "Step three. Add a step or two, so your dog chases you. Pay when they catch you.",
    "Step four. Outside, use a long line in a safe, enclosed area. Treat before you touch the collar.",
    "Make coming back the best offer. Full guide at goldenchronicle.com."
],
};

const LOOSE_LEASH_WALKING: TrainingVideo = {
  id: "loose-leash-walking-v1",
  title: "Loose-leash walking",
  duration: "0:37",
  isoDuration: "PT37S",
  narration: [
    "Loose-leash walking.",
    "Step one. Start indoors. Reward standing near you on a slack leash.",
    "Step two. Outside, the moment your dog pulls, stop and plant your feet.",
    "Step three. Wait for a slack leash and a look back. Then praise, treat at your side, and go on.",
    "Step four. Reward the polite steps, too. A chance to sniff can be the prize.",
    "A tight leash ends the walk. A slack one starts it. Full guide at goldenchronicle.com."
],
};

const SETTLE: TrainingVideo = {
  id: "settle-v1",
  title: "Settle on a mat",
  duration: "0:32",
  isoDuration: "PT32S",
  narration: [
    "Settle on a mat.",
    "Step one. Pick one mat, and leave it where you actually need it.",
    "Step two. Guide your dog on. When they lie down, or simply stay, mark it and pay.",
    "Step three. Release them before they leave on their own.",
    "Step four. Use it while you cook. If they won't settle, make it easier.",
    "End while it's still easy. Full guide at goldenchronicle.com."
],
};

const DROP_IT: TrainingVideo = {
  id: "drop-it-v1",
  title: "Drop it",
  duration: "0:35",
  isoDuration: "PT35S",
  narration: [
    "Drop it.",
    "Step one. Start with a low-value toy and a few seconds of play.",
    "Step two. Hold a high-value treat at the nose. When the toy falls, mark and pay.",
    "Step three. While your dog eats, the toy goes behind your back.",
    "Step four. Then give the toy back. Add the words once your dog drops for the sight of the treat.",
    "A trade, not a robbery. And don't chase. Full guide at goldenchronicle.com."
],
};

type VideoPlacement = {
  /** Shown under the article header, above the first section. */
  top?: TrainingVideo;
  /** Shown directly under the heading of a named section. */
  sections?: Record<string, TrainingVideo>;
};

/** Training videos by library article slug. */
export const trainingVideos: Record<string, VideoPlacement> = {
  jumping: { top: JUMPING, sections: { "The door, the guests, and the leash": DOOR_GREETINGS } },
  "counter-surfing": { top: COUNTER_SURFING },
  recall: { top: RECALL },
  "loose-leash-walking": { top: LOOSE_LEASH_WALKING },
  "settle-and-place": { top: SETTLE },
  "drop-it-and-leave-it": { top: DROP_IT },
};
