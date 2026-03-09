"use client";

import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";

const navItems = [
  { label: "Home", href: "/home#home" },
  { label: "Features", href: "/features" },
  { label: "Templates", href: "/templates" },
  { label: "Pricing", href: "/home#pricing" },
  { label: "Blogs", href: "/home#blogs" },
  { label: "About", href: "/home#about" },
  { label: "Support", href: "/home#support" },
];

export default function SiteNavbar() {
  const { asPath, pathname } = useRouter();
  const [language, setLanguage] = useState("english");
  const isHomeDashboard = pathname === "/home";
  const isActive = (href, label) =>
    asPath === href ||
    asPath.startsWith(`${href}#`) ||
    (label === "Home" && asPath.startsWith("/home"));

  return (
    <header className={`${isHomeDashboard ? "absolute inset-x-0 top-0" : "relative"} z-30`}>
      <div className="mx-auto flex w-full max-w-455 items-center justify-between px-6 py-5 sm:px-10 lg:px-16">
        <Link href="/home" className="text-[clamp(2rem,2.2vw,3.2rem)] font-extrabold tracking-tight text-white">
          craftedby.ai
        </Link>

        <nav className="hidden items-center gap-8 lg:flex xl:gap-12">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`relative text-[clamp(1.05rem,1.15vw,1.8rem)] text-white/95 transition hover:text-white ${
                isActive(item.href, item.label)
                  ? "after:absolute after:-bottom-2 after:left-0 after:h-px after:w-7 after:bg-white/90"
                  : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7 text-white/90">
            <path d="M12 2l2.2 4.5 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5L4.8 7.2l5-.7L12 2z" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>

          <div className="relative min-w-55 border border-white/30 bg-black/20">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-white/90">
              {language === "english" ? "EN" : "HI"}
            </span>
            <span className="pointer-events-none absolute left-12 top-1/2 h-4 w-px -translate-y-1/2 bg-white/30" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full appearance-none bg-transparent py-2.5 pl-16 pr-8 text-[clamp(0.95rem,1vw,1.1rem)] lowercase text-white/90 outline-none"
            >
              <option value="english" className="bg-[#111318] text-white">
                english
              </option>
              <option value="hindi" className="bg-[#111318] text-white">
                hindi
              </option>
            </select>
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-white/70">
              v
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
