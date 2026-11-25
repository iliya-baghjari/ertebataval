import dynamic from "next/dynamic";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { About } from "@/components/About";
import { AdminPanel } from "@/components/AdminPanel";
import { CtaBand } from "@/components/CtaBand";
import { Contact } from "@/components/Contact";

const KioskExperience = dynamic(
  () =>
    import("@/components/KioskExperience").then((m) => m.KioskExperience),
  {
    loading: () => (
      <section className="bg-white py-16 md:py-20" aria-busy="true">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="h-[52vh] min-h-[320px] animate-pulse rounded-2xl bg-[#F6F8FB] sm:h-[58vh] md:h-[70vh]" />
        </div>
      </section>
    ),
  }
);

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <KioskExperience />
      <AdminPanel />
      <Features />
      <CtaBand />
      <Contact />
    </>
  );
}
