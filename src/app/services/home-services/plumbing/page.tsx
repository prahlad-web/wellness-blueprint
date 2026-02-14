import Link from "next/link";
import { Wrench, CheckCircle2, Phone, Clock, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PlumbingServicesPage() {
  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-50 via-white to-cyan-50/30" />
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-4 inline-block text-sm font-bold uppercase tracking-widest text-primary">Home Services</span>
            <h1 className="text-4xl font-bold md:text-6xl">Professional Plumbing Services</h1>
            <p className="mt-6 text-xl text-zinc-600">
              Connect with licensed, insured plumbers in your area for repairs, installations, and emergency services. Get free quotes from trusted local professionals.
            </p>
            <div className="mt-10">
              <Button size="lg" className="h-16 px-12 text-lg shadow-lg shadow-primary/20" asChild>
                <Link href="/#get-started">Get Free Plumbing Quotes</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold">Plumbing Services We Cover</h2>
            <p className="mt-4 text-zinc-600">From minor repairs to major installations, find the right plumber for your needs.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Leak Repair", desc: "Fix dripping faucets, pipe leaks, and water damage prevention." },
              { title: "Drain Cleaning", desc: "Clear clogged drains, sewer lines, and prevent backups." },
              { title: "Water Heater", desc: "Installation, repair, and maintenance of water heaters." },
              { title: "Pipe Repair", desc: "Fix burst pipes, repiping, and pipe replacement services." },
              { title: "Toilet Repair", desc: "Fix running toilets, clogs, and complete replacements." },
              { title: "Emergency Service", desc: "24/7 emergency plumbing for urgent situations." },
            ].map((service) => (
              <div key={service.title} className="rounded-2xl border bg-white p-8 shadow-sm transition-all hover:shadow-lg">
                <Wrench className="mb-4 h-8 w-8 text-primary" />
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
            <h2 className="mb-12 text-center text-3xl font-bold">Why Choose Our Plumbing Network?</h2>
            <div className="grid gap-8 md:grid-cols-3">
              {[
                { icon: ShieldCheck, title: "Licensed & Insured", desc: "All plumbers in our network are properly licensed and carry liability insurance." },
                { icon: Clock, title: "Fast Response", desc: "Get quotes quickly and schedule service at your convenience." },
                { icon: Phone, title: "Free Estimates", desc: "No-obligation quotes from multiple local professionals." },
              ].map((item) => (
                <div key={item.title} className="text-center">
                  <item.icon className="mx-auto mb-4 h-12 w-12 text-primary" />
                  <h3 className="mb-2 text-lg font-bold">{item.title}</h3>
                  <p className="text-sm text-zinc-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-primary py-20 text-white">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl font-bold">Need a Plumber?</h2>
          <p className="mx-auto mt-4 max-w-2xl opacity-90">
            Get connected with top-rated plumbers in your area. Free quotes, no obligation.
          </p>
          <Button variant="secondary" size="lg" className="mt-8 h-16 px-12 text-lg" asChild>
            <Link href="/#get-started">Get Free Quotes</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
