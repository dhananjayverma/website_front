import Image from "next/image";
import { featuresBaseBg, featuresOverlayBg } from "@/utils/featuresPageData";

const templateFilters = ["ALL", "LANDING PAGE", "AI", "FORM", "DESIGN", "TOOL", "GAME"];

function TemplateTile({ src, alt, className = "", imageClassName = "object-cover" }) {
  return (
    <article className={`relative overflow-hidden border border-white/10 bg-[#090d17] ${className}`}>
      <Image src={src} alt={alt} fill className={imageClassName} />
    </article>
  );
}

export default function TemplatesPage() {
  return (
    <main className="relative overflow-x-hidden text-white" style={{ backgroundColor: featuresBaseBg }}>
      <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: featuresOverlayBg }} />

      <section className="relative mx-auto max-w-420 px-4 pb-20 pt-12 sm:px-8 lg:px-12">
        <header className="mx-auto max-w-245 text-center">
          <h1 className="text-[clamp(2rem,4.7vw,5rem)] font-medium tracking-[0.02em]">MAKE TEMPLATES YOUR OWN</h1>
          <p className="mx-auto mt-5 max-w-185 text-[clamp(0.95rem,1.25vw,1.7rem)] leading-relaxed text-white/85">
            View templates and easily duplicate them to make them your own, customizing them to suit your unique
            needs.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {templateFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                className="rounded-full border border-white/80 px-5 py-1.5 text-xs tracking-wide text-white transition hover:bg-white/12 sm:text-sm"
              >
                {filter}
              </button>
            ))}
          </div>
        </header>

        <div className="mt-14 space-y-7">
          <div className="grid items-start gap-7 xl:grid-cols-[0.85fr_2fr_0.85fr]">
            <TemplateTile src="/doc/sc1.png" alt="Template card one" className="aspect-336/662" />
            <div className="space-y-7">
              <TemplateTile src="/doc/sc3.png" alt="Template card two" className="aspect-770/428" />
              <TemplateTile src="/doc/sc5.png" alt="Template card three" className="aspect-768/422" />
            </div>
            <TemplateTile src="/doc/sc4.png" alt="Template card four" className="aspect-340/669" />
          </div>

          <div className="grid items-start gap-7 xl:grid-cols-[0.85fr_2fr_0.85fr]">
            <TemplateTile src="/doc/sc6.png" alt="Template card five" className="aspect-339/668 xl:-mt-44" />
            <TemplateTile src="/doc/sc44.png" alt="Template card six" className="aspect-768/422" />
            <TemplateTile src="/doc/sc7.png" alt="Template card seven" className="aspect-336/658 xl:-mt-44" />
          </div>

          <div className="grid items-start gap-7 xl:grid-cols-2">
            <TemplateTile src="/doc/sc8.png" alt="Template card eight" className="aspect-710/558" />
            <TemplateTile src="/doc/sc9.png" alt="Template card nine" className="aspect-754/560" />
          </div>

          <div className="grid items-start gap-7 xl:grid-cols-[0.85fr_2fr_0.85fr]">
            <TemplateTile src="/doc/sc10.png" alt="Template card ten" className="aspect-330/529" />
            <TemplateTile src="/doc/sc11.png" alt="Template card eleven" className="aspect-773/535" />
            <TemplateTile src="/doc/sc12.png" alt="Template card twelve" className="aspect-331/539" />
          </div>
        </div>

        <p className="pt-16 text-center text-[clamp(1.2rem,2vw,2.1rem)] font-semibold text-white/80">Load more.....</p>
      </section>
    </main>
  );
}
