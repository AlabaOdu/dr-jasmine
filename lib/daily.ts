import { Action, LoveLanguage } from "./types";
import { ACTIONS } from "./actions";
import { getCompletedActions } from "./storage";

function seededRandom(seed: number): number {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function dateToSeed(dateStr: string, salt: number = 0): number {
  let hash = salt;
  for (let i = 0; i < dateStr.length; i++) {
    hash = (hash << 5) - hash + dateStr.charCodeAt(i);
    hash |= 0;
  }
  return hash;
}

export function getDailyAction(
  loveLanguage: LoveLanguage,
  forPartner: "partner1" | "partner2",
  shuffleCount: number = 0
): Action {
  const languageActions = ACTIONS.filter(
    (a) => a.loveLanguage === loveLanguage
  );
  const today = new Date().toISOString().split("T")[0];
  const seed = dateToSeed(today, forPartner === "partner1" ? 1 : 2);
  const index =
    Math.floor(seededRandom(seed + shuffleCount) * languageActions.length) %
    languageActions.length;
  return languageActions[index];
}

export function getTotalCompleted(): number {
  return getCompletedActions().length;
}
