"use client";

import { Suspense, useState, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { QUIZ_QUESTIONS, calculateLoveLanguage } from "@/lib/quiz";
import { saveCoupleData } from "@/lib/storage";
import { LoveLanguage, Partner } from "@/lib/types";

export default function QuizPage() {
  return (
    <Suspense
      fallback={
        <div className="flex-1 flex items-center justify-center">
          <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <QuizContent />
    </Suspense>
  );
}

function QuizContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const p1Name = searchParams.get("p1") || "Partner 1";
  const p2Name = searchParams.get("p2") || "Partner 2";

  const [currentPartner, setCurrentPartner] = useState<1 | 2>(1);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [partner1Answers, setPartner1Answers] = useState<Record<number, "A" | "B">>({});
  const [partner2Answers, setPartner2Answers] = useState<Record<number, "A" | "B">>({});
  const [animating, setAnimating] = useState(false);
  // Track the furthest point reached so we know when user has gone back
  const [furthestPartner, setFurthestPartner] = useState<1 | 2>(1);
  const [furthestQuestion, setFurthestQuestion] = useState(0);

  const totalQuestions = QUIZ_QUESTIONS.length;
  const answers = currentPartner === 1 ? partner1Answers : partner2Answers;
  const setAnswers = currentPartner === 1 ? setPartner1Answers : setPartner2Answers;

  const overallProgress =
    currentPartner === 1
      ? ((currentQuestion + 1) / (totalQuestions * 2)) * 100
      : ((totalQuestions + currentQuestion + 1) / (totalQuestions * 2)) * 100;

  const currentName = currentPartner === 1 ? p1Name : p2Name;
  const question = QUIZ_QUESTIONS[currentQuestion];
  const currentAnswer = answers[question.id];

  const canGoBack = !(currentPartner === 1 && currentQuestion === 0);

  // User is behind the furthest point if they've answered this question already
  const isBehindFurthest =
    currentPartner < furthestPartner ||
    (currentPartner === furthestPartner && currentQuestion < furthestQuestion);
  const canGoNext = isBehindFurthest && currentAnswer !== undefined;

  const handleAnswer = useCallback(
    (choice: "A" | "B") => {
      if (animating) return;
      setAnimating(true);

      const newAnswers = { ...answers, [question.id]: choice };
      setAnswers(newAnswers);

      setTimeout(() => {
        const advanceToNext = () => {
          if (currentQuestion < totalQuestions - 1) {
            const nextQ = currentQuestion + 1;
            setCurrentQuestion(nextQ);
            // Update furthest if we're advancing past it
            if (
              currentPartner > furthestPartner ||
              (currentPartner === furthestPartner && nextQ > furthestQuestion)
            ) {
              setFurthestPartner(currentPartner);
              setFurthestQuestion(nextQ);
            }
          } else {
            if (currentPartner === 1) {
              setCurrentPartner(2);
              setCurrentQuestion(0);
              if (furthestPartner === 1) {
                setFurthestPartner(2);
                setFurthestQuestion(0);
              }
            } else {
              // Both done — calculate and save
              const p1Result = calculateLoveLanguage(partner1Answers);
              const p2Result = calculateLoveLanguage(newAnswers);
              const partner1: Partner = {
                name: p1Name,
                loveLanguage: p1Result.primary,
                scores: p1Result.scores,
              };
              const partner2: Partner = {
                name: p2Name,
                loveLanguage: p2Result.primary,
                scores: p2Result.scores,
              };
              saveCoupleData({
                partner1,
                partner2,
                completedAt: new Date().toISOString(),
              });
              router.push("/results");
            }
          }
        };
        advanceToNext();
        setAnimating(false);
      }, 200);
    },
    [
      animating,
      answers,
      setAnswers,
      currentPartner,
      currentQuestion,
      furthestPartner,
      furthestQuestion,
      p1Name,
      p2Name,
      partner1Answers,
      question.id,
      router,
      totalQuestions,
    ]
  );

  const handleNext = useCallback(() => {
    if (!canGoNext || animating) return;
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else if (currentPartner === 1) {
      setCurrentPartner(2);
      setCurrentQuestion(0);
    }
  }, [canGoNext, animating, currentQuestion, currentPartner, totalQuestions]);

  const handleBack = useCallback(() => {
    if (!canGoBack || animating) return;

    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    } else if (currentPartner === 2) {
      // Go back to partner 1's last question
      setCurrentPartner(1);
      setCurrentQuestion(totalQuestions - 1);
    }
  }, [canGoBack, animating, currentQuestion, currentPartner, totalQuestions]);

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="space-y-4 animate-fade-in">
          <div className="flex items-center justify-between text-sm">
            <span className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
              {currentName}&apos;s Quiz
            </span>
            <span className="text-xs text-muted-foreground tabular-nums">
              {currentQuestion + 1} / {totalQuestions}
            </span>
          </div>
          <Progress value={overallProgress} className="h-1.5" />
          <p className="text-sm text-muted-foreground text-center">
            {currentPartner === 1
              ? `${p1Name}, choose what makes you feel most loved`
              : `Now it\u2019s ${p2Name}\u2019s turn`}
          </p>
        </div>

        {/* Question */}
        <div
          key={`${currentPartner}-${currentQuestion}`}
          className="space-y-4 animate-fade-in-up"
        >
          <h2 className="text-center text-lg font-semibold text-foreground">
            Which would you prefer?
          </h2>

          {/* Options */}
          <div className="space-y-3">
            <Card
              className={`cursor-pointer transition-all duration-200 hover:border-primary/60 hover:shadow-md active:scale-[0.98] ${
                animating ? "pointer-events-none" : ""
              } ${currentAnswer === "A" ? "border-primary/50 bg-primary/[0.03]" : ""}`}
              onClick={() => handleAnswer("A")}
            >
              <CardContent className="p-5">
                <div className="flex items-start gap-4">
                  <div className={`w-8 h-8 rounded-md flex items-center justify-center text-sm font-semibold shrink-0 mt-0.5 ${
                    currentAnswer === "A" ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"
                  }`}>
                    A
                  </div>
                  <p className="text-sm leading-relaxed">{question.optionA.text}</p>
                </div>
              </CardContent>
            </Card>

            <div className="text-center text-[11px] text-muted-foreground font-medium uppercase tracking-widest py-1">
              or
            </div>

            <Card
              className={`cursor-pointer transition-all duration-200 hover:border-primary/60 hover:shadow-md active:scale-[0.98] ${
                animating ? "pointer-events-none" : ""
              } ${currentAnswer === "B" ? "border-primary/50 bg-primary/[0.03]" : ""}`}
              onClick={() => handleAnswer("B")}
            >
              <CardContent className="p-5">
                <div className="flex items-start gap-4">
                  <div className={`w-8 h-8 rounded-md flex items-center justify-center text-sm font-semibold shrink-0 mt-0.5 ${
                    currentAnswer === "B" ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"
                  }`}>
                    B
                  </div>
                  <p className="text-sm leading-relaxed">{question.optionB.text}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <div>
            {canGoBack ? (
              <button
                onClick={handleBack}
                className="group flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-foreground/70 backdrop-blur-md bg-white/50 border border-white/60 shadow-sm hover:bg-white/70 hover:text-foreground hover:shadow-md active:scale-[0.97] transition-all duration-200"
              >
                <svg className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
                </svg>
                Previous
              </button>
            ) : (
              <button
                onClick={() => router.back()}
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-foreground/70 backdrop-blur-md bg-white/50 border border-white/60 shadow-sm hover:bg-white/70 hover:text-foreground hover:shadow-md active:scale-[0.97] transition-all duration-200"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
                </svg>
                Back
              </button>
            )}
          </div>
          <div>
            {canGoNext && (
              <button
                onClick={handleNext}
                className="group flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-primary backdrop-blur-md bg-primary/[0.08] border border-primary/20 shadow-sm hover:bg-primary/[0.14] hover:shadow-md active:scale-[0.97] transition-all duration-200"
              >
                Next
                <svg className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
