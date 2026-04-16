import { AppState, CoupleData, CompletedAction } from "./types";

const STORAGE_KEY = "love-languages-app";

function getState(): AppState {
  if (typeof window === "undefined") {
    return { couple: null, completedActions: [] };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { couple: null, completedActions: [] };
    return JSON.parse(raw);
  } catch {
    return { couple: null, completedActions: [] };
  }
}

function setState(state: AppState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function getCoupleData(): CoupleData | null {
  return getState().couple;
}

export function saveCoupleData(couple: CoupleData) {
  const state = getState();
  state.couple = couple;
  setState(state);
}

export function getCompletedActions(): CompletedAction[] {
  return getState().completedActions;
}

export function completeAction(action: CompletedAction) {
  const state = getState();
  state.completedActions.push(action);
  setState(state);
}

export function getCompletedDates(): string[] {
  const actions = getCompletedActions();
  return [...new Set(actions.map((a) => a.date))];
}

export function isActionCompletedToday(forPartner: "partner1" | "partner2"): boolean {
  const today = new Date().toISOString().split("T")[0];
  const actions = getCompletedActions();
  return actions.some((a) => a.date === today && a.forPartner === forPartner);
}

export function getCurrentStreak(): number {
  const dates = getCompletedDates().sort().reverse();
  if (dates.length === 0) return 0;

  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < dates.length; i++) {
    const expected = new Date(today);
    expected.setDate(expected.getDate() - i);
    const expectedStr = expected.toISOString().split("T")[0];
    if (dates.includes(expectedStr)) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

export function resetApp() {
  localStorage.removeItem(STORAGE_KEY);
}
