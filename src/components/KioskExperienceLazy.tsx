"use client";

import dynamic from "next/dynamic";

export const KioskExperienceLazy = dynamic(
  () =>
    import("@/components/KioskExperience").then((m) => m.KioskExperience),
  {
    ssr: false,
    loading: () => (
      <section className="bg-white py-16 md:py-20" aria-busy="true">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="h-[52vh] min-h-[320px] animate-pulse rounded-2xl bg-[#F6F8FB] sm:h-[58vh] md:h-[70vh]" />
        </div>
      </section>
    ),
  }
);
