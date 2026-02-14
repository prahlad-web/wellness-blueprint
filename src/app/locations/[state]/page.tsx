import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, CheckCircle2, ArrowRight, ShieldCheck, Building2, Star, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  states,
  services,
  getStateBySlug,
  getAllStateParams,
  generateLocalContent,
} from "@/lib/location-data";

interface PageProps {
  params: Promise<{ state: string }>;
}

export async function generateStaticParams() {
  return getAllStateParams();
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { state: stateSlug } = await params;
  const state = getStateBySlug(stateSlug);

  if (!state) {
    return { title: "Location Not Found" };
  }

  return {
    title: `Debt Relief & Home Services in ${state.name} | Wellness Blueprint`,
    description: `Find trusted debt relief, solar installation, roofing, and home services in ${state.name}. Get free quotes from verified local professionals. No obligation.`,
    openGraph: {
      title: `Debt Relief & Home Services in ${state.name}`,
      description: `Connect with verified professionals in ${state.name} for debt consolidation, solar, roofing, and more.`,
    },
  };
}

function FAQSchema({ state }: { state: { name: string } }) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `What debt relief services are available in ${state.name}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `${state.name} residents have access to various debt relief options including debt consolidation, credit card debt relief, and debt settlement programs. Our network connects you with verified professionals who understand ${state.name}-specific consumer protection laws.`,
        },
      },
      {
        "@type": "Question",
        name: `How do I find reputable home service contractors in ${state.name}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Wellness Blueprint connects ${state.name} homeowners with pre-vetted, licensed contractors for solar installation, roofing, HVAC, and plumbing services. All our partners are background-checked and meet strict quality standards.`,
        },
      },
      {
        "@type": "Question",
        name: `Are the quotes really free?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Yes, all quotes through Wellness Blueprint are 100% free with no obligation. Simply fill out our form and receive competitive quotes from verified ${state.name} professionals.`,
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
    />
  );
}

function LocalBusinessSchema({ state }: { state: { name: string; abbr: string } }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `Wellness Blueprint - ${state.name}`,
    description: `Debt relief and home services in ${state.name}. Connecting residents with verified local professionals.`,
    areaServed: {
      "@type": "State",
      name: state.name,
      addressCountry: "US",
    },
    serviceArea: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        addressCountry: "US",
        addressRegion: state.abbr,
      },
    },
    priceRange: "Free quotes",
    url: `https://wellnessblueprint.com/locations/${state.name.toLowerCase().replace(/\s+/g, "-")}`,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default async function StatePage({ params }: PageProps) {
  const { state: stateSlug } = await params;
  const state = getStateBySlug(stateSlug);

  if (!state) {
    notFound();
  }

  const debtServices = services.filter((s) => s.category === "debt");
  const homeServices = services.filter((s) => s.category === "home");

  return (
    <>
      <FAQSchema state={state} />
      <LocalBusinessSchema state={state} />

      <div className="flex flex-col">
        <section className="relative overflow-hidden py-20 lg:py-28">
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-50/50 via-white to-amber-50/30" />
          <div className="absolute -top-40 -right-40 -z-10 h-[500px] w-[500px] rounded-full bg-primary/5 blur-3xl" />

          <div className="container mx-auto px-4 md:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div className="space-y-6">
                <div className="flex items-center gap-2 font-bold text-primary">
                  <MapPin className="h-5 w-5" />
                  Serving {state.name}
                </div>
                <h1 className="text-4xl font-bold leading-tight md:text-6xl">
                  Debt Relief & Home Services in{" "}
                  <span className="bg-gradient-to-r from-primary to-blue-700 bg-clip-text text-transparent">
                    {state.name}
                  </span>
                </h1>
                <p className="text-xl leading-relaxed text-zinc-600">
                  Connect with verified {state.name} professionals for debt consolidation, 
                  solar installation, roofing, and more. Get free, no-obligation quotes today.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button size="lg" className="h-14 px-10 text-lg shadow-lg shadow-primary/20" asChild>
                    <Link href="/#get-started">Get Free {state.abbr} Quotes</Link>
                  </Button>
                  <Button size="lg" variant="outline" className="h-14 px-10 text-lg" asChild>
                    <Link href="#services">View Services</Link>
                  </Button>
                </div>
                <div className="flex flex-wrap gap-6 pt-4">
                  {["Free Quotes", "Verified Pros", "No Obligation"].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm font-medium text-zinc-600">
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border bg-white p-8 shadow-xl shadow-zinc-200/50">
                <h2 className="mb-6 text-2xl font-bold text-zinc-900">
                  Cities We Serve in {state.name}
                </h2>
                <div className="grid grid-cols-2 gap-3">
                  {state.cities.map((city) => (
                    <Link
                      key={city.slug}
                      href={`/locations/${state.slug}/${city.slug}`}
                      className="group flex items-center gap-2 rounded-xl bg-zinc-50 p-3 transition-all hover:bg-primary/10 hover:shadow-md"
                    >
                      <MapPin className="h-4 w-4 text-zinc-400 group-hover:text-primary" />
                      <span className="font-medium text-zinc-700 group-hover:text-primary">
                        {city.name}
                      </span>
                    </Link>
                  ))}
                </div>
                <p className="mt-6 text-center text-sm text-zinc-500">
                  Don&apos;t see your city?{" "}
                  <Link href="/#get-started" className="font-medium text-primary hover:underline">
                    We still serve your area
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="py-20 bg-zinc-50">
          <div className="container mx-auto px-4 md:px-8">
            <div className="mb-16 text-center">
              <span className="mb-4 inline-block text-sm font-bold uppercase tracking-widest text-primary">
                Our Services
              </span>
              <h2 className="text-3xl font-bold md:text-5xl">
                Services Available in {state.name}
              </h2>
            </div>

            <div className="mb-16">
              <h3 className="mb-8 flex items-center gap-3 text-2xl font-bold">
                <ShieldCheck className="h-7 w-7 text-primary" />
                Debt Relief Services
              </h3>
              <div className="grid gap-6 md:grid-cols-3">
                {debtServices.map((service) => {
                  const content = generateLocalContent(service, state);
                  return (
                    <Link
                      key={service.slug}
                      href={`/locations/${state.slug}?service=${service.slug}`}
                      className="group rounded-2xl border bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                    >
                      <h4 className="mb-3 text-xl font-bold text-zinc-900 group-hover:text-primary">
                        {service.name}
                      </h4>
                      <p className="mb-4 text-sm text-zinc-500">{service.description}</p>
                      <ul className="mb-4 space-y-2">
                        {service.benefits.slice(0, 3).map((benefit) => (
                          <li key={benefit} className="flex items-center gap-2 text-sm text-zinc-600">
                            <CheckCircle2 className="h-4 w-4 text-green-500" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                      <div className="flex items-center gap-2 text-sm font-bold text-primary">
                        Get {state.abbr} Quotes <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="mb-8 flex items-center gap-3 text-2xl font-bold">
                <Building2 className="h-7 w-7 text-primary" />
                Home Services
              </h3>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {homeServices.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/locations/${state.slug}?service=${service.slug}`}
                    className="group rounded-2xl border bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                  >
                    <h4 className="mb-2 text-lg font-bold text-zinc-900 group-hover:text-primary">
                      {service.shortName}
                    </h4>
                    <p className="mb-4 text-sm text-zinc-500 line-clamp-2">{service.description}</p>
                    <div className="flex items-center gap-2 text-sm font-bold text-primary">
                      Free Quotes <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4 md:px-8">
            <div className="mx-auto max-w-4xl">
              <h2 className="mb-8 text-3xl font-bold text-center">
                Why Choose Wellness Blueprint in {state.name}?
              </h2>
              <div className="grid gap-8 md:grid-cols-3">
                {[
                  {
                    icon: ShieldCheck,
                    title: "Verified Professionals",
                    desc: `All ${state.name} partners are pre-vetted, licensed, and background-checked.`,
                  },
                  {
                    icon: Star,
                    title: "Local Expertise",
                    desc: `Professionals who understand ${state.name} regulations and local market conditions.`,
                  },
                  {
                    icon: Phone,
                    title: "Fast Response",
                    desc: "Get matched with local pros quickly and receive quotes within 24 hours.",
                  },
                ].map((item) => (
                  <div key={item.title} className="rounded-2xl border bg-white p-6 text-center shadow-sm">
                    <item.icon className="mx-auto mb-4 h-10 w-10 text-primary" />
                    <h3 className="mb-2 font-bold text-zinc-900">{item.title}</h3>
                    <p className="text-sm text-zinc-500">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-zinc-50">
          <div className="container mx-auto px-4 md:px-8">
            <h2 className="mb-12 text-center text-3xl font-bold">
              Frequently Asked Questions
            </h2>
            <div className="mx-auto max-w-3xl space-y-6">
              {[
                {
                  q: `What debt relief services are available in ${state.name}?`,
                  a: `${state.name} residents have access to various debt relief options including debt consolidation, credit card debt relief, and debt settlement programs. Our network connects you with verified professionals who understand ${state.name}-specific consumer protection laws.`,
                },
                {
                  q: `How do I find reputable home service contractors in ${state.name}?`,
                  a: `Wellness Blueprint connects ${state.name} homeowners with pre-vetted, licensed contractors for solar installation, roofing, HVAC, and plumbing services. All our partners are background-checked and meet strict quality standards.`,
                },
                {
                  q: "Are the quotes really free?",
                  a: `Yes, all quotes through Wellness Blueprint are 100% free with no obligation. Simply fill out our form and receive competitive quotes from verified ${state.name} professionals.`,
                },
              ].map((faq) => (
                <div key={faq.q} className="rounded-2xl border bg-white p-6 shadow-sm">
                  <h3 className="mb-3 font-bold text-zinc-900">{faq.q}</h3>
                  <p className="text-zinc-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4 md:px-8">
            <h2 className="mb-8 text-center text-2xl font-bold">
              Explore {state.name} Cities
            </h2>
            <div className="flex flex-wrap justify-center gap-3">
              {state.cities.map((city) => (
                <Link
                  key={city.slug}
                  href={`/locations/${state.slug}/${city.slug}`}
                  className="rounded-full border bg-white px-4 py-2 text-sm font-medium text-zinc-600 transition-all hover:border-primary hover:bg-primary/5 hover:text-primary"
                >
                  {city.name}, {state.abbr}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-gradient-to-br from-primary via-primary to-blue-800 py-20 text-white">
          <div className="container mx-auto px-4 md:px-8 text-center">
            <h2 className="mb-6 text-3xl font-bold md:text-5xl">
              Ready to Get Started in {state.name}?
            </h2>
            <p className="mx-auto mb-10 max-w-2xl text-xl opacity-90">
              Join thousands of {state.name} residents who have found relief and savings 
              through Wellness Blueprint.
            </p>
            <Button variant="secondary" size="lg" className="h-16 px-12 text-lg shadow-xl" asChild>
              <Link href="/#get-started">Get Your Free {state.abbr} Quote</Link>
            </Button>
            <p className="mt-6 text-sm opacity-70">No obligation. 100% free. Secure & confidential.</p>
          </div>
        </section>
      </div>
    </>
  );
}
