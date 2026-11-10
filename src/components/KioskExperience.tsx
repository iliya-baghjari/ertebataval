"use client";

import { useEffect, useState, type ComponentType } from "react";
import Image from "next/image";

type SceneProps = { onError?: () => void };

function SceneFallback() {
  return (
    <div className="relative flex h-full min-h-[420px] items-center justify-center">
      <Image
        src="/products/0a4ee4ba-5a4b-4890-9384-d4f8e333a071.jpg"
        alt="کیوسک ایستاده ارتباط اول"
        width={640}
        height={820}
        className="h-auto max-h-[60vh] w-auto object-contain drop-shadow-xl"
      />
    </div>
  );
}

function ExperienceCanvas() {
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

  if (failed) return <SceneFallback />;

  if (!Scene) {
    return (
      <div className="flex h-full min-h-[420px] items-center justify-center">
        <div className="h-[65%] w-[34%] max-w-[200px] animate-pulse rounded-2xl bg-brand-navy/10" />
      </div>
    );
  }

  return (
    <div className="h-full min-h-[420px] w-full">
      <Scene onError={() => setFailed(true)} />
    </div>
  );
}

export function KioskExperience() {
  return (
    <section
      id="experience"
      className="border-t border-border/60 bg-white py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-[0.18em] text-brand-orange">
            تجربه سه‌بعدی
          </p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
            کیوسک را از نزدیک بچرخانید
          </h2>
          <p className="mt-4 text-base leading-8 text-muted-foreground">
            مدل را بکشید تا از هر زاویه ببینید — چرخش ملایم خودکار هم فعال است.
          </p>
        </div>

        <div className="h-[62vh] min-h-[440px] w-full md:h-[70vh] md:min-h-[560px]">
          <ExperienceCanvas />
        </div>
      </div>
    </section>
  );
}
