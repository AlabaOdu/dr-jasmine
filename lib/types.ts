export type LoveLanguage =
  | "words-of-affirmation"
  | "acts-of-service"
  | "receiving-gifts"
  | "quality-time"
  | "physical-touch";

export interface Partner {
  name: string;
  loveLanguage: LoveLanguage;
  scores: Record<LoveLanguage, number>;
}

export interface CoupleData {
  partner1: Partner;
  partner2: Partner;
  completedAt: string; // ISO date when onboarding completed
}

export interface CompletedAction {
  actionId: string;
  date: string; // YYYY-MM-DD
  forPartner: "partner1" | "partner2";
}

export interface AppState {
  couple: CoupleData | null;
  completedActions: CompletedAction[];
}

export interface Action {
  id: string;
  title: string;
  description: string;
  duration: number; // minutes
  loveLanguage: LoveLanguage;
}

export interface QuizQuestion {
  id: number;
  optionA: { text: string; language: LoveLanguage };
  optionB: { text: string; language: LoveLanguage };
}

export const LOVE_LANGUAGE_LABELS: Record<LoveLanguage, string> = {
  "words-of-affirmation": "Words of Affirmation",
  "acts-of-service": "Acts of Service",
  "receiving-gifts": "Receiving Gifts",
  "quality-time": "Quality Time",
  "physical-touch": "Physical Touch",
};

export const LOVE_LANGUAGE_EMOJI: Record<LoveLanguage, string> = {
  "words-of-affirmation": "\u{1F4AC}",
  "acts-of-service": "\u{1F91D}",
  "receiving-gifts": "\u{1F381}",
  "quality-time": "\u{231B}",
  "physical-touch": "\u{1F497}",
};

export const LOVE_LANGUAGE_COLORS: Record<LoveLanguage, string> = {
  "words-of-affirmation": "bg-sky-100 text-sky-800 border-sky-200",
  "acts-of-service": "bg-teal-100 text-teal-800 border-teal-200",
  "receiving-gifts": "bg-amber-100 text-amber-800 border-amber-200",
  "quality-time": "bg-cyan-100 text-cyan-800 border-cyan-200",
  "physical-touch": "bg-rose-100 text-rose-800 border-rose-200",
};
