import { motion } from "framer-motion";
import Image from "next/image";
import FeaturesShowcaseSection from "@/components/FeaturesShowcaseSection";
import {
  cards,
  containerVariants,
  getCardVariants,
  heroDescription,
  heroDescriptionLineTwo,
  heroTitle,
  heroTitleLineTwo,
  featuresBaseBg,
  featuresOverlayBg,
  showcaseSections,
} from "@/utils/featuresPageData";

export default function FeaturesPage() {
  return (
    <main className="relative overflow-x-hidden text-white" style={{ backgroundColor: featuresBaseBg }}>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: featuresOverlayBg,
        }}
      />

      <section className="relative mx-auto max-w-450 px-6 pb-10 pt-14 sm:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="mx-auto max-w-230 text-center"
        >
          <h1 className="text-[clamp(1.45rem,3.15vw,3.25rem)] font-medium leading-[1.08] tracking-[-0.015em]">
            {heroTitle}
            <br />
            {heroTitleLineTwo}
          </h1>
          <p className="mx-auto mt-5 max-w-165 text-[clamp(0.85rem,0.92vw,1.05rem)] leading-[1.38] text-white/85">
            {heroDescription}
            <br />
            {heroDescriptionLineTwo}
          </p>
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.4, ease: "easeOut" }}
            className="mt-5 bg-white px-5 py-1.5 text-[clamp(0.85rem,0.95vw,1.1rem)] font-medium uppercase tracking-[0.02em] text-[#1137f5]"
          >
            Get Started
          </motion.button>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.18 }}
          className="mt-12 grid gap-8 lg:grid-cols-3"
        >
          {cards.map((card, index) => (
            <motion.div
              key={card.src}
              variants={getCardVariants(index)}
              className={`relative aspect-16/10 w-full overflow-hidden bg-[#0d1428] ${
                index % 3 === 1 ? "lg:translate-y-6" : ""
              }`}
            >
              <Image src={card.src} alt={card.alt} fill className="object-cover object-center" />
            </motion.div>
          ))}
        </motion.div>

      </section>

      <section className="mt-16 w-full bg-[#0a2a70] py-6 sm:py-9 lg:py-12">
        <div className="mx-auto max-w-450 px-6 sm:px-10 lg:px-16">
          {showcaseSections.map((section, index) => (
            <FeaturesShowcaseSection
              key={section.title}
              heading={section.heading}
              title={section.title}
              description={section.description}
              mainImage={section.mainImage}
              reverse={section.reverse}
              className={index > 0 ? "mt-14" : ""}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
