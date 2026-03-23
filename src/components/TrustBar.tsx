import React from "react";

type TrustLogo = {
  key: string;
  title: string;
  svg: React.ReactNode;
};

const logos: TrustLogo[] = [
  {
    key: "bbb",
    title: "BBB Accredited Business",
    svg: (
      <svg viewBox="0 0 120 40" xmlns="http://www.w3.org/2000/svg" className="h-6 md:h-8 w-auto">
        <rect x="1" y="1" width="118" height="38" rx="8" fill="#005A9C" />
        <text x="60" y="26" textAnchor="middle" fontFamily="Inter, system-ui, sans-serif" fontSize="14" fontWeight="700" fill="#fff">BBB</text>
      </svg>
    ),
  },
  {
    key: "rapidssl",
    title: "RapidSSL Secured",
    svg: (
      <svg viewBox="0 0 140 40" xmlns="http://www.w3.org/2000/svg" className="h-6 md:h-8 w-auto">
        <rect x="1" y="1" width="138" height="38" rx="8" fill="#FF6F00" />
        <text x="70" y="26" textAnchor="middle" fontFamily="Inter, system-ui, sans-serif" fontSize="14" fontWeight="700" fill="#fff">RapidSSL</text>
      </svg>
    ),
  },
  {
    key: "norton",
    title: "Norton Secured",
    svg: (
      <svg viewBox="0 0 120 40" xmlns="http://www.w3.org/2000/svg" className="h-6 md:h-8 w-auto">
        <rect x="1" y="1" width="118" height="38" rx="8" fill="#F5C20C" />
        <circle cx="28" cy="20" r="10" fill="#111" />
        <polyline points="22,20 26,24 34,16" stroke="#F5C20C" strokeWidth="3" fill="none" />
        <text x="80" y="25" textAnchor="middle" fontFamily="Inter, system-ui, sans-serif" fontSize="12" fontWeight="700" fill="#111">Norton</text>
      </svg>
    ),
  },
  {
    key: "mcafee",
    title: "McAfee SECURE",
    svg: (
      <svg viewBox="0 0 130 40" xmlns="http://www.w3.org/2000/svg" className="h-6 md:h-8 w-auto">
        <rect x="1" y="1" width="128" height="38" rx="8" fill="#C0191F" />
        <path d="M20 10 L28 10 L28 30 L20 30 Z" fill="#fff" />
        <path d="M20 10 L24 14 L28 10" fill="#fff" />
        <text x="85" y="25" textAnchor="middle" fontFamily="Inter, system-ui, sans-serif" fontSize="12" fontWeight="700" fill="#fff">McAfee</text>
      </svg>
    ),
  },
  {
    key: "truste",
    title: "TRUSTe Certified Privacy",
    svg: (
      <svg viewBox="0 0 140 40" xmlns="http://www.w3.org/2000/svg" className="h-6 md:h-8 w-auto">
        <rect x="1" y="1" width="138" height="38" rx="8" fill="#66BB6A" />
        <circle cx="26" cy="20" r="10" fill="#fff" />
        <text x="26" y="24" textAnchor="middle" fontFamily="Inter, system-ui, sans-serif" fontSize="12" fontWeight="800" fill="#66BB6A">e</text>
        <text x="90" y="25" textAnchor="middle" fontFamily="Inter, system-ui, sans-serif" fontSize="12" fontWeight="700" fill="#fff">TRUSTe</text>
      </svg>
    ),
  },
];

export function TrustBar() {
  return (
    <section aria-label="Security and accreditation" className="py-6 md:py-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="rounded-2xl border bg-white/80 p-4 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-white/60 md:p-6">
          <div className="mb-3 flex items-center justify-center gap-2 text-xs font-semibold text-zinc-500 md:mb-4 md:text-sm">
            <span>Trusted by US consumers</span>
            <span className="hidden h-4 w-px bg-zinc-200 md:block" />
            <span>Secured & Verified</span>
          </div>
          {/* Row scroller for small screens */}
          <div className="flex gap-3 overflow-x-auto pb-1 sm:hidden [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {logos.map((item) => (
              <div key={item.key} className="min-w-[140px] flex-1">
                <div
                  className="group flex items-center justify-center rounded-xl bg-white p-3 shadow-sm ring-1 ring-inset ring-zinc-100 transition-all hover:shadow-md"
                  title={item.title}
                >
                  <div className="grayscale opacity-70 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100">
                    {item.svg}
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* Grid for sm and up */}
          <div className="hidden sm:grid grid-cols-3 items-center gap-4 md:grid-cols-5 md:gap-6">
            {logos.map((item) => (
              <div key={item.key} className="flex">
                <div
                  className="group flex w-full items-center justify-center rounded-xl bg-white p-3 shadow-sm ring-1 ring-inset ring-zinc-100 transition-all hover:shadow-md"
                  title={item.title}
                >
                  <div className="grayscale opacity-70 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100">
                    {item.svg}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TrustBar;
