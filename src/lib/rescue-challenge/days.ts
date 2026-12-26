import type { GoldenId, RescueDay } from "./types";

export const rescueDays: readonly RescueDay[] = [
  {
    day: 1,
    title: "Coming Home",
    kicker: "Day 1",
    stories: {
      barnaby:
        "{name} steps out of the car slowly, gray around the muzzle, and waits at the threshold as if asking whether this house is really theirs. The neighbors have already texted: “Can we come meet them?”",
      sunny:
        "{name} hits the driveway like a celebration, leash wrapped twice around your legs. Three neighbors are already waving from the sidewalk, phones out, ready to say hello.",
      clover:
        "{name} is five months old and very small against the doorway. The refrigerator hums, a car door slams, and they press against your shoe. Someone next door wants to bring the kids over.",
    },
    choices: [
      {
        id: "quiet-rooms",
        label: "Give one or two quiet rooms, a bed, water, and time to sniff.",
        reaction: "{name} takes a slow lap, then finds the bed. The house can wait.",
        takeaway:
          "The first days are for the household, a small map of the house, and rest. Visitors can wait until a rescue Golden is eating and sleeping.",
        delta: { trust: 12, comfort: 14 },
        link: { href: "/library/first-30-days-rescue", label: "The first 30 days with a rescue Golden" },
      },
      {
        id: "yard-then-rest",
        label: "Take a short yard tour with just the household, then go back inside to rest.",
        reaction: "{name} sniffs the grass, then looks for the door. A small outing is enough for today.",
        takeaway:
          "A short, dull routine — same door, same bowl, same people — helps a new Golden settle. Freedom of the whole block can come later.",
        delta: { trust: 8, comfort: 8 },
        link: { href: "/library/puppy-proofing", label: "Puppy-proofing a house for a Golden" },
      },
      {
        id: "welcome-party",
        label: "Invite the neighbors in so everyone can welcome them properly.",
        reaction: "{name} is polite, then overwhelmed. A Golden who loves people can still be exhausted by a new life.",
        takeaway:
          "A welcome party feels kind. For a newly arrived rescue, it is usually too much, too soon. Meet the street after the dog is settled.",
        delta: { trust: 1, comfort: -8 },
        link: { href: "/library/first-30-days-rescue", label: "The first 30 days with a rescue Golden" },
      },
    ],
  },
  {
    day: 2,
    title: "First Meals & Kitchen Safety",
    kicker: "Day 2",
    stories: {
      barnaby:
        "Breakfast is the food the rescue sent, still in the labeled bag. {name} eats slowly, then watches the toast on the counter with the patience of a senior who has learned that kitchens drop things.",
      sunny:
        "{name} inhales breakfast and immediately checks the floor for crumbs. Last night’s pizza box is still on the stove, and a chocolate bar is peeking out of a grocery bag.",
      clover:
        "{name} sniffs the bowl, then looks at you. The rescue’s food is unfamiliar in this kitchen, and a dropped grape from lunch is still under the table.",
    },
    choices: [
      {
        id: "keep-rescue-food",
        label: "Keep the rescue’s food for now, measure the meals, and put people-food out of reach.",
        reaction: "{name} finishes the bowl and sighs. Their stomach gets a quiet day, which is a gift.",
        takeaway:
          "Keep the food the rescue was feeding until the dog is settled. Chocolate, grapes, raisins, and xylitol are not treats.",
        delta: { trust: 10, comfort: 12 },
        link: { href: "/library/switching-dog-food", label: "Switching foods without an upset stomach" },
      },
      {
        id: "slow-switch",
        label: "If you must change foods, mix a little of the new bag into the old, and skip table scraps.",
        reaction: "{name} notices the new smell, then eats. A gradual mix is kinder than a sudden swap.",
        takeaway:
          "A new house plus a new bag of food is a common cause of diarrhea. Mix more of the new food in over several days, and call your vet if the dog is already sick.",
        delta: { trust: 8, comfort: 7 },
        link: { href: "/library/treats-and-table-scraps", label: "Treats and table scraps" },
      },
      {
        id: "celebration-plate",
        label: "Share a celebration plate of last night’s leftovers so they feel at home.",
        reaction: "{name} is delighted. Delight is not the same as a safe first week of meals.",
        takeaway:
          "Goldens will happily eat from the table. Scraps add calories, and some people-foods are dangerous. Save the celebration for a dog-safe chew.",
        delta: { trust: 3, comfort: -6 },
        link: { href: "/library/common-poisons", label: "Chocolate, xylitol, and other poisons" },
      },
    ],
  },
  {
    day: 3,
    title: "Vet & Wellness Check",
    kicker: "Day 3",
    stories: {
      barnaby:
        "The clinic called to confirm tomorrow’s baseline visit. {name} stands stiffly after the nap, and you have a folder of rescue papers that is only half complete. This game cannot examine a dog. A veterinarian can.",
      sunny:
        "{name} has never, as far as anyone knows, had a calm car ride to a clinic. The rescue sent vaccine dates on a crumpled sheet. You want a first wellness visit, not a diagnosis from a game.",
      clover:
        "The shelter said {name} still needs the rest of a puppy vaccine series. You have questions written on a sticky note. The visit is for a veterinarian to examine this puppy, not for anyone to guess from a story.",
    },
    choices: [
      {
        id: "bring-records",
        label: "Bring every record, a note of appetite and stiffness, and let the veterinarian lead the exam.",
        reaction: "{name} leans on your leg in the waiting room. You are ready to listen, not to diagnose.",
        takeaway:
          "Book the baseline visit early. Bring rescue records, mention that this is a newly adopted Golden, and ask what the clinic wants to recheck. This is education, not a diagnosis.",
        delta: { trust: 10, comfort: 9 },
        link: { href: "/library/wellness-visit-checklist", label: "How to use a wellness visit" },
      },
      {
        id: "question-list",
        label: "Write a short list: what the rescue already did, and what you should watch at home.",
        reaction: "{name} watches you pack the folder. A clear list makes the visit calmer for everyone.",
        takeaway:
          "A useful visit includes appetite, stool, ears, lumps with dates, and the names of foods and preventives. Ask the clinic what they want for this dog’s age.",
        delta: { trust: 8, comfort: 7 },
        link: { href: "/library/adoption-medical-records", label: "Medical records to request at adoption" },
      },
      {
        id: "wait-and-see",
        label: "Wait a few weeks to see how they settle before any clinic visit.",
        reaction: "{name} might settle. Waiting also means a new limp, a missed vaccine, or a leftover medicine stays a guess.",
        takeaway:
          "The first veterinary visit is part of the adoption. Do not start a leftover medication at a guessed dose. Call the clinic, and call sooner if something looks wrong.",
        delta: { trust: 2, comfort: -4 },
        link: { href: "/care-guide", label: "The Golden Care Guide" },
      },
    ],
  },
  {
    day: 4,
    title: "First Walk",
    kicker: "Day 4",
    stories: {
      barnaby:
        "The park path is quiet this morning. {name} walks carefully, as if the joints need a minute after the car. Tennis balls wait on the grass. So do chocolate wrappers, salt patches, dropped grapes, and a squirrel with opinions.",
      sunny:
        "{name} hits the path at full joy, leash tight, nose everywhere. The walk can be a game: collect the good things, dodge the hazards, and come home before the zoomies turn into panic.",
      clover:
        "The park is louder than the shelter yard. {name} startles at a bike bell, then spots a tennis ball and forgets to be afraid for one second. The path still holds real hazards.",
    },
    choices: [
      {
        id: "short-sniff",
        label: "Keep the walk short, let them sniff, reward check-ins, and head home before they are fried.",
        reaction: "{name} shakes off the path and looks for water. A short first walk is a successful first walk.",
        takeaway:
          "Loose-leash walking starts small. Sniffing is work for a Golden’s nose, and a tired rescue does not need a tour of the whole park on day four.",
        delta: { trust: 12, comfort: 11 },
        link: { href: "/library/loose-leash-walking", label: "Loose-leash walking for a Golden Retriever" },
      },
      {
        id: "yard-then-block",
        label: "Practice a few leash turns in the yard, then try one quiet block.",
        reaction: "{name} figures out that walking beside you makes the walk continue. The squirrel can wait.",
        takeaway:
          "Pay the slack leash. Letting a pull keep working is how pulling stays. A quiet block is enough practice for a first outing.",
        delta: { trust: 9, comfort: 8 },
        link: { href: "/library/paw-care", label: "Paw care and pad cracks" },
      },
      {
        id: "busy-dog-park",
        label: "Go straight to the busy dog park so they can finally get the energy out.",
        reaction: "{name} is flooded with dogs, dropped food, and noise. Energy out is not the same as feeling safe.",
        takeaway:
          "A dog park is a lot of greetings, dropped snacks, and unknown dogs. For a first walk, a quiet path is kinder. Watch for chocolate, grapes, and ice melt on the way.",
        delta: { trust: 2, comfort: -7 },
        link: { href: "/library/antifreeze-and-ice-melt", label: "Antifreeze and ice melt" },
      },
    ],
  },
  {
    day: 5,
    title: "Building Confidence",
    kicker: "Day 5",
    stories: {
      barnaby:
        "After a nap, {name} stands slowly and does not want to be hurried. Then the doorbell rings. They look at you, not the door, waiting to see what kind of person you are going to be.",
      sunny:
        "A sandwich lands on the counter for thirty seconds. {name} is already sitting like a professional thief, tail sweeping the floor. Later, a delivery truck backfires outside.",
      clover:
        "The vacuum comes out of the closet. {name} vanishes behind the sofa. When the doorbell rings, they shake, then peek, then hide again.",
    },
    choices: [
      {
        id: "reinforce-calm",
        label: "Pay the calm choice: a treat for four paws on the floor, a safe spot for noise, no scolding.",
        reaction: "{name} tries the easier behavior again. Confidence grows when the right choice pays.",
        takeaway:
          "Counter surfing is paid for by the food. Loud-noise fear gets worse if you flood the dog. Reward the calm, and practice a safe place before the next storm of sound.",
        delta: { trust: 12, comfort: 12 },
        link: { href: "/library/counter-surfing", label: "Counter surfing and stealing food" },
      },
      {
        id: "manage-and-space",
        label: "Manage the room — food put away, vacuum later — and sit nearby without forcing a greeting.",
        reaction: "{name} comes out when the room is boring again. Space is a kind of training.",
        takeaway:
          "Management is not failure. Put the sandwich away, give a shy Golden a retreat, and do not drag them toward the thing that scared them.",
        delta: { trust: 9, comfort: 10 },
        link: { href: "/library/noise-fear", label: "Fear of thunderstorms and fireworks" },
      },
      {
        id: "push-through",
        label: "Hold them through the noise and tell them firmly to leave the counter alone.",
        reaction: "{name} goes still. Still is not the same as feeling safe, and a scolding does not teach a better habit.",
        takeaway:
          "Flooding a fearful dog with noise, or chasing a food thief through the house, usually makes the next round harder. Teach a trade, and keep scary things short.",
        delta: { trust: -2, comfort: -8 },
        link: { href: "/training", label: "Training & Activities" },
      },
    ],
  },
  {
    day: 6,
    title: "Coat, Ears & Gentle Grooming",
    kicker: "Day 6",
    stories: {
      barnaby:
        "{name}’s feathering has a few mats behind the ears, and the senior joints do not love a long stand. The brush is on the table. So is a towel, if this turns into a wrestling match.",
      sunny:
        "{name} thinks the brush is a toy and the ear check is a game of keep-away. The coat is dusty from the park, and one ear feels warmer than the other.",
      clover:
        "{name} has never been brushed for more than a few seconds. The puppy coat is soft, the ears flop, and they watch your hands as if hands might still be a surprise.",
    },
    choices: [
      {
        id: "short-pleasant",
        label: "Brush for a few calm minutes, check the ears gently, and stop while it is still pleasant.",
        reaction: "{name} leans into the last stroke. Grooming becomes something that happens with you, not to you.",
        takeaway:
          "Short, frequent brushing beats a rare marathon. Look at the ears, and call your vet if you see odor, discharge, or a lot of head shaking. Do not pour random cleaners into an ear.",
        delta: { trust: 11, comfort: 12 },
        link: { href: "/library/grooming-and-shedding", label: "Grooming and shedding" },
      },
      {
        id: "easy-spots-first",
        label: "Start with the easy spots — chest and shoulders — and save the mats for another day.",
        reaction: "{name} allows the easy places. Trust is built in the places that already feel good.",
        takeaway:
          "A Golden’s double coat needs regular brushing, especially in a shed. Work up to feathering and paws. A professional groomer can help with mats you cannot lift kindly.",
        delta: { trust: 8, comfort: 8 },
        link: { href: "/library/how-often-to-brush", label: "How often to brush a Golden" },
      },
      {
        id: "marathon-bath",
        label: "Give a full bath, nail trim, and ear clean all at once so it is over with.",
        reaction: "{name} endures it. Next time, the brush may already mean “too much.”",
        takeaway:
          "Stacking every grooming job into one long session is a lot for a new rescue. Split the work, keep it short, and let a veterinarian advise on ears that look sore.",
        delta: { trust: 1, comfort: -7 },
        link: { href: "/library/ear-infections", label: "Ear infections in Golden Retrievers" },
      },
    ],
  },
  {
    day: 7,
    title: "Adoption Day",
    kicker: "Day 7",
    stories: {
      barnaby:
        "A week ago {name} waited at the threshold. This morning they sigh onto the bed you chose, then look up as if the house has a name now. Forever is a quiet word, and it fits.",
      sunny:
        "{name} still has opinions about the leash, and also a favorite nap square of sun. The stray who arrived as a whirlwind is learning the shape of a home.",
      clover:
        "The vacuum is still a villain, but {name} now takes a treat from your hand after the doorbell. Five months old, and already practicing brave.",
    },
    choices: [
      {
        id: "quiet-forever",
        label: "Keep the day quiet: a favorite walk, a first portrait, and rest in the rooms they know.",
        reaction: "{name} settles as if they have always belonged here. The celebration can be small and still be real.",
        takeaway:
          "Adoption day does not have to be a party. A settled Golden, a photograph, and a record of where they came from are a true beginning.",
        delta: { trust: 10, comfort: 11 },
        link: { href: "/library/adopting-a-golden-retriever", label: "Adopting a Golden Retriever" },
      },
      {
        id: "one-calm-friend",
        label: "Invite one calm friend to sit on the floor and ignore the dog until the dog comes over.",
        reaction: "{name} sniffs a sleeve, then returns to you. One gentle visitor is a lesson, not a crowd.",
        takeaway:
          "Social time can grow slowly. Let the dog choose the greeting. A Golden who is still settling does not owe anyone a performance.",
        delta: { trust: 7, comfort: 6 },
        link: { href: "/golden-retriever-rescues", label: "Golden Retriever rescues by state" },
      },
      {
        id: "big-party",
        label: "Throw a big adoption party so everyone can meet the new family member.",
        reaction: "{name} is passed from hug to hug. Joy for the people can still be a long day for the dog.",
        takeaway:
          "A crowd is a lot of hands, noise, and dropped food. Celebrate with the household first. The wider circle can meet a Golden who already feels at home.",
        delta: { trust: 2, comfort: -6 },
        link: { href: "/library/first-30-days-rescue", label: "The first 30 days with a rescue Golden" },
      },
    ],
  },
];

export function getDay(day: number): RescueDay {
  const chapter = rescueDays.find((entry) => entry.day === day);
  if (!chapter) throw new Error(`Unknown rescue day: ${day}`);
  return chapter;
}

export function fillName(template: string, name: string): string {
  return template.replaceAll("{name}", name);
}

export function storyFor(day: number, goldenId: GoldenId, name: string): string {
  return fillName(getDay(day).stories[goldenId], name);
}

export function allCareLinks(): { href: string; label: string }[] {
  return rescueDays.flatMap((day) => day.choices.map((choice) => choice.link));
}
