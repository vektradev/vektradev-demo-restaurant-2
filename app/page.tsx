import { DemoBanner } from "@/components/ui/DemoBanner";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { MenuSection } from "@/components/sections/MenuSection";
import { Gallery } from "@/components/sections/Gallery";
import { About } from "@/components/sections/About";
import { Reviews } from "@/components/sections/Reviews";
import { ReservationSection } from "@/components/sections/ReservationSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <DemoBanner />
      <Header />
      <main>
        <Hero />
        <MenuSection />
        <About />
        <Gallery />
        <Reviews />
        <ReservationSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
