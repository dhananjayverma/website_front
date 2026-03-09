import Image from "next/image";
import { motion } from "framer-motion";

export default function FeatureSplitSection({
  heading,
  title,
  description,
  mainImage,
  overlayImage,
  reverse = false,
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="mt-18 rounded-xs bg-[#0f2b6f] p-6 sm:p-8 lg:p-10"
    >
      {heading ? (
        <h2 className="mb-10 text-[clamp(1.7rem,4vw,4.2rem)] font-medium leading-[1.05] tracking-[-0.02em] text-white">
          {heading}
        </h2>
      ) : null}

      <div
        className={`grid items-end gap-10 lg:grid-cols-2 ${
          reverse ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        <div className="rounded-[26px] bg-[#f1f2f5] px-8 py-8 text-[#0f2b6f] sm:px-10 sm:py-10 lg:min-h-107.5">
          <h3 className="text-[clamp(1.5rem,2.4vw,3rem)] font-medium leading-[1.15]">
            {title}
          </h3>
          <p className="mt-18 text-[clamp(1.1rem,1.65vw,2.2rem)] leading-[1.28]">
            {description}
          </p>
        </div>

        <div className="relative h-80 sm:h-107.5 lg:h-125">
          <div className="absolute right-8 top-0 h-[76%] w-[62%] overflow-hidden border border-white/20">
            <Image src={mainImage} alt="feature visual" fill className="object-cover" />
          </div>
          <div className="absolute bottom-0 left-0 h-[70%] w-[82%] overflow-hidden rounded-[10px] border border-white/15">
            <Image src={overlayImage} alt="feature panel" fill className="object-cover" />
          </div>
        </div>
      </div>
    </motion.section>
  );
}
