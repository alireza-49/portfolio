import { connection } from "next/server";
import { Suspense } from "react";
import "./hero.css";
import "./home-motion.css";
import { ContactSection } from "@/components/contact-section";
import { EstimatorSection } from "@/components/estimator-section";
import { HeroSection } from "@/components/hero-section";
import { HomeMotionProvider } from "@/components/home-motion/motion-provider";
import { ProjectsSection } from "@/components/projects-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhyMeSection } from "@/components/why-me-section";
import { getEstimatorConfig } from "@/lib/content";

/** The estimator is editable in the console, so the page reads it per request. */
export const instant = false;

async function LiveEstimator() {
  await connection();
  return <EstimatorSection config={await getEstimatorConfig()} />;
}

export default function Home() {
  return (
    <HomeMotionProvider>
      <SiteHeader />
      <main className='flex w-full flex-1 flex-col bg-paper pt-15' dir='rtl'>
        <HeroSection />
        <WhyMeSection />
        <ProjectsSection />
        {/* Keep the navigation target stable while the database wakes up. */}
        <div id="estimator-section" className="scroll-mt-16 empty:hidden">
          <Suspense
            fallback={
              <div role="status" className="min-h-[53rem] bg-paper-dim px-4 py-12 text-center font-bold text-indigo-ink">
                در حال دریافت اطلاعات برآورد هزینه…
              </div>
            }
          >
            <LiveEstimator />
          </Suspense>
        </div>
        <ContactSection />
      </main>
      <SiteFooter />
    </HomeMotionProvider>
  );
}
