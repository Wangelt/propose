export const FOOD_OPTIONS = [
  { id: "italian", label: "Italian", emoji: "🍝", blurb: "candlelight & shared forks" },
  { id: "sushi", label: "Sushi", emoji: "🍣", blurb: "slow bites, soft glances" },
  { id: "burgers", label: "Burgers", emoji: "🍔", blurb: "laughing with sauce on our lips" },
  { id: "pizza", label: "Pizza", emoji: "🍕", blurb: "one slice, two hearts" },
  { id: "thai", label: "Thai", emoji: "🍜", blurb: "warm bowls, warmer company" },
  { id: "desserts", label: "Desserts", emoji: "🍰", blurb: "sweet first — always" },
  { id: "momos", label: "Momos", emoji: "🥟", blurb: "steamy bites & shared smiles" },
  { id: "brunch", label: "Brunch", emoji: "🥞", blurb: "lazy light & soft mornings" },
] as const;

export const FEAST_REVEALS: Record<
  (typeof FOOD_OPTIONS)[number]["id"],
  { title: string; line: string; whisper: string }
> = {
  italian: {
    title: "Pasta under candlelight",
    line: "I'll twirl the noodles. You steal the last bite. Fair?",
    whisper: "wine-soft evenings · just us",
  },
  sushi: {
    title: "Slow bites, softer glances",
    line: "Every roll a tiny gift — and every pause, an excuse to look at you.",
    whisper: "quiet tables · loud hearts",
  },
  burgers: {
    title: "Messy, perfect, real",
    line: "Sauce on our fingers, laughter between bites — my favorite kind of romance.",
    whisper: "no dress code · only smiles",
  },
  pizza: {
    title: "One slice, two hearts",
    line: "I'll let you have the corner piece. That's how you know it's love.",
    whisper: "shared crust · shared secrets",
  },
  thai: {
    title: "Warm bowls, warmer nights",
    line: "A little spice, a little sweet — exactly how you make me feel.",
    whisper: "steam rising · hands almost touching",
  },
  desserts: {
    title: "Sweet first, always",
    line: "Skip dinner? For you, I'd start with cake and never look back.",
    whisper: "sugar on lips · soft promises",
  },
  momos: {
    title: "Steamy little hugs",
    line: "I'll burn my tongue on the first one just to watch you laugh — worth it every time.",
    whisper: "hot filling · warmer hearts",
  },
  brunch: {
    title: "Lazy light & you",
    line: "Late mornings, syrup smiles, nowhere else to be but here with you.",
    whisper: "sunlit tables · sleepy love",
  },
};

export type DaySlot = "morning" | "afternoon" | "evening" | "night";

export const ACTIVITY_OPTIONS = [
  {
    id: "keventers",
    label: "Keventer's Terrace",
    emoji: "☕",
    blurb: "milkshakes with a mountain view",
    slots: ["afternoon", "evening", "night"] as const satisfies readonly DaySlot[],
  },
  {
    id: "movie-night",
    label: "Movie Night",
    emoji: "🎬",
    blurb: "popcorn, blanket, your shoulder",
    slots: ["afternoon", "evening", "night"] as const satisfies readonly DaySlot[],
  },
  {
    id: "chowrasta",
    label: "Chowrasta",
    emoji: "🌃",
    blurb: "lights, chill wind, slow walks",
    slots: ["afternoon", "evening", "night"] as const satisfies readonly DaySlot[],
  },
  {
    id: "bike-ride",
    label: "Bike Ride",
    emoji: "🏍️",
    blurb: "wind in our hair, hills ahead",
    slots: ["morning", "afternoon", "evening"] as const satisfies readonly DaySlot[],
  },
  {
    id: "my-home",
    label: "My Home",
    emoji: "🏠",
    blurb: "blankets, bad movies, best company",
    slots: ["afternoon", "evening", "night"] as const satisfies readonly DaySlot[],
  },
  {
    id: "your-home",
    label: "Your Home",
    emoji: "🏡",
    blurb: "where you feel safest — take me there",
    slots: ["afternoon", "evening", "night"] as const satisfies readonly DaySlot[],
  },
  {
    id: "somewhere-far",
    label: "Somewhere Far",
    emoji: "✈️",
    blurb: "pack light. bring your heart.",
    slots: ["morning", "afternoon", "evening", "night"] as const satisfies readonly DaySlot[],
  },
  {
    id: "get-married",
    label: "Get Married…?",
    emoji: "💍",
    blurb: "too soon? …asking for a friend",
    slots: ["morning", "afternoon", "evening", "night"] as const satisfies readonly DaySlot[],
  },
] as const;

export const ACTIVITY_REVEALS: Record<
  (typeof ACTIVITY_OPTIONS)[number]["id"],
  { title: string; line: string; whisper: string }
> = {
  keventers: {
    title: "Milkshakes with a view",
    line: "Keventer's terrace, cold air, warm drinks — and your smile stealing the whole panorama.",
    whisper: "classic Darjeeling date · elevated",
  },
  "movie-night": {
    title: "Lights down, hearts up",
    line: "We'll pick something terrible on purpose — so the best part of the night can still be us.",
    whisper: "shared blanket · stolen glances",
  },
  chowrasta: {
    title: "Chowrasta, slowly",
    line: "We'll wander until the town twinkles — a night that feels written for two.",
    whisper: "Mall Road hush · hand in hand",
  },
  "bike-ride": {
    title: "Hold on tight",
    line: "You behind me, hills ahead, and every turn an excuse to feel closer.",
    whisper: "engine soft · hearts louder",
  },
  "my-home": {
    title: "Come over",
    line: "No fancy plans — just my place, your laugh, and the kind of quiet that feels like forever.",
    whisper: "socks optional · heart required",
  },
  "your-home": {
    title: "Invite me in",
    line: "Your world, your corners, your comfort — I'd feel lucky just to sit there with you.",
    whisper: "your space · my favorite place",
  },
  "somewhere-far": {
    title: "Anywhere, if it's you",
    line: "Train, flight, or wrong turn — as long as the destination includes your hand in mine.",
    whisper: "maps later · yes first",
  },
  "get-married": {
    title: "Okay wait— hear me out",
    line: "I'm not fully joking… and I'm also blushing at my screen. If you tap this, my heart does something illegal.",
    whisper: "too soon? · still hoping · softly dying",
  },
};

/** Map clock time → which plans still make sense. */
export function slotFromTime(time: string): DaySlot {
  const hour = Number(time?.split(":")[0] ?? 12);
  if (hour < 11) return "morning";
  if (hour < 16) return "afternoon";
  if (hour < 20) return "evening";
  return "night";
}

export function activitiesForTime(time: string) {
  const slot = slotFromTime(time);
  return ACTIVITY_OPTIONS.filter((a) =>
    (a.slots as readonly DaySlot[]).includes(slot),
  );
}

export function slotLabel(slot: DaySlot) {
  switch (slot) {
    case "morning":
      return "morning vibes";
    case "afternoon":
      return "a soft afternoon";
    case "evening":
      return "golden evening";
    case "night":
      return "a late soft night";
  }
}

export const LOVE_NOTES = [
  "I practiced this question in the mirror. Twice.",
  "Saying yes unlocks exclusive boyfriend privileges.",
  "No is currently experiencing technical difficulties.",
  "This app has one correct answer. Hint: it's pink.",
  "I already checked the weather for our date. Just saying.",
];

export const DODGE_TEASES = [
  "Nice try 💕",
  "The button has trust issues…",
  "It's allergic to rejection",
  "Even gravity said no to your no",
  "Okay that was impressive. Still no.",
  "Fate redirected you to YES →",
  "Error 404: No not found",
];

export const DATE_FORTUNES = [
  "Fortune says: laughter will break out before the drinks arrive.",
  "The stars say someone is about to become your favorite story.",
  "Warning: side effects may include butterflies and soft smiles.",
  "Predicted highlight: that one quiet moment that feels loud.",
  "Compatibility check: 100%. Science agrees. Don't argue.",
];

export type FoodId = (typeof FOOD_OPTIONS)[number]["id"];
export type ActivityId = (typeof ACTIVITY_OPTIONS)[number]["id"];

export type DatePlanInput = {
  selectedDate: string;
  selectedTime: string;
  foodChoice: string;
  activityChoice: string;
};

export function pickRandom<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)]!;
}

export function fortuneForId(id?: string) {
  if (!id) return pickRandom(DATE_FORTUNES);
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = (hash + id.charCodeAt(i) * (i + 1)) % DATE_FORTUNES.length;
  return DATE_FORTUNES[hash]!;
}
