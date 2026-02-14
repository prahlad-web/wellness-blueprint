import { Metadata } from "next";
import Link from "next/link";
import { HeartPulse, Scale, ShieldCheck, Wallet, Sparkles, User } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Health Services | Wellness Blueprint",
  description: "Explore health-focused solutions including weight management, insurance, financial planning, and lifestyle improvement.",
  openGraph: {
    title: "Health Services | Wellness Blueprint",
    description: "Compare health-related services and get matched with verified providers.",
    type: "website",
  },
};

const subServices = [
  {
    title: "Weight Loss",
    description: "Programs and coaching to help you achieve sustainable weight loss.",
    href: "/services/health/weight-loss",
    icon: Scale,
  },
  {
    title: "Weight Gain",
    description: "Personalized plans to build healthy weight and muscle.",
    href: "/services/health/weight-gain",
    icon: Scale,
  },
  {
    title: "Health Insurance",
    description: "Compare plans and find coverage that fits your budget and needs.",
    href: "/services/health/health-insurance",
    icon: HeartPulse,
  },
  {
    title: "Financial Planning",
    description: "Guidance on budgeting and planning for health-related expenses.",
    href: "/services/health/financial-planning",
    icon: Wallet,
  },
  {
    title: "Lifestyle Improvement",
    description: "Habits, routines, and coaching for a healthier daily life.",
    href: "/services/health/lifestyle-improvement",
    icon: Sparkles,
  },
  {
    title: "Self Improvement",
    description: "Personal development resources to reach your wellness goals.",
    href: "/services/health/self-improvement",
    icon: User,
  },
];

export default function HealthHub() {
  return (
    <div className="flex flex-col">
      <section className="bg-zinc-50 py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold md:text-6xl">Health Services</h1>
            <p className="mt-6 text-xl text-zinc-600">
              Discover health-focused solutions from trusted partners. Compare options and request free, no-obligation quotes.
            </p>
            <div className="mt-10">
              <Button size="lg" className="h-16 px-12 text-lg" asChild>
                <Link href="/#get-started">Start Your Free Assessment</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {subServices.map((service) => (
              <div key={service.title} className="group rounded-2xl border p-8 transition-all hover:border-primary">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-3 text-2xl font-bold">{service.title}</h3>
                <p className="text-zinc-600">{service.description}</p>
                <div className="mt-6">
                  <Button variant="outline" asChild>
                    <Link href={service.href}>Learn More</Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
