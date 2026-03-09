import Image from "next/image";

export default function ImageOnlySection() {
  return (
    <section className="border-t border-white/50 px-6 py-16 sm:px-10 lg:px-20 xl:px-24">
      <div className="mx-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-white/60 bg-black">
        <div className="relative w-full min-h-40 sm:min-h-56 lg:min-h-88">
          <Image
            src="/imae11.png"
            alt="Portfolio showcase"
            fill
            priority
            sizes="(max-width: 640px) 100vw,
                   (max-width: 1024px) 100vw,
                   1450px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}