import HeroBanner from "../components/home/HeroBanner";
import OneHundredPercentSection from "../components/home/OneHundredPercentSection";
import SpeciesHabitatsShowcase from "../components/home/SpeciesHabitatsShowcase";
import VisionToActionSection from "../components/home/VisionToActionSection";
import TrustVerificationRibbon from "../components/home/TrustVerificationRibbon";
import CommunityStewardsSection from "../components/home/CommunityStewardsSection";
import TestimonialsSection from "../components/home/TestimonialsSection";
import ProvenResultsSection from "../components/home/ProvenResultsSection";
import PartnersSection from "../components/home/PartnersSection";
import RecentNewsSection from "../components/home/RecentNewsSection";

export default function Home() {
  return (
    <>
      {/* 1. Fullscreen Nature Video Hero (Saving Wildlife Together) */}
      <HeroBanner />

      {/* 2. WCN 100% Pattern Section (animal-print-01.svg with See How & Donate Now) */}
      <OneHundredPercentSection />

      {/* 3. WCN "Species & Habitats We Protect" Showcase Grid */}
      <SpeciesHabitatsShowcase />

      {/* 4. WCN "Turning Vision Into Action" (Afi Mountain Rainforest Sunrise Canopy) */}
      <VisionToActionSection />

      {/* 5. WCN "Working Together for Wildlife" (PADIC Eco-Guards at Elephant Monument) */}
      <CommunityStewardsSection />

      {/* 6. Frontline Testimonials & Voices (Stories from the Frontline) */}
      <TestimonialsSection />

      {/* 7. WCN "Global Reach. Proven Results." (Forest Footer Background + Gorilla) */}
      <ProvenResultsSection />

      {/* 8. WCN Top-Rated Conservation Charity & Action Cards (Immediately after Global Reach. Proven Results.) */}
      <TrustVerificationRibbon />

      {/* 9. Sponsors & Partners Brief Logo Wall */}
      <PartnersSection />

      {/* 10. Recent Field Dispatches & Updates */}
      <RecentNewsSection />
    </>
  );
}

