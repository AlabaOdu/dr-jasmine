import { QuizQuestion, LoveLanguage } from "./types";

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    optionA: {
      text: "Hearing your partner say 'I love you' or compliment you",
      language: "words-of-affirmation",
    },
    optionB: {
      text: "Your partner giving you a long, warm hug",
      language: "physical-touch",
    },
  },
  {
    id: 2,
    optionA: {
      text: "Receiving a thoughtful gift from your partner",
      language: "receiving-gifts",
    },
    optionB: {
      text: "Having your partner's undivided attention during a conversation",
      language: "quality-time",
    },
  },
  {
    id: 3,
    optionA: {
      text: "Your partner doing a chore you usually handle",
      language: "acts-of-service",
    },
    optionB: {
      text: "Your partner writing you a heartfelt note",
      language: "words-of-affirmation",
    },
  },
  {
    id: 4,
    optionA: {
      text: "Spending a quiet evening together, just the two of you",
      language: "quality-time",
    },
    optionB: {
      text: "Your partner surprising you with a small gift",
      language: "receiving-gifts",
    },
  },
  {
    id: 5,
    optionA: {
      text: "Your partner holding your hand while walking together",
      language: "physical-touch",
    },
    optionB: {
      text: "Your partner cooking your favorite meal",
      language: "acts-of-service",
    },
  },
  {
    id: 6,
    optionA: {
      text: "Your partner telling you they're proud of you",
      language: "words-of-affirmation",
    },
    optionB: {
      text: "Going on a walk together without phones",
      language: "quality-time",
    },
  },
  {
    id: 7,
    optionA: {
      text: "Your partner picking up something you mentioned wanting",
      language: "receiving-gifts",
    },
    optionB: {
      text: "A back rub after a long day",
      language: "physical-touch",
    },
  },
  {
    id: 8,
    optionA: {
      text: "Your partner handling something stressful so you don't have to",
      language: "acts-of-service",
    },
    optionB: {
      text: "Your partner leaving you an encouraging voicemail or text",
      language: "words-of-affirmation",
    },
  },
  {
    id: 9,
    optionA: {
      text: "A date night focused entirely on each other",
      language: "quality-time",
    },
    optionB: {
      text: "Your partner cuddling up next to you on the couch",
      language: "physical-touch",
    },
  },
  {
    id: 10,
    optionA: {
      text: "Your partner bringing home your favorite treat",
      language: "receiving-gifts",
    },
    optionB: {
      text: "Your partner taking care of the dishes without being asked",
      language: "acts-of-service",
    },
  },
];

export function calculateLoveLanguage(
  answers: Record<number, "A" | "B">
): { primary: LoveLanguage; scores: Record<LoveLanguage, number> } {
  const scores: Record<LoveLanguage, number> = {
    "words-of-affirmation": 0,
    "acts-of-service": 0,
    "receiving-gifts": 0,
    "quality-time": 0,
    "physical-touch": 0,
  };

  for (const question of QUIZ_QUESTIONS) {
    const answer = answers[question.id];
    if (!answer) continue;
    const chosen = answer === "A" ? question.optionA : question.optionB;
    scores[chosen.language]++;
  }

  const primary = (Object.entries(scores) as [LoveLanguage, number][]).sort(
    (a, b) => b[1] - a[1]
  )[0][0];

  return { primary, scores };
}
