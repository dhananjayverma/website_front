export default function PortfolioFeatureSection({
  title,
  description,
  reverse = false,
  imageSrc = "/im2.png",
}) {
  return (
    <section className="border-t border-white/55 px-6 py-16 sm:px-10 lg:pl-40 lg:pr-20 xl:pl-56 xl:pr-24 lg:py-22">
      <div
        className={`mx-auto grid w-full max-w-362.5 items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-18 ${
          reverse ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        <div className="relative mx-auto h-90 w-full max-w-117.5 sm:h-107.5">
          <div className="absolute -left-6 -top-6 h-[86%] w-[76%] border border-white/70" />

          <div className="absolute left-0 top-7 h-[82%] w-[72%] overflow-hidden border border-white/70 bg-zinc-200 p-3 shadow-[0_22px_50px_rgba(0,0,0,0.5)]">
            <img
              src={imageSrc}
              alt="portfolio sample"
              className="h-full w-full object-cover object-left"
            />
          </div>
        </div>

        <div className="mx-auto w-full max-w-160 text-left">
          <h2 className="text-[clamp(2rem,3.2vw,3.85rem)] font-semibold leading-[1.07] tracking-[-0.02em] text-white">
            {title}
          </h2>
          <p className="mt-8 max-w-155 text-[clamp(1rem,1.04vw,1.3rem)] leading-[1.45] text-white/88">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
