import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { Products } from "@/components/Products";
import { KioskExperience } from "@/components/KioskExperience";
import { About } from "@/components/About";
import { AdminPanel } from "@/components/AdminPanel";
import { CtaBand } from "@/components/CtaBand";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Products />
      <KioskExperience />
      <AdminPanel />
      <About />
      <CtaBand />
      <Contact />
    </>
  );
}
