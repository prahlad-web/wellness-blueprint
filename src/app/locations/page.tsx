import { Metadata } from "next";
import Link from "next/link";
import { MapPin, ArrowRight, ShieldCheck, Building2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { states, services } from "@/lib/location-data";

export const metadata: Metadata = {
  title: "Service Locations | Debt Relief & Home Services Nationwide | Wellness Blueprint",
  description: "Find debt relief, solar installation, roofing, and home services in your area. We serve all 50 states with verified local professionals. Get free quotes today.",
  openGraph: {
    title: "Service Locations | Wellness Blueprint",
    description: "Connect with verified professionals in your area for debt relief and home services.",
  },
};

export default function LocationsPage() {
  const debtServices = services.filter((s) => s.category === "debt");
  const homeServices = services.filter((s) => s.category === "home");

  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden py-20 lg:py-28">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-50/50 via-white to-amber-50/30" />
        <div className="absolute -top-40 -right-40 -z-10 h-[500px] w-[500px] rounded-full bg-primary/5 blur-3xl" />

        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 flex items-center justify-center gap-2 font-bold text-primary">
              <MapPin className="h-5 w-5" />
              Nationwide Coverage
            </div>
            <h1 className="mb-6 text-4xl font-bold md:text-6xl">
              Find Services in{" "}
              <span className="bg-gradient-to-r from-primary to-blue-700 bg-clip-text text-transparent">
                Your Area
              </span>
            </h1>
            <p className="mb-8 text-xl text-zinc-600">
              Wellness Blueprint connects you with verified professionals across the United States. 
              Select your state below to explore local debt relief and home services.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              {["Free Quotes", "Verified Professionals", "No Obligation"].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm font-medium text-zinc-600">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-zinc-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mb-12 text-center">
            <span className="mb-4 inline-block text-sm font-bold uppercase tracking-widest text-primary">
              Select Your State
            </span>
            <h2 className="text-3xl font-bold md:text-4xl">States We Serve</h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {states.map((state) => (
              <Link
                key={state.slug}
                href={`/locations/${state.slug}`}
                className="group flex items-center justify-between rounded-xl border bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-primary" />
                  <div>
                    <span className="font-medium text-zinc-900">{state.name}</span>
                    <span className="ml-2 text-xs text-zinc-400">({state.abbr})</span>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-zinc-300 transition-transform group-hover:translate-x-1 group-hover:text-primary" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mb-16 text-center">
            <span className="mb-4 inline-block text-sm font-bold uppercase tracking-widest text-primary">
              Our Services
            </span>
            <h2 className="text-3xl font-bold md:text-4xl">Services Available Nationwide</h2>
          </div>

          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h3 className="mb-6 flex items-center gap-3 text-xl font-bold">
                <ShieldCheck className="h-6 w-6 text-primary" />
                Debt Relief Services
              </h3>
              <div className="space-y-4">
                {debtServices.map((service) => (
                  <div key={service.slug} className="rounded-xl border bg-white p-5 shadow-sm">
                    <h4 className="mb-2 font-bold text-zinc-900">{service.name}</h4>
                    <p className="text-sm text-zinc-500">{service.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-6 flex items-center gap-3 text-xl font-bold">
                <Building2 className="h-6 w-6 text-primary" />
                Home Services
              </h3>
              <div className="space-y-4">
                {homeServices.map((service) => (
                  <div key={service.slug} className="rounded-xl border bg-white p-5 shadow-sm">
                    <h4 className="mb-2 font-bold text-zinc-900">{service.name}</h4>
                    <p className="text-sm text-zinc-500">{service.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-zinc-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-2xl font-bold">Popular Locations</h2>
            <p className="mt-2 text-zinc-500">Explore some of our most requested service areas</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { state: states.find((s) => s.slug === "california")!, cities: ["Los Angeles", "San Diego", "San Francisco"] },
              { state: states.find((s) => s.slug === "texas")!, cities: ["Houston", "Dallas", "Austin"] },
              { state: states.find((s) => s.slug === "florida")!, cities: ["Miami", "Orlando", "Tampa"] },
              { state: states.find((s) => s.slug === "new-york")!, cities: ["New York City", "Buffalo", "Albany"] },
            ].map(({ state, cities }) => (
              <div key={state.slug} className="rounded-2xl border bg-white p-6 shadow-sm">
                <Link href={`/locations/${state.slug}`} className="mb-4 block text-lg font-bold text-zinc-900 hover:text-primary">
                  {state.name}
                </Link>
                <ul className="space-y-2">
                  {cities.map((city) => {
                    const cityData = state.cities.find((c) => c.name === city);
                    return cityData ? (
                      <li key={city}>
                        <Link
                          href={`/locations/${state.slug}/${cityData.slug}`}
                          className="flex items-center gap-2 text-sm text-zinc-600 hover:text-primary"
                        >
                          <MapPin className="h-3 w-3" />
                          {city}, {state.abbr}
                        </Link>
                      </li>
                    ) : null;
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-primary via-primary to-blue-800 py-20 text-white">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h2 className="mb-6 text-3xl font-bold md:text-5xl">
            Ready to Get Started?
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-xl opacity-90">
            No matter where you are in the United States, Wellness Blueprint connects you 
            with verified professionals in your area.
          </p>
          <Button variant="secondary" size="lg" className="h-16 px-12 text-lg shadow-xl" asChild>
            <Link href="/#get-started">Get Your Free Quote</Link>
          </Button>
          <p className="mt-6 text-sm opacity-70">No obligation. 100% free. Secure & confidential.</p>
        </div>
      </section>
    </div>
  );
}
