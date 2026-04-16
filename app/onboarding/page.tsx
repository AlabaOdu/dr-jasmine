"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function OnboardingPage() {
  const router = useRouter();
  const [partner1, setPartner1] = useState("");
  const [partner2, setPartner2] = useState("");

  const canContinue = partner1.trim().length > 0 && partner2.trim().length > 0;

  function handleNext() {
    if (!canContinue) return;
    const params = new URLSearchParams({
      p1: partner1.trim(),
      p2: partner2.trim(),
    });
    router.push(`/onboarding/quiz?${params.toString()}`);
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center space-y-3 animate-fade-in-up">
          <h1 className="text-3xl font-semibold tracking-tight">
            Welcome, lovebirds
          </h1>
          <p className="text-muted-foreground text-[15px]">
            Let&apos;s start by getting to know you both.
          </p>
        </div>

        <div className="space-y-5 animate-fade-in-up animation-delay-200">
          <div className="space-y-2">
            <Label htmlFor="partner1" className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
              Partner 1
            </Label>
            <Input
              id="partner1"
              placeholder="Enter first name"
              value={partner1}
              onChange={(e) => setPartner1(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleNext()}
              className="bg-card/80"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="partner2" className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
              Partner 2
            </Label>
            <Input
              id="partner2"
              placeholder="Enter first name"
              value={partner2}
              onChange={(e) => setPartner2(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleNext()}
              className="bg-card/80"
            />
          </div>
        </div>

        <div className="space-y-3 animate-fade-in-up animation-delay-400">
          <Button
            size="lg"
            className="w-full py-6 rounded-lg text-base tracking-wide"
            disabled={!canContinue}
            onClick={handleNext}
          >
            Discover Your Love Languages
          </Button>

          <button
            onClick={() => router.back()}
            className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
          >
            Back
          </button>
        </div>
      </div>
    </div>
  );
}
