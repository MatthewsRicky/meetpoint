import HeroSection from "@/components/home/sections/HeroSection";
import IntroSection from "@/components/home/sections/IntroSection";
import FoodHighlightsSection from "@/components/home/sections/FoodHighlightsSection";
import MenuPreviewSection from "@/components/home/sections/MenuPreviewSection";
import DeliverySection from "@/components/home/sections/DeliverySection";
import AboutSection from "@/components/home/sections/AboutSection";
import GallerySection from "@/components/home/sections/GallerySection";
import ReviewsSection from "@/components/home/sections/ReviewsSection";
import LocationSection from "@/components/home/sections/LocationSection";
import FinalCtaSection from "@/components/home/sections/FinalCtaSection";

export default function HomePage() {
  return (
    <main className="overflow-hidden">
      <HeroSection />
      <IntroSection />
      <FoodHighlightsSection />
      <MenuPreviewSection />
      <DeliverySection />
      <AboutSection />
      <GallerySection />
      <ReviewsSection />
      <LocationSection />
      <FinalCtaSection />
    </main>
  );
}
