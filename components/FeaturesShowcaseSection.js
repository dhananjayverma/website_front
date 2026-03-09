import Image from "next/image";
import { motion } from "framer-motion";

export default function FeaturesShowcaseSection({
  heading,
  title,
  description,
  mainImage,
  reverse = false,
  className = "",
}) {
  const cardClass = reverse
    ? "rounded-[30px] bg-[#f1f2f5] px-7 py-7 text-[#0f2b6f] sm:px-10 sm:py-10 lg:min-h-[390px] lg:px-12 lg:py-8 lg:flex lg:flex-col"
    : "rounded-[30px] bg-[#f1f2f5] px-7 py-7 text-[#0f2b6f] sm:px-10 sm:py-10 lg:min-h-[300px] lg:px-10 lg:py-8 lg:flex lg:flex-col";

  const titleClass = reverse
    ? "max-w-100 text-[clamp(1.45rem,2.2vw,2.4rem)] font-medium leading-[1.08]"
    : "max-w-110 text-[clamp(1.55rem,2.4vw,2.8rem)] font-medium leading-[1.1]";

  const descriptionClass = reverse
    ? "mt-8 max-w-108 text-[clamp(1rem,1.35vw,2rem)] leading-[1.34] lg:mt-auto lg:pt-24 font-medium"
    : "mt-6 max-w-120 text-[clamp(1rem,1.4vw,2rem)] leading-[1.32] lg:mt-auto lg:pt-8 font-medium";
  const headingParts = heading ? heading.split(",") : [];

  const gridClass = reverse
    ? "grid items-end gap-7 lg:grid-cols-[0.9fr_0.72fr] lg:gap-7 lg:[&>*:first-child]:order-2"
    : "grid items-end gap-8 lg:grid-cols-[1.24fr_0.9fr] lg:gap-10";

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={className}
    >
      {heading ? (
        <h2 className="mb-8 max-w-200 text-[clamp(1.5rem,3.8vw,4.6rem)] font-medium leading-[1.04] tracking-[-0.02em] text-white">
          {headingParts.length > 1 ? (
            <>
              {`${headingParts[0]},`}
              <br />
              {headingParts.slice(1).join(",").trim()}
            </>
          ) : (
            heading
          )}
        </h2>
      ) : null}

      <div className={gridClass}>
        <div className={cardClass}>
          <h3 className={titleClass}>
            {title}
          </h3>
          <p className={descriptionClass}>
            {description}
          </p>
        </div>

        <div className={reverse ? "relative h-56 sm:h-72 lg:h-97.5" : "relative h-56 sm:h-72 lg:h-75"}>
          {reverse ? (
            <>
              <div className="absolute bottom-4 left-0 h-[86%] w-[90%] overflow-hidden rounded-[10px] shadow-[0_20px_50px_rgba(0,0,0,0.32)]">
                <Image src={mainImage} alt="feature main" fill className="object-cover object-center" />
              </div>
            </>
          ) : (
            <>
              <div className="absolute bottom-0 left-0 h-[88%] w-[96%] overflow-hidden rounded-[10px] shadow-[0_20px_50px_rgba(0,0,0,0.32)]">
                <Image src={mainImage} alt="feature main" fill className="object-cover object-center" />
              </div>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
}
