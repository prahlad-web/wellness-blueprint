import { Metadata } from "next";
import Link from "next/link";
import { Zap, CheckCircle2, ShieldCheck, Clock, AlertTriangle, Lightbulb, Home, Plug } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Electrical Services & Electricians Near You | Wellness Blueprint",
  description: "Find licensed electricians for repairs, upgrades, and installations. Get free quotes for panel upgrades, wiring, outlets, and more. 24/7 emergency service available.",
  keywords: "electrician near me, electrical services, electrical repair, panel upgrade, wiring services, licensed electrician, electrical contractor",
  openGraph: {
    title: "Electrical Services & Electricians Near You | Wellness Blueprint",
    description: "Find licensed electricians for repairs, upgrades, and installations. Get free quotes from local electrical contractors.",
    type: "website",
  },
};

const faqs = [
  {
    q: "How do I know if I need to upgrade my electrical panel?",
    a: "Signs you may need a panel upgrade include: frequently tripping breakers, flickering lights, a panel that's warm to the touch, burning smells, rust or corrosion on the panel, or if your home still has a fuse box. You should also consider an upgrade if you're adding major appliances, an EV charger, or solar panels."
  },
  {
    q: "How much does it cost to hire an electrician?",
    a: "Electricians typically charge $50-$100 per hour for standard work. Small jobs like outlet installation might cost $150-$300. Panel upgrades range from $1,500-$4,000. Whole-house rewiring can cost $8,000-$15,000 or more. Always get multiple quotes and ensure they include all costs."
  },
  {
    q: "What electrical work requires a permit?",
    a: "Most jurisdictions require permits for: new circuits, panel upgrades, adding outlets in certain locations, whole-house rewiring, and any work that changes the structure of your electrical system. Minor repairs like replacing outlets or switches typically don't need permits. Your electrician should know local requirements."
  },
  {
    q: "How often should electrical systems be inspected?",
    a: "Electrical systems should be inspected every 3-5 years, or when buying a home. Older homes (25+ years) should be inspected more frequently. You should also have an inspection after any flooding, fire, or major renovation, or if you notice warning signs like flickering lights or tripping breakers."
  },
  {
    q: "What's the difference between a 100 amp and 200 amp panel?",
    a: "A 100 amp panel provides enough power for smaller homes with basic electrical needs. A 200 amp panel is standard for modern homes and necessary if you have central air conditioning, electric water heaters, or plan to add an EV charger or solar panels. Larger homes may need 300-400 amp service."
  },
];

export default function ElectricalServicesPage() {
  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden py-20 lg:py-28">
        <div className="absolute inset-0 -z-20 bg-gradient-to-br from-slate-50 via-white to-yellow-50/30" />
        <div className="absolute -top-40 -right-40 -z-10 h-[500px] w-[500px] rounded-full bg-yellow-500/10 blur-3xl" />
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <span className="mb-4 inline-block text-sm font-bold uppercase tracking-widest text-primary">Home Services</span>
            <h1 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">Professional Electrical Services</h1>
            <p className="mx-auto mb-8 max-w-2xl text-xl text-zinc-600">
              Electrical work requires expertise and precision. Connect with licensed, insured electricians in your area for safe, code-compliant installations and repairs.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="h-14 px-8 text-lg shadow-lg shadow-primary/20" asChild>
                <Link href="/#get-started">Find an Electrician</Link>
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
              { icon: ShieldCheck, title: "Licensed & Insured", desc: "All electricians verified and properly credentialed" },
              { icon: Clock, title: "24/7 Emergency", desc: "Emergency electrical service when you need it" },
              { icon: Lightbulb, title: "Code Compliant", desc: "Work meets all local and national codes" },
              { icon: Zap, title: "Free Quotes", desc: "No-obligation estimates from local pros" },
            ].map((benefit) => (
              <div key={benefit.title} className="text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-500/10 text-yellow-600">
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
            <h2 className="mb-8 text-3xl font-bold">Complete Electrical Solutions</h2>
            <div className="prose prose-lg max-w-none text-zinc-600">
              <p>
                Your home&apos;s electrical system powers everything from lights and appliances to your HVAC and home office equipment. Whether you need a simple repair or a major upgrade, working with a licensed electrician ensures safety and code compliance.
              </p>

              <div className="my-6 rounded-xl border border-amber-200 bg-amber-50 p-6 not-prose">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600" />
                  <div>
                    <h5 className="font-bold text-amber-900">Safety First</h5>
                    <p className="mt-1 text-sm text-amber-800">
                      Electrical work can be dangerous and should only be performed by licensed professionals. DIY electrical work can result in fires, electrocution, voided insurance, and code violations. Always hire a licensed electrician.
                    </p>
                  </div>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-zinc-900">Our Electrical Services</h3>
              
              <h4 className="text-xl font-bold text-zinc-900">Electrical Panel Services</h4>
              <ul>
                <li>Panel upgrades (100A to 200A or higher)</li>
                <li>Fuse box to circuit breaker conversion</li>
                <li>Sub-panel installation</li>
                <li>Breaker replacement</li>
                <li>Load balancing</li>
              </ul>

              <h4 className="text-xl font-bold text-zinc-900">Wiring Services</h4>
              <ul>
                <li>Whole-house rewiring</li>
                <li>New circuit installation</li>
                <li>Aluminum wiring remediation</li>
                <li>Knob and tube replacement</li>
                <li>Underground wiring</li>
              </ul>

              <h4 className="text-xl font-bold text-zinc-900">Outlet & Switch Work</h4>
              <ul>
                <li>GFCI outlet installation</li>
                <li>USB outlet upgrades</li>
                <li>Smart switch installation</li>
                <li>Dedicated circuits for appliances</li>
                <li>240V outlet installation (dryers, EV chargers)</li>
              </ul>

              <h4 className="text-xl font-bold text-zinc-900">Lighting Services</h4>
              <ul>
                <li>Recessed lighting installation</li>
                <li>LED upgrades</li>
                <li>Landscape lighting</li>
                <li>Ceiling fan installation</li>
                <li>Smart lighting systems</li>
              </ul>

              <h4 className="text-xl font-bold text-zinc-900">Specialty Services</h4>
              <ul>
                <li>EV charger installation</li>
                <li>Generator installation and hookup</li>
                <li>Solar panel electrical work</li>
                <li>Whole-house surge protection</li>
                <li>Home theater wiring</li>
              </ul>

              <h3 className="text-2xl font-bold text-zinc-900">Warning Signs of Electrical Problems</h3>
              <p>
                Contact an electrician immediately if you notice:
              </p>
              <ul>
                <li>Frequently tripping breakers</li>
                <li>Flickering or dimming lights</li>
                <li>Burning smells near outlets or switches</li>
                <li>Buzzing sounds from outlets or panels</li>
                <li>Warm or discolored outlets/switches</li>
                <li>Sparks when plugging in devices</li>
                <li>Shocks when touching appliances</li>
              </ul>

              <h3 className="text-2xl font-bold text-zinc-900">Choosing an Electrician</h3>
              <p>
                When hiring an electrician, verify:
              </p>
              <ul>
                <li>Valid state license</li>
                <li>Liability insurance and workers&apos; compensation</li>
                <li>Good reviews and references</li>
                <li>Willingness to pull necessary permits</li>
                <li>Detailed written estimates</li>
                <li>Warranty on workmanship</li>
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
          <div className="mx-auto max-w-4xl rounded-3xl bg-gradient-to-br from-yellow-500 to-orange-500 p-12 text-center text-white shadow-2xl md:p-16">
            <Zap className="mx-auto mb-6 h-16 w-16" />
            <h2 className="mb-6 text-3xl font-bold md:text-4xl">Need an Electrician?</h2>
            <p className="mx-auto mb-8 max-w-2xl text-lg opacity-90">
              Get free quotes from licensed electricians in your area. Compare options and find the right professional for your electrical needs.
            </p>
            <Button variant="secondary" size="lg" className="h-14 px-10 text-lg" asChild>
              <Link href="/#get-started">Get Free Quotes</Link>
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
