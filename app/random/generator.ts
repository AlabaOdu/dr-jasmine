export type IconName =
  | "zap"
  | "shield"
  | "bot"
  | "cloud"
  | "globe"
  | "leaf"
  | "coffee"
  | "package"
  | "cpu"
  | "wand"
  | "trending"
  | "users";

export interface Feature {
  icon: IconName;
  title: string;
  desc: string;
}

export interface Startup {
  name: string;
  category: string;
  thing: string;
  tagline: string;
  pitch: string;
  features: Feature[];
  testimonials: { quote: string; name: string; role: string }[];
  ctaLine: string;
  footerJoke: string;
  hue: number;
  stats: { value: string; label: string }[];
}

const NAME_PREFIXES = [
  "Quantum", "Hyper", "Nimbus", "Turbo", "Snack", "Pixel", "Mega", "Zen",
  "Rocket", "Cosmic", "Waffle", "Ultra", "Noodle", "Cloud", "Synergy", "Llama",
];

const NAME_SUFFIXES = [
  "ly", "ify", "Hub", "Base", "Flow", "Stack", "Loop", "Nest",
  "Forge", "Sync", "Verse", "Pod", "Deck", "Grid", "Byte", "Ops",
];

const CATEGORIES = [
  "AI-powered", "blockchain-adjacent", "artisanal", "carbon-neutral",
  "enterprise-grade", "gluten-free", "quantum-ready", "farm-to-table",
  "serverless", "hand-crafted", "vertically integrated", "suspiciously fast",
];

const THINGS = [
  "productivity", "sock management", "meeting avoidance", "cloud storage",
  "houseplant care", "sandwich logistics", "standup summarization",
  "inbox zero", "nap scheduling", "burrito delivery", "vibe monitoring",
  "spreadsheet therapy", "password forgetting", "coffee optimization",
];

const TAGLINE_TEMPLATES = [
  (t: string) => `${cap(t)}, but it actually works.`,
  (t: string) => `The future of ${t} is already here.`,
  (t: string) => `Rethink everything you know about ${t}.`,
  (t: string) => `${cap(t)} at the speed of thought.`,
  (t: string) => `Finally, ${t} that sparks joy.`,
  (t: string) => `${cap(t)} for people who have better things to do.`,
];

const PITCH_TEMPLATES = [
  (t: string, c: string) =>
    `Our ${c} platform handles your ${t} so you can focus on what matters. Or on nothing at all. We don't judge.`,
  (t: string, c: string) =>
    `Built by a team of ${t} survivors, our ${c} solution turns chaos into a gentle hum of efficiency.`,
  (t: string, c: string) =>
    `We asked 10,000 strangers about ${t}. Then we ignored them and built something ${c} anyway. You're welcome.`,
  (t: string, c: string) =>
    `Backed by investors who definitely read the pitch deck, we're making ${t} ${c} — one sprint at a time.`,
];

const FEATURES: Feature[] = [
  { icon: "zap", title: "Blazingly fast", desc: "Benchmarked against a very slow competitor we made up. We won." },
  { icon: "shield", title: "Bank-grade security", desc: "Your data is encrypted, then encrypted again, then forgotten about entirely." },
  { icon: "bot", title: "AI copilot", desc: "It watches you work and occasionally whispers 'nice' in a supportive tone." },
  { icon: "cloud", title: "Infinite scale", desc: "Scales from one user to one slightly busier user without breaking a sweat." },
  { icon: "globe", title: "Works everywhere", desc: "Available on web, mobile, smart fridges, and one specific Roomba." },
  { icon: "leaf", title: "Carbon negative", desc: "Every signup plants a tree. We are not allowed to say where." },
  { icon: "coffee", title: "Coffee-aware", desc: "Automatically reschedules everything when it detects you haven't had coffee." },
  { icon: "package", title: "Zero setup", desc: "Onboarding takes 30 seconds, or 4 hours if you read the tooltips." },
  { icon: "cpu", title: "Quantum-ready", desc: "We don't know what this means either, but the badge looks great." },
  { icon: "wand", title: "One-click magic", desc: "Press the button. Something happens. It's usually the right something." },
  { icon: "trending", title: "Growth analytics", desc: "Charts that only go up, thanks to our proprietary optimism engine." },
  { icon: "users", title: "Team-first", desc: "Collaborate in real time, or pretend to in a way nobody can disprove." },
];

const TESTIMONIAL_QUOTES = [
  "I don't fully understand what it does, but I can never go back.",
  "This replaced three tools, two interns, and my will to micromanage.",
  "10/10. My productivity doubled and my houseplants have never looked better.",
  "I was skeptical at first. I remain skeptical, but now I'm also a customer.",
  "We rolled it out company-wide before reading the docs. Zero regrets.",
  "It's like someone read my mind, then organized it into folders.",
  "My therapist asked what changed. I just showed her the dashboard.",
  "Honestly, I signed up for the free stickers. I stayed for everything else.",
];

const TESTIMONIAL_PEOPLE = [
  { name: "Dana Okafor", role: "Chief Vibes Officer" },
  { name: "Miguel Reyes", role: "Senior Napper, Fortune 500" },
  { name: "Priya Sharma", role: "VP of Spreadsheets" },
  { name: "Sam Kowalski", role: "Freelance Visionary" },
  { name: "Yuki Tanaka", role: "Head of Remote Everything" },
  { name: "Alex Byrne", role: "Director of First Impressions" },
  { name: "Fatima Noor", role: "Principal Overthinker" },
  { name: "Jordan Lee", role: "Founder, Stealth Startup #7" },
];

const CTA_LINES = [
  "Join the waitlist for the waitlist.",
  "Start your free trial. Cancel anytime. We'll only cry a little.",
  "No credit card required. We accept compliments.",
  "Deploy in minutes. Regret nothing.",
  "Be the first of your friends to pretend you found it first.",
];

const FOOTER_JOKES = [
  "No pixels were harmed in the making of this page.",
  "Terms apply. Nobody has ever read them, including us.",
  "Proudly headquartered in a coworking space we got kicked out of.",
  "This page was generated by rolling dice. The dice are doing great.",
  "All testimonials are from real people who do not exist.",
];

function cap(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickMany<T>(arr: readonly T[], n: number): T[] {
  return [...arr].sort(() => Math.random() - 0.5).slice(0, n);
}

export function generateStartup(): Startup {
  const thing = pick(THINGS);
  const category = pick(CATEGORIES);
  const people = pickMany(TESTIMONIAL_PEOPLE, 3);
  return {
    name: pick(NAME_PREFIXES) + pick(NAME_SUFFIXES),
    category,
    thing,
    tagline: pick(TAGLINE_TEMPLATES)(thing),
    pitch: pick(PITCH_TEMPLATES)(thing, category),
    features: pickMany(FEATURES, 4),
    testimonials: pickMany(TESTIMONIAL_QUOTES, 3).map((quote, i) => ({
      quote,
      ...people[i],
    })),
    ctaLine: pick(CTA_LINES),
    footerJoke: pick(FOOTER_JOKES),
    hue: Math.floor(Math.random() * 360),
    stats: [
      { value: `${Math.floor(Math.random() * 90) + 10}k+`, label: "happy users" },
      { value: `${(Math.random() * 4 + 95).toFixed(1)}%`, label: "uptime, roughly" },
      { value: `$${Math.floor(Math.random() * 90) + 10}M`, label: "raised, allegedly" },
      { value: `${Math.floor(Math.random() * 9) + 2}min`, label: "to onboard" },
    ],
  };
}
