import Link from "next/link";
import { Sun, Home, Layers, Wind, ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const homeServices = [
  {
    title: "Solar Installation",
    description: "Connect with certified solar installers and save up to 70% on your monthly energy bills.",
    href: "/services/home-services/solar",
    icon: Sun,
  },
  {
    title: "Roofing Services",
    description: "Get free quotes for roof repairs, inspections, or full replacements from local pros.",
    href: "/services/home-services/roofing",
    icon: Layers,
  },
  {
    title: "Home Warranty",
    description: "Protect your home's systems and appliances from unexpected repair costs.",
    href: "/services/home-services/warranty",
    icon: Home,
  },
  {
    title: "Window Replacement",
    description: "Upgrade your home's energy efficiency with high-quality, modern window solutions.",
    href: "/services/home-services/windows",
    icon: Wind,
  },
];

export default function HomeServicesHub() {
  return (
    <div className="flex flex-col">
      <section className="bg-zinc-50 py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold md:text-6xl">Home Improvement Solutions</h1>
            <p className="mt-6 text-xl text-zinc-600">
              Upgrade your home and increase your property value. We connect you with top-rated local professionals for your next project.
            </p>
            <div className="mt-10">
              <Button size="lg" className="h-16 px-12 text-lg" asChild>
                <Link href="/#get-started">Get Free Local Quotes</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {homeServices.map((service) => (
              <div key={service.title} className="group rounded-2xl border p-8 transition-all hover:border-primary">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-3 text-2xl font-bold">{service.title}</h3>
                <p className="mb-6 text-zinc-500">{service.description}</p>
                <Link href={service.href} className="flex items-center gap-2 font-bold text-primary">
                  Find Local Pros <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t bg-white py-24">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h2 className="mb-12 text-3xl font-bold">Why Use Wellness Blueprint for Your Home?</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="space-y-4">
              <div className="flex justify-center">
                <ShieldCheck className="h-12 w-12 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Verified Contractors</h3>
              <p className="text-sm text-zinc-600">We only work with pre-screened professionals who meet our high standards for quality and service.</p>
            </div>
            <div className="space-y-4">
              <div className="flex justify-center">
                <CheckCircle2 className="h-12 w-12 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Multiple Quotes</h3>
              <p className="text-sm text-zinc-600">Compare quotes from different providers to ensure you're getting the best value for your investment.</p>
            </div>
            <div className="space-y-4">
              <div className="flex justify-center">
                <Sun className="h-12 w-12 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Local Expertise</h3>
              <p className="text-sm text-zinc-600">Get matched with professionals who understand the specific needs and regulations of your area.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-zinc-900 py-20 text-white">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl font-bold">Ready to Upgrade Your Home?</h2>
          <p className="mt-4 opacity-90">Join thousands of homeowners who have saved time and money with Wellness Blueprint.</p>
          <Button variant="secondary" size="lg" className="mt-8 h-16 px-12 text-lg" asChild>
            <Link href="/#get-started">Get Started Now</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
