export type Challenge = {
  id: string;
  name: string;
  place: string;
  neighborhood: string;
  xp: number;
  distance: string;
  mood: string;
  image: string;
};

export const challenges: Challenge[] = [
  { id: "history-unlocked", name: "History Unlocked", place: "Acorn Street", neighborhood: "Beacon Hill", xp: 180, distance: "0.6 mi", mood: "Legends & Legacy", image: "/challenges/acorn-street.jpg" },
  { id: "rest-in-famous", name: "Rest in Famous", place: "Granary Burying Ground", neighborhood: "Downtown", xp: 60, distance: "0.9 mi", mood: "Legends & Legacy", image: "/challenges/granary-burying-ground.jpg" },
  { id: "coded-boston", name: "Coded Boston", place: "Zakim Bridge", neighborhood: "West End", xp: 120, distance: "1.4 mi", mood: "Views & Hidden Gems", image: "/challenges/zakim-bridge.jpg" },
  { id: "bleacher-bar", name: "Bleacher Bar", place: "Fenway Park, Gate C", neighborhood: "Fenway", xp: 110, distance: "2.1 mi", mood: "Sports & Icons", image: "/challenges/fenway-park.jpg" },
  { id: "boston-public-market", name: "Boston Public Market", place: "Boston Public Market", neighborhood: "Haymarket", xp: 40, distance: "1.1 mi", mood: "Eats & Treats", image: "/challenges/boston-public-market.jpg" },
];

export type Reward = { id: string; title: string; venue: string; cost: number };

export const rewards: Reward[] = [
  { id: "time-out", title: "Free drink on arrival", venue: "Time Out Market", cost: 500 },
  { id: "royale", title: "Skip the line, entry covered", venue: "Royale", cost: 750 },
];

export type Player = { rank: number; name: string; xp: number };

export const leaders: Player[] = [
  { rank: 1, name: "Priya", xp: 3730 },
  { rank: 2, name: "Richard", xp: 2635 },
  { rank: 3, name: "Devanshi", xp: 1355 },
];

export const stats = [
  { label: "tasks live", value: 106 },
  { label: "challenges", value: 26 },
  { label: "venue partners", value: 18 },
];

export const onboardingSteps = [
  { title: "Pick your neighborhood", body: "Beacon Hill, Fenway, the Seaport. Start where you already are." },
  { title: "Turn on location", body: "We only check it when you claim a challenge, to prove you showed up." },
  { title: "Complete your first challenge", body: "Snap the photo, bank the XP, watch your name enter the board." },
];

export const nearby = {
  name: "Cannoli Run",
  place: "Mike's Pastry, North End",
  xp: 200,
  distance: "0.4 mi",
};