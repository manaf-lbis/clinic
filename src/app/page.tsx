import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { TrustMetrics } from "@/components/trust-metrics";
import { ConcernFinder } from "@/components/concern-finder";
import { TreatmentsGrid } from "@/components/treatments-grid";
import { StackingCareCards } from "@/components/stacking-care-cards";
import { BookingCard } from "@/components/booking-card";
import { DoctorProfile } from "@/components/doctor-profile";
import { ReviewsSection } from "@/components/reviews-section";
import { FaqLocation } from "@/components/faq-location";
import { Footer } from "@/components/footer";
import { MobileActionBar } from "@/components/mobile-action-bar";
import { CursorEngagement } from "@/components/cursor-engagement";
import { MotionProvider, ScrollProgressBar } from "@/components/motion-reveal";

export default function Home() {
  return (
    <MotionProvider>
      <div className="flex min-h-screen flex-col bg-white text-neutral-950">
        <ScrollProgressBar />
        <CursorEngagement />
        <Header />
        <main className="flex-1">
          <Hero />
          <TrustMetrics />
          <ConcernFinder />
          <TreatmentsGrid />
          <StackingCareCards />
          <BookingCard />
          <DoctorProfile />
          <ReviewsSection />
          <FaqLocation />
        </main>
        <Footer />
        <MobileActionBar />
      </div>
    </MotionProvider>
  );
}
