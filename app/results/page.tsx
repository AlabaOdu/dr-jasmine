"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getCoupleData } from "@/lib/storage";
import {
  CoupleData,
  LOVE_LANGUAGE_LABELS,
  LOVE_LANGUAGE_EMOJI,
  LOVE_LANGUAGE_COLORS,
  LoveLanguage,
} from "@/lib/types";

const DESCRIPTIONS: Record<LoveLanguage, string> = {
  "words-of-affirmation":
    "You feel most loved through verbal compliments, words of appreciation, and encouragement. Hearing \u2018I love you\u2019 and receiving genuine praise means the world to you.",
  "acts-of-service":
    "Actions speak louder than words for you. When your partner helps with tasks, takes care of something, or eases your load, you feel deeply loved.",
  "receiving-gifts":
    "Thoughtful gifts make you feel cherished. It\u2019s not about the price tag \u2014 it\u2019s the thought, effort, and symbolism behind the gift that matters.",
  "quality-time":
    "Undivided attention is your love currency. You feel most connected when your partner is fully present, engaged, and focused on being together.",
  "physical-touch":
    "Physical closeness makes you feel secure and loved. Hugs, hand-holding, and gentle touches are how you experience deep connection.",
};

export default function ResultsPage() {
  const router = useRouter();
  const [couple, setCouple] = useState<CoupleData | null>(null);
  const [revealed, setRevealed] = useState<[boolean, boolean]>([false, false]);
  const [showCta, setShowCta] = useState(false);

  useEffect(() => {
    const data = getCoupleData();
    if (!data) {
      router.replace("/");
      return;
    }
    setCouple(data);
    setTimeout(() => setRevealed([true, false]), 500);
    setTimeout(() => setRevealed([true, true]), 1400);
    setTimeout(() => setShowCta(true), 2200);
  }, [router]);

  if (!couple) return null;

  const partners = [
    { data: couple.partner1, revealed: revealed[0] },
    { data: couple.partner2, revealed: revealed[1] },
  ];

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 relative overflow-hidden">
      <div className="absolute top-[-15%] left-[50%] translate-x-[-50%] w-[600px] h-[600px] rounded-full bg-primary/[0.03] blur-3xl pointer-events-none" />

      <div className="max-w-md w-full space-y-8 relative z-10">
        <div className="text-center space-y-3 animate-fade-in-up">
          <h1 className="text-3xl font-semibold tracking-tight">Your Love Languages</h1>
          <p className="text-muted-foreground text-sm">
            Here&apos;s how each of you feels most loved
          </p>
        </div>

        <div className="space-y-4">
          {partners.map(({ data, revealed: isRevealed }, i) => (
            <Card
              key={i}
              className={`transition-all duration-700 ease-out ${
                isRevealed
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-xl">{data.name}</h3>
                  <span className="text-3xl">
                    {LOVE_LANGUAGE_EMOJI[data.loveLanguage]}
                  </span>
                </div>
                <div
                  className={`inline-block px-3 py-1.5 rounded-md text-xs font-medium border ${
                    LOVE_LANGUAGE_COLORS[data.loveLanguage]
                  }`}
                >
                  {LOVE_LANGUAGE_LABELS[data.loveLanguage]}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {DESCRIPTIONS[data.loveLanguage]}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div
          className={`pt-2 transition-all duration-700 ease-out ${
            showCta ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <Button
            size="lg"
            className="w-full py-6 rounded-lg text-base tracking-wide"
            onClick={() => router.push("/dashboard")}
          >
            Start Your Journey Together
          </Button>
        </div>
      </div>
    </div>
  );
}
