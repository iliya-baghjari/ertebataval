"use client";

import { useEffect, useState, type ComponentType } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

type SceneProps = { onError?: () => void };

function HeroFallback({ label }: { label: string }) {
  return (
    <div className="relative flex h-full min-h-[420px] items-center justify-center">
      <Image
        src="/products/0a4ee4ba-5a4b-4890-9384-d4f8e333a071.jpg"
        alt="AriaTerminal floor kiosk"
        width={640}
        height={820}
        className="h-auto max-h-[70vh] w-auto object-contain drop-shadow-xl"
        priority
      />
      <p className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/70 px-3 py-1 text-xs text-ink/70 backdrop-blur-sm">
        {label}
      </p>
    </div>
  );
}

function HeroCanvas() {
  const [Scene, setScene] = useState<ComponentType<SceneProps> | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;

    import("@/components/kiosk/KioskScene")
      .then((mod) => {
        if (!cancelled) setScene(() => mod.KioskScene);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (failed) {
    return <HeroFallback label="Product preview" />;
  }

  if (!Scene) {
    return (
      <div className="flex h-full min-h-[420px] items-center justify-center">
        <div className="h-[70%] w-[42%] max-w-[220px] animate-pulse rounded-2xl bg-ink/10" />
      </div>
    );
  }

  return (
    <div className="h-full min-h-[420px] w-full animate-drift">
      <Scene onError={() => setFailed(true)} />
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="hero-atmosphere relative min-h-[100svh] overflow-hidden pt-16"
    >
      <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl items-center gap-6 px-5 py-10 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:gap-4 md:px-8 md:py-0">
        <div className="relative z-10 max-w-xl space-y-6">
          <p className="animate-rise font-heading text-5xl font-bold tracking-tight text-ink sm:text-6xl md:text-7xl">
            Aria<span className="text-brand">Terminal</span>
          </p>
          <h1
            className="animate-rise text-2xl font-medium leading-snug text-ink/90 sm:text-3xl"
            style={{ animationDelay: "120ms" }}
          >
            Self-service kiosks that feel inevitable on every floor.
          </h1>
          <p
            className="animate-rise max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg"
            style={{ animationDelay: "220ms" }}
          >
            Portrait touchscreens, payment hardware, and quiet industrial design —
            ready for telecom, retail, and banking deployments.
          </p>
          <div
            className="animate-rise flex flex-wrap items-center gap-3 pt-1"
            style={{ animationDelay: "320ms" }}
          >
            <Button asChild size="lg" className="h-11 rounded-md px-5 text-sm">
              <a href="#products">Explore products</a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-11 rounded-md border-ink/15 bg-white/50 px-5 text-sm backdrop-blur-sm"
            >
              <a href="#contact">Request a quote</a>
            </Button>
          </div>
        </div>

        <div
          className="animate-fade relative h-[52vh] min-h-[380px] w-full md:h-[78vh]"
          style={{ animationDelay: "180ms" }}
        >
          <HeroCanvas />
        </div>
      </div>
    </section>
  );
}
