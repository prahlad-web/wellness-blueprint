"use client";

import Link from "next/link";
import { ShieldCheck, Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  services: [
    { name: "Debt Consolidation", href: "/services/debt-relief/consolidation" },
    { name: "Credit Card Relief", href: "/services/debt-relief/credit-card" },
    { name: "Solar Installation", href: "/services/home-services/solar" },
    { name: "Roofing Services", href: "/services/home-services/roofing" },
    { name: "Home Warranty", href: "/services/home-services/warranty" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "Resources", href: "/blog" },
    { name: "Locations", href: "/locations" },
  ],
  legal: [
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Terms of Service", href: "/terms-of-service" },
    { name: "Disclaimer", href: "/disclaimer" },
    { name: "TCPA Compliance", href: "/tcpa-compliance" },
    { name: "CCPA Request", href: "/ccpa" },
  ],
};

const topStates = ["California", "Texas", "Florida", "New York", "Pennsylvania", "Illinois", "Ohio", "Georgia"];

export function Footer() {
  return (
    <footer className="border-t bg-zinc-50 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-primary text-white">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold tracking-tight">
                  Wellness<span className="text-primary"> Blueprint</span>
                </span>
            </Link>
            <p className="text-sm leading-relaxed text-zinc-600">
              Connecting American families with trusted financial and home service professionals. Our mission is to provide transparent guidance and verified solutions for your most important life decisions.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-zinc-600">
                <Phone className="h-4 w-4 text-primary" />
                <span>1-800-WELLNESS</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-zinc-600">
                <Mail className="h-4 w-4 text-primary" />
                <span>support@wellnessblueprint.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-zinc-600">
                <MapPin className="h-4 w-4 text-primary" />
                <span>1200 Avenue of the Americas, NY, NY 10036</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="mb-6 font-serif text-lg font-bold">Our Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-zinc-600 transition-colors hover:text-primary">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-6 font-serif text-lg font-bold">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-zinc-600 transition-colors hover:text-primary">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-6 font-serif text-lg font-bold">Top Locations</h4>
            <ul className="grid grid-cols-2 gap-3">
              {topStates.map((state) => (
                <li key={state}>
                  <Link href={`/locations/${state.toLowerCase().replace(" ", "-")}`} className="text-sm text-zinc-600 transition-colors hover:text-primary">
                    {state}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

          <div className="mt-16 border-t pt-8">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div className="flex flex-wrap gap-6">
                {footerLinks.legal.map((link) => (
                  <Link key={link.name} href={link.href} className="text-xs font-medium text-zinc-500 hover:text-primary">
                    {link.name}
                  </Link>
                ))}
              </div>
              <p className="text-xs text-zinc-400 lg:text-right">
                &copy; {new Date().getFullYear()} Wellness Blueprint. All rights reserved.
              </p>
            </div>
            <p className="mt-4 text-center text-[11px] text-zinc-400">
              Wellness Blueprint is a referral platform and does not provide financial or home services directly.
            </p>
            <div className="mt-8 space-y-4 rounded-lg border bg-white p-6 text-[10px] leading-relaxed text-zinc-500">
              <p>
                <strong>ADVERTISING DISCLOSURE:</strong> Wellness Blueprint is an independent matching service. We are not a debt relief provider, solar installer, or contractor. We connect consumers with third-party service providers who may be able to provide the services requested. We may receive compensation from these providers for the leads generated through this website.
              </p>
              <p>
                <strong>TCPA DISCLOSURE:</strong> By clicking &ldquo;Submit&rdquo; or &ldquo;Get Quote&rdquo;, you provide your express written consent to be contacted by Wellness Blueprint and our partners at the phone number provided, including via automated technology (autodialers, pre-recorded messages, and SMS/MMS) even if your number is on a Do Not Call list. Consent is not a condition of purchase.
              </p>
              <p>
                <strong>DEBT RELIEF DISCLOSURE:</strong> Individual results may vary. Debt relief programs often require users to stop making payments to creditors, which may result in negative impacts on credit scores and potential legal action. We do not guarantee debt reduction percentages or specific timeframes.
              </p>
            </div>
          </div>
      </div>
    </footer>
  );
}
