const footerColumns = [
  {
    title: "Support",
    links: ["Download and install", "Help Centre", "Crafted Community", "Enterprise Support", "Genuine software"],
  },
  {
    title: "Craftedby",
    links: ["About", "AI Overview", "Corporate responsibility", "Investor Relations", "Supply chain", "Trust Centre", "Events"],
  },
  {
    title: "For business",
    links: ["Creative Cloud for business", "Creative Cloud for enterprise", "Acrobat for business"],
    secondaryTitle: "For mobile",
    secondaryLinks: ["Apps for iOS", "Apps for Android"],
  },
  {
    title: "For education",
    links: ["Discounts for students and teachers", "Schools and universities", "Digital Learning Solutions"],
  },
];

const socialLinks = [
  {
    label: "Facebook",
    href: "#",
    icon: <path d="M15 3h-2.2C10.7 3 9 4.7 9 6.8V9H7v3h2v7h3v-7h2.4l.6-3H12V7.2c0-.7.3-1.2 1.2-1.2H15V3z" />,
  },
  {
    label: "Instagram",
    href: "#",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" ry="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17.2" cy="6.8" r="1.1" />
      </>
    ),
  },
  {
    label: "YouTube",
    href: "#",
    icon: (
      <>
        <rect x="2.5" y="6" width="19" height="12" rx="4" ry="4" />
        <path d="M10 9.5l5 2.5-5 2.5V9.5z" fill="#252629" />
      </>
    ),
  },
  {
    label: "X",
    href: "#",
    icon: <path d="M4 4l6.5 7.7L4.7 20H7l4.6-5.5L16.3 20H20l-6.8-8L19 4h-2.3l-4.1 5L8.8 4H4z" />,
  },
  {
    label: "Pinterest",
    href: "#",
    icon: <path d="M12 2.5a9.5 9.5 0 00-3.4 18.4l1.1-4.2c-.3-.7-.6-1.8-.6-2.9 0-2.4 1.5-4.2 3.3-4.2 1.5 0 2.2 1.1 2.2 2.4 0 1.5-1 3.7-1.5 5.8-.4 1.7.8 3.1 2.4 3.1 2.9 0 4.8-3.7 4.8-8.1 0-3.3-2.2-5.8-6.2-5.8-4.5 0-7.3 3.3-7.3 7 0 1.3.4 2.2 1.1 2.9.3.3.3.4.2.8l-.3 1.2c-.1.4-.4.6-.9.4-1.9-.8-2.8-2.9-2.8-5.3 0-4 3.4-8.8 10.1-8.8 5.4 0 9 3.9 9 8.1 0 5.5-3.1 9.6-7.6 9.6-1.5 0-3-.8-3.5-1.8l-.9 3.3c-.3 1.2-.9 2.4-1.5 3.2a9.5 9.5 0 109.9-16.8z" />,
  },
];

export default function SiteFooter() {
  return (
    <footer id="support" className="mt-10 bg-[#252629] text-white/80">
      <div className="mx-auto grid w-full max-w-[1800px] gap-10 px-6 py-12 sm:px-10 lg:grid-cols-4 lg:gap-14 lg:px-16 lg:py-16">
        <div>
          <h3 className="text-[clamp(1.02rem,1.22vw,1.45rem)] font-semibold text-white/85">{footerColumns[0].title}</h3>
          <ul className="mt-4 space-y-2.5 text-[clamp(0.86rem,0.92vw,1.03rem)] leading-tight text-white/75">
            {footerColumns[0].links.map((link) => (
              <li key={link}>{link}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[clamp(1.02rem,1.22vw,1.45rem)] font-semibold text-white/85">{footerColumns[1].title}</h3>
          <ul className="mt-4 space-y-2.5 text-[clamp(0.86rem,0.92vw,1.03rem)] leading-tight text-white/75">
            {footerColumns[1].links.map((link) => (
              <li key={link}>{link}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[clamp(1.02rem,1.22vw,1.45rem)] font-semibold text-white/85">{footerColumns[2].title}</h3>
          <ul className="mt-4 space-y-2.5 text-[clamp(0.86rem,0.92vw,1.03rem)] leading-tight text-white/75">
            {footerColumns[2].links.map((link) => (
              <li key={link}>{link}</li>
            ))}
          </ul>
          <h4 className="mt-9 text-[clamp(1.02rem,1.22vw,1.45rem)] font-semibold text-white/85">{footerColumns[2].secondaryTitle}</h4>
          <ul className="mt-4 space-y-2.5 text-[clamp(0.86rem,0.92vw,1.03rem)] leading-tight text-white/75">
            {footerColumns[2].secondaryLinks.map((link) => (
              <li key={link}>{link}</li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <h3 className="text-[clamp(1.02rem,1.22vw,1.45rem)] font-semibold text-white/85">{footerColumns[3].title}</h3>
            <ul className="mt-4 space-y-2.5 text-[clamp(0.86rem,0.92vw,1.03rem)] leading-tight text-white/75">
              {footerColumns[3].links.map((link) => (
                <li key={link}>{link}</li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex items-center gap-4 text-white/80 lg:justify-end">
            {socialLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                aria-label={item.label}
                className="inline-flex h-7 w-7 items-center justify-center text-white/75 transition hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                  {item.icon}
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/6 bg-[#212226] py-5 text-center text-[clamp(0.82rem,0.9vw,1rem)] text-white/70">
        Copyright &copy; 2025 All rights reserved.
      </div>
    </footer>
  );
}
