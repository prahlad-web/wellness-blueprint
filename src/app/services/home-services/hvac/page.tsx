import Link from "next/link";
import { ThermometerSun, CheckCircle2, Snowflake, Flame, Wind } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HVACServicesPage() {
  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-50 via-white to-violet-50/30" />
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-4 inline-block text-sm font-bold uppercase tracking-widest text-primary">Home Services</span>
            <h1 className="text-4xl font-bold md:text-6xl">HVAC Services</h1>
            <p className="mt-6 text-xl text-zinc-600">
              Keep your home comfortable year-round with professional heating, ventilation, and air conditioning services from trusted local contractors.
            </p>
            <div className="mt-10">
              <Button size="lg" className="h-16 px-12 text-lg shadow-lg shadow-primary/20" asChild>
                <Link href="/#get-started">Get Free HVAC Quotes</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold">Complete HVAC Solutions</h2>
            <p className="mt-4 text-zinc-600">From installation to maintenance, we connect you with certified HVAC professionals.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Snowflake, title: "AC Services", desc: "Installation, repair, and maintenance for central air and ductless systems." },
              { icon: Flame, title: "Heating", desc: "Furnace repair, heat pump installation, and boiler services." },
              { icon: Wind, title: "Ventilation", desc: "Duct cleaning, air quality improvement, and ventilation systems." },
              { icon: ThermometerSun, title: "Maintenance", desc: "Seasonal tune-ups and preventive maintenance plans." },
            ].map((service) => (
              <div key={service.title} className="rounded-2xl border bg-white p-8 shadow-sm transition-all hover:shadow-lg">
                <service.icon className="mb-4 h-10 w-10 text-primary" />
                <h3 className="mb-2 text-xl font-bold">{service.title}</h3>
                <p className="text-sm text-zinc-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-zinc-50 py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-3xl font-bold">Why Regular HVAC Maintenance Matters</h2>
            <ul className="space-y-4">
              {[
                "Extend the lifespan of your heating and cooling equipment",
                "Improve energy efficiency and lower utility bills",
                "Maintain better indoor air quality for your family",
                "Prevent costly emergency repairs with regular check-ups",
                "Ensure consistent comfort throughout the year"
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-green-600" />
                  <span className="text-zinc-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-zinc-900 py-20 text-white">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl font-bold">Ready for Reliable HVAC Service?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-zinc-400">
            Connect with licensed HVAC contractors in your area for free, no-obligation quotes.
          </p>
          <Button variant="secondary" size="lg" className="mt-8 h-16 px-12 text-lg" asChild>
            <Link href="/#get-started">Get Free Quotes</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
