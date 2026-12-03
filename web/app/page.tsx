import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { PromisesSection } from "@/components/PromisesSection";
import { PopularRoutes } from "@/components/PopularRoutes";
import { DeparturesSection } from "@/components/DeparturesSection";
import { BoardingTips } from "@/components/BoardingTips";
import { PaymentSection } from "@/components/PaymentSection";
import { FaqSection } from "@/components/FaqSection";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";
import { fetchStations } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let stations: Awaited<ReturnType<typeof fetchStations>> = [];
  try {
    stations = await fetchStations();
  } catch {
    stations = [];
  }

  return (
    <div className="flex min-h-full flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero stations={stations} />
        <PromisesSection />
        <PopularRoutes />
        <DeparturesSection />
        <BoardingTips />
        <PaymentSection />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
