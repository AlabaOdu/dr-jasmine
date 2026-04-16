import { Action } from "./types";

export const ACTIONS: Action[] = [
  // Words of Affirmation
  {
    id: "woa-1",
    title: "Write a Love Note",
    description:
      "Write 3 sentences about what you admire most about your partner and leave it where they'll find it.",
    duration: 3,
    loveLanguage: "words-of-affirmation",
  },
  {
    id: "woa-2",
    title: "Send an Appreciation Text",
    description:
      "Send your partner a text right now telling them one specific thing they did recently that you're grateful for.",
    duration: 2,
    loveLanguage: "words-of-affirmation",
  },
  {
    id: "woa-3",
    title: "Compliment Their Character",
    description:
      "Tell your partner about a character trait you admire in them. Be specific about a time you saw it in action.",
    duration: 2,
    loveLanguage: "words-of-affirmation",
  },
  {
    id: "woa-4",
    title: "Express Your Gratitude",
    description:
      "Look your partner in the eye and thank them for 3 specific things they've done for you or your family recently.",
    duration: 3,
    loveLanguage: "words-of-affirmation",
  },
  {
    id: "woa-5",
    title: "Share a Favorite Memory",
    description:
      "Tell your partner about your favorite memory together and why it means so much to you.",
    duration: 4,
    loveLanguage: "words-of-affirmation",
  },
  {
    id: "woa-6",
    title: "Public Praise",
    description:
      "Post something positive about your partner on social media, or share a compliment about them with a friend or family member (and let your partner know).",
    duration: 3,
    loveLanguage: "words-of-affirmation",
  },
  {
    id: "woa-7",
    title: "Morning Encouragement",
    description:
      "Before starting your day, tell your partner one reason you believe in them and what makes them amazing.",
    duration: 2,
    loveLanguage: "words-of-affirmation",
  },
  {
    id: "woa-8",
    title: "Voice Note of Love",
    description:
      "Record a short voice message telling your partner how they make your life better. Send it when they least expect it.",
    duration: 3,
    loveLanguage: "words-of-affirmation",
  },

  // Acts of Service
  {
    id: "aos-1",
    title: "Take Over a Chore",
    description:
      "Do one of your partner's regular chores without being asked. Fold laundry, do dishes, or tidy up their space.",
    duration: 5,
    loveLanguage: "acts-of-service",
  },
  {
    id: "aos-2",
    title: "Prepare Their Morning",
    description:
      "Set up your partner's morning before they wake: make coffee, lay out a towel, or pack their lunch.",
    duration: 5,
    loveLanguage: "acts-of-service",
  },
  {
    id: "aos-3",
    title: "Run an Errand",
    description:
      "Take care of something on your partner's to-do list — pick up groceries, fill up gas, or drop off a package.",
    duration: 5,
    loveLanguage: "acts-of-service",
  },
  {
    id: "aos-4",
    title: "Make Their Favorite Drink",
    description:
      "Without being asked, make your partner their favorite tea, coffee, or smoothie and bring it to them.",
    duration: 3,
    loveLanguage: "acts-of-service",
  },
  {
    id: "aos-5",
    title: "Handle the Bedtime Routine",
    description:
      "Take over the kids' bedtime or evening cleanup so your partner can relax and unwind.",
    duration: 5,
    loveLanguage: "acts-of-service",
  },
  {
    id: "aos-6",
    title: "Fix Something Small",
    description:
      "Repair or organize something your partner has mentioned — a squeaky door, a cluttered drawer, or a tech issue.",
    duration: 5,
    loveLanguage: "acts-of-service",
  },
  {
    id: "aos-7",
    title: "Warm Up the Car",
    description:
      "On a cold morning, go start the car and warm it up for your partner before they leave.",
    duration: 3,
    loveLanguage: "acts-of-service",
  },
  {
    id: "aos-8",
    title: "Plan the Next Meal",
    description:
      "Take the mental load off: plan dinner tonight, including what to cook and any shopping needed.",
    duration: 4,
    loveLanguage: "acts-of-service",
  },

  // Receiving Gifts
  {
    id: "rg-1",
    title: "Surprise Treat",
    description:
      "Pick up your partner's favorite snack or treat on the way home. The surprise is what matters most.",
    duration: 5,
    loveLanguage: "receiving-gifts",
  },
  {
    id: "rg-2",
    title: "Handmade Gift",
    description:
      "Create something small by hand — a drawing, a folded paper heart, or a playlist of songs that remind you of them.",
    duration: 5,
    loveLanguage: "receiving-gifts",
  },
  {
    id: "rg-3",
    title: "Flower Power",
    description:
      "Pick a flower from outside or buy a single stem. Leave it on their nightstand or in their car.",
    duration: 3,
    loveLanguage: "receiving-gifts",
  },
  {
    id: "rg-4",
    title: "Gift of Thought",
    description:
      "Buy or find something small that connects to an inside joke or shared memory. It's the thought that counts.",
    duration: 5,
    loveLanguage: "receiving-gifts",
  },
  {
    id: "rg-5",
    title: "Photo Memory",
    description:
      "Print or frame a favorite photo of you two together. Place it somewhere your partner will discover it.",
    duration: 4,
    loveLanguage: "receiving-gifts",
  },
  {
    id: "rg-6",
    title: "Book or Article",
    description:
      "Find a book, article, or video your partner would love. Send it with a note: 'This made me think of you.'",
    duration: 3,
    loveLanguage: "receiving-gifts",
  },
  {
    id: "rg-7",
    title: "Care Package",
    description:
      "Assemble a mini care package: their favorite candy, a note, and maybe a lip balm or hand cream.",
    duration: 5,
    loveLanguage: "receiving-gifts",
  },
  {
    id: "rg-8",
    title: "Just-Because Gift",
    description:
      "Order something small online that your partner mentioned wanting. The 'just because' timing makes it special.",
    duration: 3,
    loveLanguage: "receiving-gifts",
  },

  // Quality Time
  {
    id: "qt-1",
    title: "Phone-Free Check-In",
    description:
      "Put both phones away and spend 5 minutes asking about the best and hardest parts of each other's day.",
    duration: 5,
    loveLanguage: "quality-time",
  },
  {
    id: "qt-2",
    title: "Take a Walk Together",
    description:
      "Go for a short walk around the block together. No phones, no agenda — just be together.",
    duration: 5,
    loveLanguage: "quality-time",
  },
  {
    id: "qt-3",
    title: "Dream Together",
    description:
      "Spend a few minutes talking about a shared dream — a trip, a home project, or a life goal. Plan one small step.",
    duration: 5,
    loveLanguage: "quality-time",
  },
  {
    id: "qt-4",
    title: "Morning Connection",
    description:
      "Before getting out of bed, spend 2 minutes just being present together. Talk, cuddle, or simply enjoy the quiet.",
    duration: 2,
    loveLanguage: "quality-time",
  },
  {
    id: "qt-5",
    title: "Cook Together",
    description:
      "Prepare a simple meal or snack together. The activity matters more than the food — enjoy the teamwork.",
    duration: 5,
    loveLanguage: "quality-time",
  },
  {
    id: "qt-6",
    title: "Share a Song",
    description:
      "Listen to a song together that's meaningful to your relationship. Talk about why it matters to you.",
    duration: 4,
    loveLanguage: "quality-time",
  },
  {
    id: "qt-7",
    title: "Question Card",
    description:
      "Ask: 'What's something you've been thinking about lately that I should know?' Then truly listen.",
    duration: 5,
    loveLanguage: "quality-time",
  },
  {
    id: "qt-8",
    title: "Stargazing or Window Watching",
    description:
      "Spend a few minutes looking at the sky together — stars, sunset, or even just watching the world go by from a window.",
    duration: 4,
    loveLanguage: "quality-time",
  },

  // Physical Touch
  {
    id: "pt-1",
    title: "Shoulder Massage",
    description:
      "Give your partner a 2-minute shoulder and neck massage. No words needed — just presence and care.",
    duration: 2,
    loveLanguage: "physical-touch",
  },
  {
    id: "pt-2",
    title: "Long Hug",
    description:
      "Give your partner a hug that lasts at least 20 seconds. Research shows long hugs release oxytocin and reduce stress.",
    duration: 2,
    loveLanguage: "physical-touch",
  },
  {
    id: "pt-3",
    title: "Hold Hands",
    description:
      "Next time you're sitting or walking together, reach for your partner's hand and hold it for a few minutes.",
    duration: 3,
    loveLanguage: "physical-touch",
  },
  {
    id: "pt-4",
    title: "Forehead Kiss",
    description:
      "Give your partner a gentle kiss on the forehead when you greet them or say goodbye. It's tender and reassuring.",
    duration: 2,
    loveLanguage: "physical-touch",
  },
  {
    id: "pt-5",
    title: "Back Scratch",
    description:
      "Offer to scratch or rub your partner's back for a couple of minutes while you watch TV or talk.",
    duration: 3,
    loveLanguage: "physical-touch",
  },
  {
    id: "pt-6",
    title: "Foot Rub",
    description:
      "After a long day, offer your partner a short foot rub. It's a small act that communicates deep care.",
    duration: 3,
    loveLanguage: "physical-touch",
  },
  {
    id: "pt-7",
    title: "Dance Together",
    description:
      "Put on a favorite slow song and dance together in the kitchen or living room. No skill required.",
    duration: 3,
    loveLanguage: "physical-touch",
  },
  {
    id: "pt-8",
    title: "Couch Cuddle",
    description:
      "Sit close to your partner on the couch and lean into them. Stay present for a few minutes — no scrolling.",
    duration: 4,
    loveLanguage: "physical-touch",
  },
];
