"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  getCoupleData,
  completeAction,
  isActionCompletedToday,
  getCurrentStreak,
  getCompletedDates,
  resetApp,
} from "@/lib/storage";
import { getDailyAction, getTotalCompleted } from "@/lib/daily";
import {
  CoupleData,
  Action,
  LOVE_LANGUAGE_LABELS,
  LOVE_LANGUAGE_EMOJI,
  LOVE_LANGUAGE_COLORS,
} from "@/lib/types";

export default function DashboardPage() {
  const router = useRouter();
  const [couple, setCouple] = useState<CoupleData | null>(null);
  const [activeTab, setActiveTab] = useState<"partner1" | "partner2">("partner1");
  const [shuffleCounts, setShuffleCounts] = useState({ partner1: 0, partner2: 0 });
  const [completedToday, setCompletedToday] = useState({
    partner1: false,
    partner2: false,
  });
  const [streak, setStreak] = useState(0);
  const [totalDone, setTotalDone] = useState(0);
  const [completedDates, setCompletedDates] = useState<string[]>([]);
  const [justCompleted, setJustCompleted] = useState(false);

  const refreshStats = useCallback(() => {
    setCompletedToday({
      partner1: isActionCompletedToday("partner1"),
      partner2: isActionCompletedToday("partner2"),
    });
    setStreak(getCurrentStreak());
    setTotalDone(getTotalCompleted());
    setCompletedDates(getCompletedDates());
  }, []);

  useEffect(() => {
    const data = getCoupleData();
    if (!data) {
      router.replace("/");
      return;
    }
    setCouple(data);
    refreshStats();
  }, [router, refreshStats]);

  if (!couple) return null;

  const getAction = (forPartner: "partner1" | "partner2"): Action => {
    const partner = couple[forPartner];
    return getDailyAction(partner.loveLanguage, forPartner, shuffleCounts[forPartner]);
  };

  const handleComplete = (forPartner: "partner1" | "partner2") => {
    const action = getAction(forPartner);
    const today = new Date().toISOString().split("T")[0];
    completeAction({ actionId: action.id, date: today, forPartner });
    setJustCompleted(true);
    setTimeout(() => setJustCompleted(false), 2000);
    refreshStats();
  };

  const handleShuffle = (forPartner: "partner1" | "partner2") => {
    setShuffleCounts((prev) => ({
      ...prev,
      [forPartner]: prev[forPartner] + 1,
    }));
  };

  const today = new Date();
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() - (6 - i));
    return d.toISOString().split("T")[0];
  });

  const dayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className="flex-1 flex flex-col px-6 py-8 max-w-md mx-auto w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 animate-fade-in-up">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Kindled</h1>
          <p className="text-xs text-muted-foreground mt-0.5 uppercase tracking-wider">
            Your daily connection
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-primary tabular-nums">{streak}</p>
            <p className="text-[9px] text-muted-foreground uppercase tracking-widest">
              Streak
            </p>
          </div>
          <div className="w-px h-8 bg-border" />
          <div className="text-center">
            <p className="text-2xl font-bold text-primary tabular-nums">{totalDone}</p>
            <p className="text-[9px] text-muted-foreground uppercase tracking-widest">
              Total
            </p>
          </div>
        </div>
      </div>

      {/* Week View */}
      <div className="flex gap-1.5 mb-8 animate-fade-in-up animation-delay-100">
        {last7Days.map((dateStr, idx) => {
          const d = new Date(dateStr + "T00:00:00");
          const isCompleted = completedDates.includes(dateStr);
          const isToday = dateStr === today.toISOString().split("T")[0];
          return (
            <div key={dateStr} className="flex-1 text-center" style={{ animationDelay: `${idx * 50}ms` }}>
              <p className="text-[10px] text-muted-foreground mb-1.5 uppercase tracking-wider">
                {dayLabels[d.getDay()]}
              </p>
              <div
                className={`w-9 h-9 mx-auto rounded-lg flex items-center justify-center text-xs font-medium transition-all duration-300 ${
                  isCompleted
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : isToday
                    ? "border-2 border-primary text-primary"
                    : "bg-muted/60 text-muted-foreground"
                }`}
              >
                {isCompleted ? (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                  </svg>
                ) : (
                  d.getDate()
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Action Tabs */}
      <Tabs
        value={activeTab}
        onValueChange={(v) => setActiveTab(v as "partner1" | "partner2")}
        className="flex-1 animate-fade-in-up animation-delay-200"
      >
        <TabsList className="w-full mb-5">
          <TabsTrigger value="partner1" className="flex-1">
            For {couple.partner1.name}
          </TabsTrigger>
          <TabsTrigger value="partner2" className="flex-1">
            For {couple.partner2.name}
          </TabsTrigger>
        </TabsList>

        {(["partner1", "partner2"] as const).map((key) => {
          const partner = couple[key];
          const action = getAction(key);
          const isDone = completedToday[key];
          const doer = key === "partner1" ? couple.partner2.name : couple.partner1.name;

          return (
            <TabsContent key={key} value={key} className="space-y-4 mt-0">
              <Card className={`transition-opacity duration-300 ${isDone ? "opacity-70" : ""}`}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">
                        {LOVE_LANGUAGE_EMOJI[partner.loveLanguage]}
                      </span>
                      <div
                        className={`px-2.5 py-1 rounded-md text-[10px] font-medium border ${
                          LOVE_LANGUAGE_COLORS[partner.loveLanguage]
                        }`}
                      >
                        {LOVE_LANGUAGE_LABELS[partner.loveLanguage]}
                      </div>
                    </div>
                    <Badge variant="secondary" className="text-[10px] rounded-md">
                      {action.duration} min
                    </Badge>
                  </div>
                  <CardTitle className="text-xl mt-3">{action.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-5">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {action.description}
                  </p>
                  <p className="text-xs text-muted-foreground italic border-l-2 border-primary/20 pl-3">
                    {doer}, this one&apos;s for you to do for {partner.name}
                  </p>
                  <div className="flex gap-2 pt-1">
                    {isDone ? (
                      <div className={`flex-1 py-3.5 text-center text-sm font-medium rounded-lg transition-all duration-300 ${
                        justCompleted
                          ? "text-primary bg-primary/10 scale-[1.02]"
                          : "text-primary bg-primary/8"
                      }`}>
                        {justCompleted ? "Beautiful! \u2764\uFE0F" : "Completed today"}
                      </div>
                    ) : (
                      <>
                        <Button
                          className="flex-1 py-5 rounded-lg"
                          onClick={() => handleComplete(key)}
                        >
                          Mark Complete
                        </Button>
                        <Button
                          variant="outline"
                          className="py-5 rounded-lg px-5"
                          onClick={() => handleShuffle(key)}
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182M21.015 4.356v4.992" />
                          </svg>
                        </Button>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          );
        })}
      </Tabs>

      {/* Footer */}
      <div className="mt-8 pt-4 border-t flex items-center justify-between animate-fade-in animation-delay-400">
        <p className="text-xs text-muted-foreground tracking-wide">
          {couple.partner1.name} & {couple.partner2.name}
        </p>
        <button
          onClick={() => {
            if (confirm("Reset everything and start over?")) {
              resetApp();
              router.replace("/");
            }
          }}
          className="text-xs text-muted-foreground hover:text-destructive transition-colors"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
