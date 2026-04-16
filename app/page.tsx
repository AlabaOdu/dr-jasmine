"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { getCoupleData } from "@/lib/storage";

export default function WelcomePage() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const data = getCoupleData();
    if (data) {
      router.replace("/dashboard");
    } else {
      setChecking(false);
    }
  }, [router]);

  if (checking) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 text-center relative overflow-hidden">
      {/* Subtle background gradient orb */}
      <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-primary/[0.04] blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[400px] h-[400px] rounded-full bg-primary/[0.03] blur-3xl pointer-events-none" />

      <div className="max-w-md w-full space-y-10 relative z-10">
        {/* Brand */}
        <div className="space-y-4 animate-fade-in-up flex flex-col items-center">
          <Image
            src="/logo.webp"
            alt="Natural Lyfe Health Consulting"
            width={200}
            height={200}
            className="w-48 h-auto"
            priority
          />
          <p className="text-lg text-muted-foreground leading-relaxed">
            Daily micro-actions to deepen<br />your connection
          </p>
        </div>

        {/* Value Props */}
        <div className="space-y-3 text-left">
          {[
            {
              icon: (
                <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                </svg>
              ),
              title: "Personalized to your love language",
              desc: "Discover how you and your partner feel most loved",
              delay: "animation-delay-200",
            },
            {
              icon: (
                <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
              ),
              title: "Just 2\u20135 minutes a day",
              desc: "Small, meaningful actions that fit into your busy life",
              delay: "animation-delay-300",
            },
            {
              icon: (
                <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 0 0 .495-7.468 5.99 5.99 0 0 0-1.925 3.547 5.975 5.975 0 0 1-2.133-1.001A3.75 3.75 0 0 0 12 18Z" />
                </svg>
              ),
              title: "Build a streak together",
              desc: "Track your consistency and watch your connection grow",
              delay: "animation-delay-400",
            },
          ].map((item, i) => (
            <div
              key={i}
              className={`flex items-start gap-4 p-4 rounded-lg bg-card/80 border border-border/60 backdrop-blur-sm animate-fade-in-up ${item.delay}`}
            >
              <div className="w-10 h-10 rounded-lg bg-primary/8 flex items-center justify-center shrink-0">
                {item.icon}
              </div>
              <div>
                <p className="font-medium text-[13px] text-foreground">{item.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="pt-2 animate-fade-in-up animation-delay-500">
          <Button
            size="lg"
            className="w-full text-base py-6 rounded-lg tracking-wide"
            onClick={() => router.push("/onboarding")}
          >
            Get Started
          </Button>
          <p className="text-[11px] text-muted-foreground mt-4 tracking-wide uppercase">
            Based on Dr. Gary Chapman&apos;s 5 Love Languages
          </p>
        </div>
      </div>
    </div>
  );
}
