import { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, CheckCircle2, Wrench, Home, DollarSign, Clock, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Home Warranty Plans & Coverage | Wellness Blueprint",
  description: "Protect your home's systems and appliances with a home warranty plan. Compare coverage options and get quotes from top home warranty companies. Peace of mind for homeowners.",
  keywords: "home warranty, home warranty plans, appliance warranty, home protection plan, home warranty cost, best home warranty",
  openGraph: {
    title: "Home Warranty Plans & Coverage | Wellness Blueprint",
    description: "Protect your home's systems and appliances with a home warranty plan. Compare coverage options and get quotes.",
    type: "website",
  },
};

const faqs = [
  {
    q: "What does a home warranty cover?",
    a: "Home warranties typically cover major home systems (HVAC, electrical, plumbing) and appliances (refrigerator, dishwasher, washer/dryer). Coverage varies by plan and provider. Some plans offer basic coverage while others include comprehensive protection. Pre-existing conditions may not be covered, so review terms carefully."
  },
  {
    q: "How is a home warranty different from homeowners insurance?",
    a: "Homeowners insurance covers damage from events like fires, storms, and theft. Home warranties cover breakdowns of home systems and appliances due to normal wear and tear. They're complementary—insurance handles disasters, warranties handle everyday breakdowns."
  },
  {
    q: "How much does a home warranty cost?",
    a: "Home warranty plans typically cost $300-$600 per year, plus a service call fee (usually $75-$125) each time you request service. More comprehensive plans cost more. Many homeowners find the coverage worthwhile when comparing plan costs to potential repair or replacement expenses."
  },
  {
    q: "Are home warranties worth it?",
    a: "Home warranties can be valuable for homeowners with older appliances or systems, those who aren't handy with repairs, or those who want predictable costs for home maintenance. They're less valuable if your home is new with manufacturer warranties still in effect. Consider your home's age and your comfort with handling repairs."
  },
  {
    q: "How do home warranty claims work?",
    a: "When something breaks, you contact your warranty company (usually by phone or app). They dispatch a service technician from their network. You pay the service call fee, and the warranty company covers repair or replacement costs up to policy limits. Processing time varies but most claims are addressed within a few days."
  },
];

export default function HomeWarrantyPage() {
  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden py-20 lg:py-28">
        <div className="absolute inset-0 -z-20 bg-gradient-to-br from-slate-50 via-white to-emerald-50/30" />
        <div className="absolute -top-40 -right-40 -z-10 h-[500px] w-[500px] rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <span className="mb-4 inline-block text-sm font-bold uppercase tracking-widest text-primary">Home Services</span>
            <h1 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">Home Warranty Protection</h1>
            <p className="mx-auto mb-8 max-w-2xl text-xl text-zinc-600">
              Protect yourself from unexpected repair costs. A home warranty covers your home&apos;s major systems and appliances when they break down from normal wear and tear.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="h-14 px-8 text-lg shadow-lg shadow-primary/20" asChild>
                <Link href="/#get-started">Compare Home Warranties</Link>
              </Button>
              <Button variant="outline" size="lg" className="h-14 px-8 text-lg" asChild>
                <Link href="/how-it-works">How It Works</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y bg-white py-16">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: ShieldCheck, title: "Peace of Mind", desc: "Coverage for unexpected breakdowns" },
              { icon: DollarSign, title: "Budget Protection", desc: "Predictable costs for home repairs" },
              { icon: Wrench, title: "Pro Service", desc: "Licensed technicians handle repairs" },
              { icon: Clock, title: "Fast Response", desc: "Quick service when things break" },
            ].map((benefit) => (
              <div key={benefit.title} className="text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600">
                  <benefit.icon className="h-7 w-7" />
                </div>
                <h3 className="mb-2 font-bold text-zinc-900">{benefit.title}</h3>
                <p className="text-sm text-zinc-600">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-3xl font-bold">Understanding Home Warranties</h2>
            <div className="prose prose-lg max-w-none text-zinc-600">
              <p>
                Home ownership comes with unexpected expenses. When your air conditioner fails in July or your water heater gives out, repair or replacement costs can reach thousands of dollars. A home warranty provides financial protection and peace of mind by covering these breakdowns for a predictable annual fee.
              </p>

              <h3 className="text-2xl font-bold text-zinc-900">What&apos;s Typically Covered</h3>
              
              <h4 className="text-xl font-bold text-zinc-900">Home Systems</h4>
              <ul>
                <li>Heating and cooling (HVAC)</li>
                <li>Electrical systems</li>
                <li>Plumbing systems</li>
                <li>Water heaters</li>
                <li>Ductwork</li>
              </ul>

              <h4 className="text-xl font-bold text-zinc-900">Appliances</h4>
              <ul>
                <li>Refrigerators</li>
                <li>Dishwashers</li>
                <li>Ovens and ranges</li>
                <li>Washers and dryers</li>
                <li>Garbage disposals</li>
                <li>Built-in microwaves</li>
              </ul>

              <h4 className="text-xl font-bold text-zinc-900">Optional Add-Ons</h4>
              <p>
                Many providers offer additional coverage for:
              </p>
              <ul>
                <li>Pool and spa equipment</li>
                <li>Septic systems</li>
                <li>Well pumps</li>
                <li>Guest units or ADUs</li>
                <li>Additional refrigerators</li>
              </ul>

              <h3 className="text-2xl font-bold text-zinc-900">Types of Home Warranty Plans</h3>
              <div className="not-prose my-8 grid gap-4 md:grid-cols-3">
                {[
                  { title: "Systems Plan", price: "$300-$400/yr", desc: "Covers major home systems like HVAC, electrical, and plumbing" },
                  { title: "Appliance Plan", price: "$300-$400/yr", desc: "Covers major kitchen and laundry appliances" },
                  { title: "Combo Plan", price: "$450-$600/yr", desc: "Comprehensive coverage for both systems and appliances" },
                ].map((plan) => (
                  <div key={plan.title} className="rounded-xl border bg-white p-6 shadow-sm">
                    <h4 className="mb-2 font-bold text-zinc-900">{plan.title}</h4>
                    <div className="mb-2 font-bold text-primary">{plan.price}</div>
                    <p className="text-sm text-zinc-600">{plan.desc}</p>
                  </div>
                ))}
              </div>

              <h3 className="text-2xl font-bold text-zinc-900">What to Look for in a Home Warranty</h3>
              <ul>
                <li><strong>Coverage caps:</strong> Maximum payout per item and per year</li>
                <li><strong>Service call fee:</strong> What you pay each time you request service</li>
                <li><strong>Exclusions:</strong> Pre-existing conditions, improper maintenance</li>
                <li><strong>Contractor network:</strong> Quality of service technicians in your area</li>
                <li><strong>Claim process:</strong> Ease of filing claims and response times</li>
                <li><strong>Customer reviews:</strong> Satisfaction with claims handling</li>
              </ul>

              <h3 className="text-2xl font-bold text-zinc-900">When a Home Warranty Makes Sense</h3>
              <p>
                Consider a home warranty if:
              </p>
              <ul>
                <li>Your appliances or systems are past manufacturer warranty periods</li>
                <li>You&apos;re buying a home with older systems</li>
                <li>You prefer predictable costs over surprise expenses</li>
                <li>You&apos;re not comfortable handling repairs yourself</li>
                <li>You want 24/7 access to service request filing</li>
              </ul>

              <h3 className="text-2xl font-bold text-zinc-900">Important Considerations</h3>
              <p>
                Before purchasing, understand:
              </p>
              <ul>
                <li>Pre-existing conditions are typically not covered</li>
                <li>Improper maintenance can void coverage</li>
                <li>Coverage limits may not cover full replacement costs</li>
                <li>You may not choose your own contractor</li>
                <li>Some items require inspection before coverage</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-zinc-50 py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-12 text-center text-3xl font-bold">Frequently Asked Questions</h2>
            <div className="space-y-6">
              {faqs.map((faq) => (
                <div key={faq.q} className="rounded-2xl border bg-white p-8 shadow-sm">
                  <h3 className="mb-4 text-lg font-bold text-zinc-900">{faq.q}</h3>
                  <p className="leading-relaxed text-zinc-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-4xl rounded-3xl bg-gradient-to-br from-emerald-600 to-teal-600 p-12 text-center text-white shadow-2xl md:p-16">
            <Home className="mx-auto mb-6 h-16 w-16" />
            <h2 className="mb-6 text-3xl font-bold md:text-4xl">Protect Your Home Today</h2>
            <p className="mx-auto mb-8 max-w-2xl text-lg opacity-90">
              Compare home warranty plans from top providers. Get quotes and find the coverage that fits your home and budget.
            </p>
            <Button variant="secondary" size="lg" className="h-14 px-10 text-lg" asChild>
              <Link href="/#get-started">Compare Plans</Link>
            </Button>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqs.map(faq => ({
              "@type": "Question",
              "name": faq.q,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.a
              }
            }))
          })
        }}
      />
    </div>
  );
}
