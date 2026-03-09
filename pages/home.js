import CtaBlueSection from "@/components/CtaBlueSection";
import FaqSection from "@/components/FaqSection";
import ImageOnlySection from "@/components/ImageOnlySection";
import PortfolioFeatureSection from "@/components/PortfolioFeatureSection";
import Image from "next/image";

export default function HomePage() {
  return (
    <main className="w-full overflow-x-hidden text-white">
      <section id="home" className="relative min-h-screen w-full overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/astro.png"
            alt="Astronaut background"
            fill
            priority
            className="object-cover object-center"
          />
        </div>

        <div className="relative z-10 h-[82vh]" />
      </section>

      <div className="relative z-10">
        <div id="features">
          <PortfolioFeatureSection
            title="Consistent, on-brand portfolios at scale"
            description="Whether you're a starting creative that wants their work to be recognized or a big company focused on brand consistency, you want people to know whose work they're seeing. Build clean digital portfolios with a consistent identity and a premium presentation."
          />
        </div>

        <div id="templates">
          <PortfolioFeatureSection
            reverse
            title="Get inspired by these portfolio examples"
            description="From product portfolios to real estate showcases, craftedby.ai makes it easy for businesses to create, enhance, and personalize professional digital portfolios that look refined and stay on-brand."
          />
        </div>

        <div id="pricing">
          <ImageOnlySection />
        </div>
        <div id="blogs">
          <FaqSection />
        </div>
        <div id="about">
          <CtaBlueSection />
        </div>
      </div>
    </main>
  );
}
