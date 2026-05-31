import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { MenuSection } from "@/components/sections/MenuSection";
import { EventsSection } from "@/components/sections/EventsSection";
import { ReserveSection } from "@/components/sections/ReserveSection";
import { LocationsSection } from "@/components/sections/LocationsSection";
import { CateringSection } from "@/components/sections/CateringSection";
import { GiftCardsSection } from "@/components/sections/GiftCardsSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <MenuSection />
      <ReserveSection />
      <EventsSection />
      <LocationsSection />
      <CateringSection />
      <GiftCardsSection />
      <GallerySection />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}
