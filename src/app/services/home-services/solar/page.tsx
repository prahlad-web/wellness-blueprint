import { Metadata } from "next";
import Link from "next/link";
import { Sun, CheckCircle2, DollarSign, Leaf, Home, TrendingDown, Zap, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Solar Panel Installation Services | Wellness Blueprint",
  description: "Go solar and save on energy bills. Get free quotes from certified solar installers near you. Federal tax credits available. Start your solar journey today.",
  keywords: "solar installation, solar panels, solar energy, residential solar, solar quotes, solar installers near me, solar tax credit",
  openGraph: {
    title: "Solar Panel Installation Services | Wellness Blueprint",
    description: "Go solar and save on energy bills. Get free quotes from certified solar installers near you. Federal tax credits available.",
    type: "website",
  },
};

const faqs = [
  {
    q: "How much does solar panel installation cost?",
    a: "The average residential solar system costs between $15,000 and $25,000 before incentives. After federal tax credits, costs typically drop by 30%. Actual costs depend on system size, equipment quality, roof complexity, and local labor rates. Getting multiple quotes helps ensure competitive pricing."
  },
  {
    q: "What is the federal solar tax credit?",
    a: "The federal Investment Tax Credit (ITC) allows homeowners to deduct a percentage of their solar system cost from their federal taxes. This credit applies to both equipment and installation costs. Check current rates as they can change. The credit is non-refundable but can be carried forward to future tax years."
  },
  {
    q: "How long does solar panel installation take?",
    a: "The actual installation typically takes 1-3 days for most residential systems. However, the complete process from signing a contract to system activation usually takes 2-3 months, including permits, utility approval, and inspections. Timeline varies by location and utility company."
  },
  {
    q: "Will solar panels work on my roof?",
    a: "Solar panels work best on south-facing roofs with minimal shading, but east and west-facing installations can also be effective. Your roof should be in good condition and have enough space for the system size you need. Installers can assess your roof during a site evaluation."
  },
  {
    q: "How much can I save with solar panels?",
    a: "Savings depend on your current electricity costs, system size, and local sun exposure. Many homeowners save 50-90% on their electricity bills. Over the 25-30 year lifespan of a solar system, total savings often reach $20,000-$50,000 or more. An installer can provide a customized savings estimate."
  },
];

export default function SolarInstallationPage() {
  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden py-20 lg:py-28">
        <div className="absolute inset-0 -z-20 bg-gradient-to-br from-amber-50/50 via-white to-sky-50/30" />
        <div className="absolute -top-40 -right-40 -z-10 h-[500px] w-[500px] rounded-full bg-amber-500/10 blur-3xl" />
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <span className="mb-4 inline-block text-sm font-bold uppercase tracking-widest text-primary">Home Services</span>
            <h1 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">Solar Panel Installation</h1>
            <p className="mx-auto mb-8 max-w-2xl text-xl text-zinc-600">
              Harness the power of the sun and take control of your energy costs. Get connected with certified solar installers in your area for free, no-obligation quotes.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="h-14 px-8 text-lg shadow-lg shadow-primary/20" asChild>
                <Link href="/#get-started">Get Free Solar Quotes</Link>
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
              { icon: DollarSign, title: "Save Money", desc: "Reduce or eliminate your monthly electricity bills" },
              { icon: Leaf, title: "Go Green", desc: "Clean, renewable energy for your home" },
              { icon: Home, title: "Add Value", desc: "Increase your home's resale value" },
              { icon: ShieldCheck, title: "Tax Credits", desc: "Federal and state incentives available" },
            ].map((benefit) => (
              <div key={benefit.title} className="text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600">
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
            <h2 className="mb-8 text-3xl font-bold">Why Go Solar in 2026?</h2>
            <div className="prose prose-lg max-w-none text-zinc-600">
              <p>
                There has never been a better time to switch to solar energy. Equipment costs have dropped dramatically over the past decade, federal tax incentives remain strong, and electricity rates continue to rise. For most homeowners, solar panels now represent both an environmental choice and a smart financial investment.
              </p>

              <h3 className="text-2xl font-bold text-zinc-900">Benefits of Solar Energy</h3>
              
              <h4 className="text-xl font-bold text-zinc-900">Financial Savings</h4>
              <p>
                Solar panels generate electricity from sunlight, reducing or eliminating your need to purchase power from the utility company. Most homeowners see significant savings from month one, and systems typically pay for themselves within 6-10 years.
              </p>
              <ul>
                <li>Reduce monthly electricity bills by 50-90%</li>
                <li>Lock in energy costs for 25+ years</li>
                <li>Potential income from excess energy production (net metering)</li>
                <li>Federal tax credit reduces upfront costs</li>
              </ul>

              <h4 className="text-xl font-bold text-zinc-900">Increased Home Value</h4>
              <p>
                Studies show that homes with solar panels sell faster and at higher prices than comparable homes without solar. Buyers recognize the value of lower energy costs and the environmental benefits.
              </p>

              <h4 className="text-xl font-bold text-zinc-900">Energy Independence</h4>
              <p>
                With solar panels, you generate your own electricity and become less dependent on the utility grid. Add battery storage and you can have power even during grid outages.
              </p>

              <h3 className="text-2xl font-bold text-zinc-900">The Solar Installation Process</h3>
              <div className="not-prose my-8 grid gap-4 md:grid-cols-4">
                {[
                  { step: "1", title: "Consultation", desc: "Get quotes and assess your home's solar potential" },
                  { step: "2", title: "Design", desc: "Custom system design based on your energy needs" },
                  { step: "3", title: "Permits", desc: "Installer handles all permits and paperwork" },
                  { step: "4", title: "Installation", desc: "Professional installation, typically 1-3 days" },
                ].map((item) => (
                  <div key={item.step} className="rounded-xl border bg-white p-6 text-center shadow-sm">
                    <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-amber-500 text-lg font-bold text-white">
                      {item.step}
                    </div>
                    <h4 className="mb-2 font-bold text-zinc-900">{item.title}</h4>
                    <p className="text-sm text-zinc-600">{item.desc}</p>
                  </div>
                ))}
              </div>

              <h3 className="text-2xl font-bold text-zinc-900">Solar Panel Types</h3>
              <ul>
                <li><strong>Monocrystalline:</strong> Highest efficiency, best for limited roof space</li>
                <li><strong>Polycrystalline:</strong> Good balance of cost and efficiency</li>
                <li><strong>Thin-film:</strong> Flexible applications, lower efficiency</li>
              </ul>

              <h3 className="text-2xl font-bold text-zinc-900">Financing Options</h3>
              <p>
                Several options make solar accessible regardless of your financial situation:
              </p>
              <ul>
                <li><strong>Cash Purchase:</strong> Best long-term savings, own the system outright</li>
                <li><strong>Solar Loans:</strong> Finance the purchase, own the system</li>
                <li><strong>Leases/PPAs:</strong> No upfront cost, pay monthly for power produced</li>
              </ul>

              <h3 className="text-2xl font-bold text-zinc-900">Choosing a Solar Installer</h3>
              <p>
                When evaluating solar installers, consider:
              </p>
              <ul>
                <li>Years of experience and installations completed</li>
                <li>Certifications (NABCEP is the gold standard)</li>
                <li>Warranties on equipment and workmanship</li>
                <li>Reviews and references</li>
                <li>Financing options offered</li>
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
          <div className="mx-auto max-w-4xl rounded-3xl bg-gradient-to-br from-amber-500 to-orange-600 p-12 text-center text-white shadow-2xl md:p-16">
            <Sun className="mx-auto mb-6 h-16 w-16" />
            <h2 className="mb-6 text-3xl font-bold md:text-4xl">Start Your Solar Journey Today</h2>
            <p className="mx-auto mb-8 max-w-2xl text-lg opacity-90">
              Get free, no-obligation quotes from certified solar installers in your area. Compare options and find the best fit for your home.
            </p>
            <Button variant="secondary" size="lg" className="h-14 px-10 text-lg" asChild>
              <Link href="/#get-started">Get Free Solar Quotes</Link>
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
