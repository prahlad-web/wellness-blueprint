"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  {
    name: "Debt Relief",
    href: "/services/debt-relief",
    subLinks: [
      { name: "Debt Consolidation", href: "/services/debt-relief/consolidation" },
      { name: "Credit Card Debt", href: "/services/debt-relief/credit-card" },
      { name: "Debt Settlement", href: "/services/debt-relief/settlement" },
      { name: "Medical Debt", href: "/services/debt-relief/medical-debt" },
      { name: "Personal Loans", href: "/services/debt-relief/personal-loans" },
      { name: "Payday Loan Relief", href: "/services/debt-relief/payday-loans" },
      { name: "Business Debt", href: "/services/debt-relief/business-debt" },
    ],
  },
  {
    name: "Home Services",
    href: "/services/home-services",
    subLinks: [
      { name: "Solar Installation", href: "/services/home-services/solar" },
      { name: "Roofing Services", href: "/services/home-services/roofing" },
      { name: "HVAC Services", href: "/services/home-services/hvac" },
      { name: "Plumbing Services", href: "/services/home-services/plumbing" },
      { name: "Electrical Services", href: "/services/home-services/electrical" },
      { name: "Home Warranty", href: "/services/home-services/warranty" },
      { name: "Window Replacement", href: "/services/home-services/windows" },
    ],
  },
  {
    name: "Health",
    href: "/services/health",
    subLinks: [
      { name: "Weight Loss", href: "/services/health/weight-loss" },
      { name: "Weight Gain", href: "/services/health/weight-gain" },
      { name: "Health Insurance", href: "/services/health/health-insurance" },
      { name: "Financial Planning", href: "/services/health/financial-planning" },
      { name: "Lifestyle Improvement", href: "/services/health/lifestyle-improvement" },
      { name: "Self Improvement", href: "/services/health/self-improvement" },
    ],
  },
  { name: "How It Works", href: "/how-it-works" },
  { name: "Locations", href: "/locations" },
  { name: "Resources", href: "/blog" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [activeDropdown, setActiveDropdown] = React.useState<string | null>(null);
  const [mobileDropdown, setMobileDropdown] = React.useState<string | null>(null);

  // Lock body scroll when mobile menu is open
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      setMobileDropdown(null);
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const closeMobile = () => setIsOpen(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex shrink-0 items-center gap-2" onClick={closeMobile}>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <span className="text-lg font-bold tracking-tight">
              Wellness<span className="text-primary"> Blueprint</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <div
                key={link.name}
                className="group relative"
                onMouseEnter={() => link.subLinks && setActiveDropdown(link.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={link.href}
                  className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-zinc-900"
                >
                  {link.name}
                  {link.subLinks && (
                    <ChevronDown className="h-3.5 w-3.5 text-zinc-400 transition-transform duration-200 group-hover:rotate-180" />
                  )}
                </Link>
                {link.subLinks && activeDropdown === link.name && (
                  <div className="absolute left-0 top-full z-50 w-56 rounded-xl border border-zinc-200 bg-white p-2 shadow-xl">
                    {link.subLinks.map((sub) => (
                      <Link
                        key={sub.name}
                        href={sub.href}
                        className="block rounded-lg px-3 py-2 text-sm text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-primary"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="ml-3">
              <Button size="sm" asChild>
                <Link href="/#get-started">Get Free Quote</Link>
              </Button>
            </div>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            className="relative z-50 flex h-10 w-10 items-center justify-center rounded-lg text-zinc-700 transition-colors hover:bg-zinc-100 lg:hidden"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Dark Backdrop with Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
              onClick={closeMobile}
              aria-hidden="true"
            />

            {/* Menu Panel - Slides from top */}
            <motion.div
              initial={{ y: "-100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 z-50 flex h-screen flex-col overflow-y-auto bg-white/90 shadow-2xl backdrop-blur-xl lg:hidden"
            >
              {/* Mobile Header in Drawer */}
              <div className="flex h-16 shrink-0 items-center justify-between border-b border-zinc-100/50 px-5">
                <Link href="/" className="flex items-center gap-2" onClick={closeMobile}>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white shadow-lg shadow-primary/20">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <span className="text-base font-bold tracking-tight">
                    Wellness<span className="text-primary"> Blueprint</span>
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={closeMobile}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 transition-colors hover:bg-zinc-200"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Scrollable Links with Stagger Animation */}
              <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-6">
                <div className="space-y-1">
                  {navLinks.map((link, idx) => (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + idx * 0.08, duration: 0.4 }}
                      className="border-b border-zinc-100/50 last:border-none"
                    >
                      {link.subLinks ? (
                        <div className="py-1">
                          <button
                            type="button"
                            className="flex w-full items-center justify-between rounded-xl px-4 py-4 text-[15px] font-bold text-zinc-800 transition-colors hover:bg-primary/5 active:bg-primary/10"
                            onClick={() =>
                              setMobileDropdown(mobileDropdown === link.name ? null : link.name)
                            }
                            aria-expanded={mobileDropdown === link.name}
                          >
                            <span>{link.name}</span>
                            <ChevronDown
                              className={`h-4 w-4 text-zinc-400 transition-transform duration-300 ${
                                mobileDropdown === link.name ? "rotate-180 text-primary" : ""
                              }`}
                            />
                          </button>

                          <AnimatePresence>
                            {mobileDropdown === link.name && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3, ease: "easeInOut" }}
                                className="overflow-hidden"
                              >
                                <div className="mb-2 ml-4 space-y-1 border-l-2 border-primary/20 pl-4 py-1">
                                  <Link
                                    href={link.href}
                                    className="block rounded-lg px-3 py-2.5 text-sm font-bold text-primary transition-colors hover:bg-primary/5"
                                    onClick={closeMobile}
                                  >
                                    View All {link.name}
                                  </Link>
                                  {link.subLinks.map((sub) => (
                                    <Link
                                      key={sub.name}
                                      href={sub.href}
                                      className="block rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-zinc-900 active:bg-zinc-100"
                                      onClick={closeMobile}
                                    >
                                      {sub.name}
                                    </Link>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <Link
                          href={link.href}
                          className="block rounded-xl px-4 py-4 text-[15px] font-bold text-zinc-800 transition-colors hover:bg-primary/5 active:bg-primary/10"
                          onClick={closeMobile}
                        >
                          {link.name}
                        </Link>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Drawer Footer CTA */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + navLinks.length * 0.08, duration: 0.4 }}
                className="shrink-0 border-t border-zinc-100/50 bg-white/50 px-6 py-6 backdrop-blur-md"
              >
                <Button className="w-full py-6 text-base font-bold shadow-xl shadow-primary/20" asChild>
                  <Link href="/#get-started" onClick={closeMobile}>
                    Get Free Quote
                  </Link>
                </Button>
                <div className="mt-4 flex items-center justify-center gap-4 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                  <span>No obligation</span>
                  <span className="h-1 w-1 rounded-full bg-zinc-300" />
                  <span>Secure</span>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
