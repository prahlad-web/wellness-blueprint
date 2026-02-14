import { Metadata } from "next";
import Link from "next/link";
import { Home, CheckCircle2, ShieldCheck, Clock, Award, Umbrella, Wrench, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Roofing Services & Contractors Near You | Wellness Blueprint",
  description: "Find trusted roofing contractors for repairs, replacements, and inspections. Get free quotes from licensed roofers in your area. Storm damage specialists available.",
  keywords: "roofing services, roof repair, roof replacement, roofing contractors, roofing companies near me, storm damage roof, roof inspection",
  openGraph: {
    title: "Roofing Services & Contractors Near You | Wellness Blueprint",
    description: "Find trusted roofing contractors for repairs, replacements, and inspections. Get free quotes from licensed roofers in your area.",
    type: "website",
  },
};

const faqs = [
  {
    q: "How much does a new roof cost?",
    a: "A new roof typically costs between $8,000 and $25,000 depending on the size of your home, roofing materials chosen, and local labor rates. Asphalt shingles are the most affordable option, while metal, tile, and slate roofs cost more but last longer. Getting multiple quotes helps ensure fair pricing."
  },
  {
    q: "How do I know if I need a new roof or just repairs?",
    a: "Signs you may need a new roof include: age (asphalt shingles last 20-30 years), missing or curling shingles, daylight visible through roof boards, sagging areas, and repeated leaks. A professional inspection can determine whether repairs will suffice or if replacement is more cost-effective."
  },
  {
    q: "Does homeowners insurance cover roof replacement?",
    a: "Homeowners insurance typically covers roof damage caused by sudden events like storms, hail, fallen trees, or fire. It generally doesn't cover damage from wear and tear, neglect, or lack of maintenance. File a claim promptly after storm damage and document everything with photos."
  },
  {
    q: "What roofing materials are best for my area?",
    a: "The best roofing material depends on your climate. Asphalt shingles work well in most areas. Metal roofs excel in hot climates and areas with heavy snow. Clay tiles suit hot, dry climates. Impact-resistant materials are recommended in hail-prone regions. A local roofer can advise on the best options."
  },
  {
    q: "How long does roof installation take?",
    a: "Most residential roof replacements take 1-3 days for asphalt shingles. Larger homes or complex roof designs may take longer. Metal roofs and tile roofs typically require more time. Weather conditions can also affect the timeline. Your contractor should provide a timeframe estimate."
  },
];

export default function RoofingServicesPage() {
  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden py-20 lg:py-28">
        <div className="absolute inset-0 -z-20 bg-gradient-to-br from-slate-50 via-white to-rose-50/30" />
        <div className="absolute -top-40 -right-40 -z-10 h-[500px] w-[500px] rounded-full bg-rose-500/10 blur-3xl" />
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <span className="mb-4 inline-block text-sm font-bold uppercase tracking-widest text-primary">Home Services</span>
            <h1 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">Professional Roofing Services</h1>
            <p className="mx-auto mb-8 max-w-2xl text-xl text-zinc-600">
              Your roof protects everything you love. Whether you need repairs, a complete replacement, or storm damage assessment, connect with trusted local roofing contractors today.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="h-14 px-8 text-lg shadow-lg shadow-primary/20" asChild>
                <Link href="/#get-started">Get Free Roofing Quotes</Link>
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
              { icon: ShieldCheck, title: "Licensed Pros", desc: "Verified, licensed, and insured contractors" },
              { icon: Umbrella, title: "Storm Damage", desc: "Emergency repairs and insurance claim help" },
              { icon: Award, title: "Quality Work", desc: "Workmanship warranties included" },
              { icon: DollarSign, title: "Free Quotes", desc: "No-obligation estimates from multiple pros" },
            ].map((benefit) => (
              <div key={benefit.title} className="text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-600">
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
            <h2 className="mb-8 text-3xl font-bold">Complete Roofing Solutions</h2>
            <div className="prose prose-lg max-w-none text-zinc-600">
              <p>
                Your roof is one of your home&apos;s most critical components. It protects your family, your belongings, and your investment from the elements. Whether you&apos;re dealing with a minor leak or need a complete roof replacement, working with qualified professionals ensures the job is done right.
              </p>

              <h3 className="text-2xl font-bold text-zinc-900">Our Roofing Services</h3>
              
              <h4 className="text-xl font-bold text-zinc-900">Roof Replacement</h4>
              <p>
                When repairs are no longer cost-effective, a new roof provides peace of mind and can significantly improve your home&apos;s energy efficiency, curb appeal, and value. Our network includes specialists in all major roofing materials.
              </p>
              <ul>
                <li>Asphalt shingle roofing</li>
                <li>Metal roofing systems</li>
                <li>Clay and concrete tile</li>
                <li>Slate roofing</li>
                <li>Flat/low-slope roofing</li>
              </ul>

              <h4 className="text-xl font-bold text-zinc-900">Roof Repairs</h4>
              <p>
                Prompt repairs can prevent small issues from becoming major problems. Our contractors handle all types of roof repairs:
              </p>
              <ul>
                <li>Leak detection and repair</li>
                <li>Shingle replacement</li>
                <li>Flashing repair</li>
                <li>Gutter repair and installation</li>
                <li>Ventilation improvements</li>
              </ul>

              <h4 className="text-xl font-bold text-zinc-900">Storm Damage Repair</h4>
              <p>
                After a storm, quick action is essential to prevent further damage. Our network includes contractors experienced in storm damage assessment, emergency tarping, insurance claim assistance, and full restoration.
              </p>

              <h4 className="text-xl font-bold text-zinc-900">Roof Inspections</h4>
              <p>
                Regular inspections can catch problems early and extend your roof&apos;s life. Professional inspections are also important before buying a home or after major weather events.
              </p>

              <h3 className="text-2xl font-bold text-zinc-900">Roofing Materials Comparison</h3>
              <div className="not-prose my-8 grid gap-4 md:grid-cols-2">
                {[
                  { title: "Asphalt Shingles", life: "20-30 years", cost: "$", desc: "Most popular choice, affordable, wide variety of styles" },
                  { title: "Metal Roofing", life: "40-70 years", cost: "$$", desc: "Durable, energy efficient, low maintenance" },
                  { title: "Clay/Concrete Tile", life: "50+ years", cost: "$$$", desc: "Extremely durable, distinctive appearance" },
                  { title: "Slate", life: "75-100+ years", cost: "$$$$", desc: "Premium option, exceptional longevity" },
                ].map((material) => (
                  <div key={material.title} className="rounded-xl border bg-white p-6 shadow-sm">
                    <h4 className="mb-2 font-bold text-zinc-900">{material.title}</h4>
                    <div className="mb-2 flex items-center gap-4 text-sm">
                      <span className="text-zinc-500">Lifespan: {material.life}</span>
                      <span className="font-bold text-primary">{material.cost}</span>
                    </div>
                    <p className="text-sm text-zinc-600">{material.desc}</p>
                  </div>
                ))}
              </div>

              <h3 className="text-2xl font-bold text-zinc-900">Choosing a Roofing Contractor</h3>
              <p>
                Selecting the right roofing contractor is crucial. Look for:
              </p>
              <ul>
                <li>Proper licensing and insurance</li>
                <li>Local reputation and references</li>
                <li>Written estimates and contracts</li>
                <li>Manufacturer certifications</li>
                <li>Workmanship warranties</li>
                <li>Clear communication and professionalism</li>
              </ul>

              <h3 className="text-2xl font-bold text-zinc-900">Warning Signs Your Roof Needs Attention</h3>
              <ul>
                <li>Missing, cracked, or curling shingles</li>
                <li>Granules in gutters</li>
                <li>Water stains on ceilings or walls</li>
                <li>Daylight visible through roof boards</li>
                <li>Sagging roof deck</li>
                <li>Higher energy bills</li>
                <li>Moss or algae growth</li>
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
          <div className="mx-auto max-w-4xl rounded-3xl bg-gradient-to-br from-primary to-blue-700 p-12 text-center text-white shadow-2xl md:p-16">
            <Home className="mx-auto mb-6 h-16 w-16" />
            <h2 className="mb-6 text-3xl font-bold md:text-4xl">Protect Your Home with a Quality Roof</h2>
            <p className="mx-auto mb-8 max-w-2xl text-lg opacity-90">
              Get free quotes from licensed, insured roofing contractors in your area. Compare options and find the best fit for your home and budget.
            </p>
            <Button variant="secondary" size="lg" className="h-14 px-10 text-lg" asChild>
              <Link href="/#get-started">Get Free Roofing Quotes</Link>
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
