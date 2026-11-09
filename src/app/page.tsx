import { Hero } from "@/components/Hero";
import { KioskCarousel } from "@/components/KioskCarousel";
import { Products } from "@/components/Products";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <KioskCarousel />
      <Products />
      <About />
      <Contact />
    </>
  );
}
