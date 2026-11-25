"use client";

import {
  useEffect,
  useRef,
  useState,
  type ComponentType,
} from "react";
import Image from "next/image";

type SceneProps = { onError?: () => void };

function SceneFallback() {
  return (
    <div className="relative flex h-full min-h-[280px] items-center justify-center sm:min-h-[360px]">
      <Image
        src="/products/kiosk-fallback.webp"
        alt="کیوسک ایستاده ارتباط اول"
        width={640}
        height={820}
        className="h-auto max-h-[48vh] w-auto object-contain drop-shadow-xl sm:max-h-[60vh]"
        sizes="(max-width: 640px) 70vw, 320px"
      />
    </div>
  );
}

function ExperienceCanvas({ active }: { active: boolean }) {
  const [Scene, setScene] = useState<ComponentType<SceneProps> | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!active || Scene || failed) return;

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
  }, [active, Scene, failed]);

  if (failed) return <SceneFallback />;

  if (!Scene) {
    return (
      <div className="flex h-full min-h-[280px] items-center justify-center sm:min-h-[360px]">
        <div className="h-[65%] w-[34%] max-w-[200px] animate-pulse rounded-xl bg-[#EDF0F6]" />
      </div>
    );
  }

  return (
    <div className="h-full min-h-[280px] w-full sm:min-h-[360px]">
      <Scene onError={() => setFailed(true)} />
    </div>
  );
}

export function KioskExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px", threshold: 0.01 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="bg-white py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded bg-brand-navy/8 px-2.5 py-0.5 text-sm font-bold text-brand-navy">
            <span className="size-1.5 rounded-full bg-brand-orange" />
            تجربه تعاملی
          </span>
          <h2 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-[#1C1F24] sm:text-3xl">
            کیوسک را از نزدیک بچرخانید
          </h2>
          <p className="mt-3 text-sm leading-7 text-[#555B63] sm:text-base">
            مدل سه‌بعدی را بکشید تا از هر زاویه ببینید — چرخش ملایم خودکار هم فعال
            است.
          </p>
        </div>

        <div className="h-[52vh] min-h-[320px] w-full overflow-hidden rounded-2xl border border-[#EDF0F6] bg-[#F6F8FB] sm:h-[58vh] sm:min-h-[400px] md:h-[70vh] md:min-h-[560px]">
          <ExperienceCanvas active={active} />
        </div>
      </div>
    </section>
  );
}
