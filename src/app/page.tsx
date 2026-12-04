import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { TrustMetrics } from "@/components/trust-metrics";
import { ConcernFinder } from "@/components/concern-finder";
import { TreatmentsGrid } from "@/components/treatments-grid";
import { TransformationsCarousel } from "@/components/transformations-carousel";
import { BookingCard } from "@/components/booking-card";
import { DoctorProfile } from "@/components/doctor-profile";
import { ReviewsSection } from "@/components/reviews-section";
import { FaqLocation } from "@/components/faq-location";
import { Footer } from "@/components/footer";
import { MobileActionBar } from "@/components/mobile-action-bar";
import { CursorEngagement } from "@/components/cursor-engagement";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <CursorEngagement />
      <Header />
      <main className="flex-1">
        <Hero />
        <TrustMetrics />
        <ConcernFinder />
        <TreatmentsGrid />
        <TransformationsCarousel />
        <BookingCard />
        <DoctorProfile />
        <ReviewsSection />
        <FaqLocation />
      </main>
      <Footer />
      <MobileActionBar />
    </div>
  );
}
