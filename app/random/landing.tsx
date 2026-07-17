"use client";

import { useState, type CSSProperties } from "react";
import {
  ArrowRight,
  Bot,
  Check,
  Cloud,
  Coffee,
  Cpu,
  Dices,
  Globe,
  Heart,
  Leaf,
  Package,
  Quote,
  Rocket,
  Shield,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  Wand2,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { generateStartup, type IconName, type Startup } from "./generator";

const ICONS: Record<IconName, LucideIcon> = {
  zap: Zap,
  shield: Shield,
  bot: Bot,
  cloud: Cloud,
  globe: Globe,
  leaf: Leaf,
  coffee: Coffee,
  package: Package,
  cpu: Cpu,
  wand: Wand2,
  trending: TrendingUp,
  users: Users,
};

export function RandomLanding({ initial }: { initial: Startup }) {
  const [startup, setStartup] = useState(initial);
  const [rolling, setRolling] = useState(false);

  const reroll = () => {
    setRolling(true);
    setTimeout(() => {
      setStartup(generateStartup());
      setRolling(false);
    }, 350);
  };

  const { hue } = startup;
  const themeVars = {
    "--primary": `oklch(0.45 0.15 ${hue})`,
    "--primary-foreground": `oklch(0.98 0.01 ${hue})`,
    "--ring": `oklch(0.45 0.15 ${hue})`,
    "--accent": `oklch(0.92 0.05 ${hue})`,
    "--accent-foreground": `oklch(0.3 0.1 ${hue})`,
    "--secondary": `oklch(0.94 0.03 ${hue})`,
    "--secondary-foreground": `oklch(0.32 0.09 ${hue})`,
    "--background": `oklch(0.985 0.008 ${hue})`,
    "--border": `oklch(0.9 0.03 ${hue})`,
  } as CSSProperties;

  return (
    <div
      key={startup.name + startup.tagline}
      style={themeVars}
      className={`flex-1 bg-background text-foreground transition-opacity duration-300 ${
        rolling ? "opacity-0" : "opacity-100 animate-fade-in"
      }`}
    >
      {/* Nav */}
      <header className="sticky top-0 z-20 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-lg tracking-tight">
              {startup.name}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={reroll}>
              <Dices className="w-4 h-4" data-icon="inline-start" />
              Reroll startup
            </Button>
            <Button size="sm">Get started</Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="absolute top-[-30%] left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full blur-3xl pointer-events-none"
          style={{ background: `oklch(0.6 0.12 ${hue} / 0.12)` }}
        />
        <div className="max-w-3xl mx-auto px-6 pt-20 pb-16 text-center relative">
          <Badge variant="secondary" className="mb-6 animate-fade-in-up">
            <Rocket />
            Now in {startup.category} beta
          </Badge>
          <h1 className="text-4xl sm:text-6xl font-semibold leading-tight tracking-tight animate-fade-in-up animation-delay-100">
            {startup.tagline}
          </h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto animate-fade-in-up animation-delay-200">
            {startup.pitch}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 animate-fade-in-up animation-delay-300">
            <Button size="lg" className="h-12 px-6 text-base">
              Try {startup.name} free
              <ArrowRight className="w-4 h-4" data-icon="inline-end" />
            </Button>
            <Button variant="ghost" size="lg" className="h-12 px-6 text-base">
              Watch a demo nobody rehearsed
            </Button>
          </div>
          <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-6 animate-fade-in-up animation-delay-400">
            {startup.stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl font-semibold text-primary">
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground uppercase tracking-wide mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-semibold tracking-tight">
            Everything you never knew you needed
          </h2>
          <p className="mt-3 text-muted-foreground">
            Four features, chosen at random, exactly like our roadmap.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {startup.features.map((feature, i) => {
            const Icon = ICONS[feature.icon];
            return (
              <Card
                key={feature.title}
                className={`animate-fade-in-up animation-delay-${(i + 1) * 100}`}
              >
                <CardContent className="flex items-start gap-4 pt-1">
                  <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-accent-foreground" />
                  </div>
                  <div>
                    <p className="font-medium text-base">{feature.title}</p>
                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                      {feature.desc}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-secondary/50 border-y border-border/60">
        <div className="max-w-5xl mx-auto px-6 py-16">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-semibold tracking-tight">
              Loved by imaginary customers
            </h2>
            <div className="mt-3 flex items-center justify-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-primary text-primary" />
              ))}
              <span className="ml-2 text-sm text-muted-foreground">
                4.9 from reviews we mostly wrote ourselves
              </span>
            </div>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {startup.testimonials.map((t) => (
              <Card key={t.quote} className="bg-card">
                <CardContent className="pt-1">
                  <Quote className="w-5 h-5 text-primary mb-3" />
                  <p className="text-sm leading-relaxed">{t.quote}</p>
                  <div className="mt-4 pt-4 border-t border-border/60">
                    <p className="text-sm font-medium">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-6 py-20 text-center">
        <div className="rounded-2xl bg-primary text-primary-foreground px-8 py-14 relative overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(circle at 70% 20%, oklch(0.98 0.02 ${hue} / 0.2), transparent 60%)`,
            }}
          />
          <h2 className="text-3xl font-semibold tracking-tight relative">
            Ready to revolutionize {startup.thing}?
          </h2>
          <p className="mt-3 opacity-80 relative">{startup.ctaLine}</p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 relative">
            <Button
              variant="secondary"
              size="lg"
              className="h-12 px-6 text-base"
            >
              <Heart className="w-4 h-4" data-icon="inline-start" />
              Sign up free
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className="h-12 px-6 text-base text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              onClick={reroll}
            >
              <Dices className="w-4 h-4" data-icon="inline-start" />
              Actually, show me another startup
            </Button>
          </div>
          <div className="mt-6 flex items-center justify-center gap-4 text-xs opacity-70 relative">
            <span className="flex items-center gap-1">
              <Check className="w-3 h-3" /> Free forever*
            </span>
            <span className="flex items-center gap-1">
              <Check className="w-3 h-3" /> No spam**
            </span>
            <span className="flex items-center gap-1">
              <Check className="w-3 h-3" /> Cancel anytime***
            </span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/60">
        <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-primary flex items-center justify-center">
              <Sparkles className="w-3 h-3 text-primary-foreground" />
            </div>
            <span>
              © 2026 {startup.name}, Inc. — {startup.footerJoke}
            </span>
          </div>
          <button
            onClick={reroll}
            className="flex items-center gap-1.5 hover:text-foreground transition-colors"
          >
            <Dices className="w-4 h-4" />
            Generate another
          </button>
        </div>
      </footer>
    </div>
  );
}
