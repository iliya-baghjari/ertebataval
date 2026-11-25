import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { About } from "@/components/About";
import { AdminPanel } from "@/components/AdminPanel";
import { CtaBand } from "@/components/CtaBand";
import { Contact } from "@/components/Contact";
import { KioskExperienceLazy } from "@/components/KioskExperienceLazy";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <KioskExperienceLazy />
      <AdminPanel />
      <Features />
      <CtaBand />
      <Contact />
    </>
  );
}
