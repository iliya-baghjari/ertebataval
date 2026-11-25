import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { KioskExperience } from "@/components/KioskExperience";
import { About } from "@/components/About";
import { AdminPanel } from "@/components/AdminPanel";
import { CtaBand } from "@/components/CtaBand";
import { Contact } from "@/components/Contact";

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
