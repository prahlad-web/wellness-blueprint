import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, CheckCircle2, ArrowRight, ShieldCheck, Building2, Star, Phone, Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  services,
  getStateBySlug,
  getCityBySlug,
  getAllCityParams,
  generateLocalContent,
  type Service,
} from "@/lib/location-data";

interface PageProps {
  params: Promise<{ state: string; city: string }>;
}

export async function generateStaticParams() {
  return getAllCityParams();
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { state: stateSlug, city: citySlug } = await params;
  const state = getStateBySlug(stateSlug);
  const city = state ? getCityBySlug(stateSlug, citySlug) : undefined;

  if (!state || !city) {
    return { title: "Location Not Found" };
  }

  const location = `${city.name}, ${state.abbr}`;

  return {
    title: `Debt Relief & Home Services in ${location} | Wellness Blueprint`,
    description: `Find trusted debt relief, solar installation, roofing, and home services in ${location}. Get free quotes from verified local professionals. Fast response, no obligation.`,
    openGraph: {
      title: `Debt Relief & Home Services in ${location}`,
      description: `Connect with verified professionals in ${location} for debt consolidation, solar, roofing, HVAC, and more.`,
    },
  };
}

function FAQSchema({ city, state }: { city: { name: string }; state: { name: string; abbr: string } }) {
  const location = `${city.name}, ${state.abbr}`;
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: services.map((service) => ({
      "@type": "Question",
      name: `Where can I find ${service.name.toLowerCase()} services in ${location}?`,
      acceptedAnswer: {
        "@type": "Answer",
        text: `Wellness Blueprint connects ${city.name} residents with verified ${service.name.toLowerCase()} professionals. Get free, no-obligation quotes from licensed local experts who understand ${state.name} regulations and can provide personalized solutions.`,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
    />
  );
}

function LocalBusinessSchema({ city, state }: { city: { name: string }; state: { name: string; abbr: string } }) {
  const location = `${city.name}, ${state.abbr}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `Wellness Blueprint - ${location}`,
    description: `Debt relief and home services in ${location}. Connecting residents with verified local professionals for debt consolidation, solar, roofing, HVAC, and plumbing.`,
    address: {
      "@type": "PostalAddress",
      addressLocality: city.name,
      addressRegion: state.abbr,
      addressCountry: "US",
    },
    areaServed: {
      "@type": "City",
      name: city.name,
      containedInPlace: {
        "@type": "State",
        name: state.name,
      },
    },
    priceRange: "Free quotes",
    url: `https://wellnessblueprint.com/locations/${state.name.toLowerCase().replace(/\s+/g, "-")}/${city.name.toLowerCase().replace(/\s+/g, "-")}`,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

function ServiceCard({ service, city, state }: { service: Service; city: { name: string }; state: { name: string; abbr: string } }) {
  const content = generateLocalContent(service, state, city);
  
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm transition-all hover:shadow-lg">
      <h3 className="mb-3 text-xl font-bold text-zinc-900">{content.title}</h3>
      <p className="mb-4 text-sm text-zinc-500">{service.description}</p>
      
      <div className="mb-6">
        <h4 className="mb-3 font-semibold text-zinc-800">Benefits:</h4>
        <ul className="space-y-2">
          {service.benefits.map((benefit) => (
            <li key={benefit} className="flex items-start gap-2 text-sm text-zinc-600">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
              {benefit}
            </li>
          ))}
        </ul>
      </div>

      <div className="mb-6">
        <h4 className="mb-3 font-semibold text-zinc-800">Our Process:</h4>
        <div className="space-y-3">
          {service.process.map((step, idx) => (
            <div key={step.title} className="flex gap-3">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                {idx + 1}
              </div>
              <div>
                <div className="font-medium text-zinc-800">{step.title}</div>
                <div className="text-sm text-zinc-500">{step.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Button className="w-full" asChild>
        <Link href="/#get-started">
          Get Free {city.name} Quote <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </Button>
    </div>
  );
}

export default async function CityPage({ params }: PageProps) {
  const { state: stateSlug, city: citySlug } = await params;
  const state = getStateBySlug(stateSlug);
  const city = state ? getCityBySlug(stateSlug, citySlug) : undefined;

  if (!state || !city) {
    notFound();
  }

  const location = `${city.name}, ${state.abbr}`;
  const debtServices = services.filter((s) => s.category === "debt");
  const homeServices = services.filter((s) => s.category === "home");

  return (
    <>
      <FAQSchema city={city} state={state} />
      <LocalBusinessSchema city={city} state={state} />

      <div className="flex flex-col">
        <section className="relative overflow-hidden py-20 lg:py-28">
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-50/50 via-white to-amber-50/30" />
          <div className="absolute -top-40 -right-40 -z-10 h-[500px] w-[500px] rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 -z-10 h-[400px] w-[400px] rounded-full bg-accent/10 blur-3xl" />

          <div className="container mx-auto px-4 md:px-8">
            <div className="mx-auto max-w-4xl text-center">
              <nav className="mb-6 flex items-center justify-center gap-2 text-sm text-zinc-500">
                <Link href="/locations" className="hover:text-primary">Locations</Link>
                <span>/</span>
                <Link href={`/locations/${state.slug}`} className="hover:text-primary">{state.name}</Link>
                <span>/</span>
                <span className="text-zinc-900">{city.name}</span>
              </nav>

              <div className="mb-6 flex items-center justify-center gap-2 font-bold text-primary">
                <MapPin className="h-5 w-5" />
                Serving {location}
              </div>

              <h1 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">
                Debt Relief & Home Services in{" "}
                <span className="bg-gradient-to-r from-primary to-blue-700 bg-clip-text text-transparent">
                  {location}
                </span>
              </h1>

              <p className="mb-8 text-xl leading-relaxed text-zinc-600">
                Connect with verified {city.name} professionals for debt consolidation, 
                solar installation, roofing, HVAC, plumbing, and more. Get free, no-obligation quotes from local experts today.
              </p>

              <div className="mb-8 flex flex-wrap justify-center gap-4">
                <Button size="lg" className="h-14 px-10 text-lg shadow-lg shadow-primary/20" asChild>
                  <Link href="/#get-started">Get Free {city.name} Quotes</Link>
                </Button>
                <Button size="lg" variant="outline" className="h-14 px-10 text-lg" asChild>
                  <Link href="#services">View All Services</Link>
                </Button>
              </div>

              <div className="flex flex-wrap justify-center gap-8">
                {[
                  { icon: CheckCircle2, label: "Free Quotes" },
                  { icon: ShieldCheck, label: "Verified Pros" },
                  { icon: Clock, label: "Fast Response" },
                  { icon: Users, label: "Local Experts" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2 text-sm font-medium text-zinc-600">
                    <item.icon className="h-4 w-4 text-green-500" />
                    {item.label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white border-y">
          <div className="container mx-auto px-4 md:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="mb-6 text-2xl font-bold">
                Why {city.name} Residents Choose Wellness Blueprint
              </h2>
              <p className="text-lg text-zinc-600">
                We connect {city.name} homeowners and individuals with pre-vetted, licensed 
                professionals who understand local {state.name} regulations. Whether you&apos;re 
                looking to consolidate debt or improve your home, our network delivers competitive 
                quotes with zero obligation.
              </p>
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
                Services in {location}
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-zinc-600">
                Choose from our comprehensive range of debt relief and home improvement services, 
                all available through verified {city.name} professionals.
              </p>
            </div>

            <div className="mb-20">
              <h3 className="mb-8 flex items-center justify-center gap-3 text-2xl font-bold">
                <ShieldCheck className="h-7 w-7 text-primary" />
                Debt Relief Services in {city.name}
              </h3>
              <div className="grid gap-8 lg:grid-cols-3">
                {debtServices.map((service) => (
                  <ServiceCard key={service.slug} service={service} city={city} state={state} />
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-8 flex items-center justify-center gap-3 text-2xl font-bold">
                <Building2 className="h-7 w-7 text-primary" />
                Home Services in {city.name}
              </h3>
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                {homeServices.map((service) => (
                  <ServiceCard key={service.slug} service={service} city={city} state={state} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4 md:px-8">
            <h2 className="mb-12 text-center text-3xl font-bold">
              Frequently Asked Questions About Services in {location}
            </h2>
            <div className="mx-auto max-w-3xl space-y-6">
              {services.slice(0, 4).map((service) => (
                <div key={service.slug} className="rounded-2xl border bg-white p-6 shadow-sm">
                  <h3 className="mb-3 font-bold text-zinc-900">
                    Where can I find {service.name.toLowerCase()} services in {location}?
                  </h3>
                  <p className="text-zinc-600">
                    Wellness Blueprint connects {city.name} residents with verified {service.name.toLowerCase()} professionals. 
                    Get free, no-obligation quotes from licensed local experts who understand {state.name} regulations 
                    and can provide personalized solutions for your specific needs.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-zinc-50">
          <div className="container mx-auto px-4 md:px-8">
            <div className="mb-8 text-center">
              <h2 className="text-2xl font-bold">More {state.name} Locations</h2>
              <p className="mt-2 text-zinc-500">Explore other cities we serve in {state.name}</p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {state.cities
                .filter((c) => c.slug !== city.slug)
                .map((c) => (
                  <Link
                    key={c.slug}
                    href={`/locations/${state.slug}/${c.slug}`}
                    className="rounded-full border bg-white px-4 py-2 text-sm font-medium text-zinc-600 transition-all hover:border-primary hover:bg-primary/5 hover:text-primary"
                  >
                    {c.name}, {state.abbr}
                  </Link>
                ))}
            </div>
            <div className="mt-8 text-center">
              <Link 
                href={`/locations/${state.slug}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
              >
                View all {state.name} services <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-gradient-to-br from-primary via-primary to-blue-800 py-20 text-white">
          <div className="container mx-auto px-4 md:px-8 text-center">
            <h2 className="mb-6 text-3xl font-bold md:text-5xl">
              Ready to Get Started in {city.name}?
            </h2>
            <p className="mx-auto mb-10 max-w-2xl text-xl opacity-90">
              Join thousands of {location} residents who have found relief and savings 
              through Wellness Blueprint.
            </p>
            <Button variant="secondary" size="lg" className="h-16 px-12 text-lg shadow-xl" asChild>
              <Link href="/#get-started">Get Your Free {city.name} Quote</Link>
            </Button>
            <p className="mt-6 text-sm opacity-70">No obligation. 100% free. Secure & confidential.</p>
          </div>
        </section>
      </div>
    </>
  );
}
