export default function CtaBlueSection() {
  return (
    <section className="border-t border-white/30 bg-[#1137f5] px-6 py-4 sm:px-10 lg:px-20 xl:px-24">
      <div
        className="mx-auto flex w-full max-w-[1500px] flex-col items-center justify-center py-2 text-center"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(111,223,255,0.85) 1.2px, transparent 1.8px), radial-gradient(circle, rgba(111,223,255,0.55) 1px, transparent 1.6px)",
          backgroundSize: "140px 140px, 95px 95px",
          backgroundPosition: "0 0, 35px 45px",
        }}
      >
        <h2 className="max-w-[900px] text-[clamp(1.4rem,2.2vw,2.6rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-white">
          Create digital portfolios for products, services, and brands in
          minutes
        </h2>

        <button
          type="button"
          className="mt-3 bg-white px-8 py-2 text-[clamp(1rem,1.15vw,1.35rem)] font-medium leading-none text-[#1137f5] transition hover:bg-white/90"
        >
          make portfolio
        </button>
      </div>
    </section>
  );
}
