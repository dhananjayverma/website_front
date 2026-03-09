import Link from "next/link";

export default function AuthSectionPanel({
  heading,
  description,
  prompt,
  ctaLabel,
  ctaHref,
}) {
  return (
    <section className="w-full max-w-160 text-center">
      <h2 className="whitespace-nowrap text-[40px] font-semibold leading-none tracking-[8px] text-white">
        {heading}
      </h2>

      <p className="mx-auto mt-10 max-w-115 text-[12px] leading-[1.6] tracking-[0.13em] text-white/90">
        {description.map((line, index) => (
          <span key={line}>
            {line}
            {index < description.length - 1 ? <br /> : null}
          </span>
        ))}
      </p>

      <p className="mt-10 text-[clamp(1.1rem,1.2vw,0.45rem)] font-semibold leading-none text-white">
        {prompt}
      </p>

      <Link
        href={ctaHref}
        className="mt-8 inline-flex h-14 w-52.5 items-center justify-center rounded-[10px] border border-white/80 text-[clamp(1rem,1.1vw,1.3rem)] font-semibold leading-none tracking-[0.01em] transition hover:bg-white hover:text-black"
      >
        {ctaLabel}
      </Link>
    </section>
  );
}
