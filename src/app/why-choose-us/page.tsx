import Link from "next/link";
import { ShieldCheck, Users, Clock, Award, CheckCircle2, Building2, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Verified Professional Network",
    description: "We work with a network of pre-vetted debt relief specialists and home service contractors. Our partners undergo screening to help ensure they meet industry standards and maintain good standing.",
  },
  {
    icon: Users,
    title: "Personalized Matching",
    description: "Our system considers your specific needs, location, and situation to connect you with professionals who are best suited to help. You're not just a number—you get personalized attention.",
  },
  {
    icon: Clock,
    title: "Save Time & Effort",
    description: "Instead of researching dozens of companies and making countless phone calls, we bring the options to you. Compare multiple quotes without the legwork.",
  },
  {
    icon: Award,
    title: "No Pressure, No Obligation",
    description: "We believe in informed decisions. You'll never be pressured to choose any particular option. Review your quotes at your own pace and decide what's right for your family.",
  },
  {
    icon: Building2,
    title: "Nationwide Coverage",
    description: "Whether you're in California, Texas, Florida, New York, or anywhere in between, we have partners ready to serve you. Our network spans all 50 states.",
  },
  {
    icon: Star,
    title: "Consumer-First Approach",
    description: "Your interests come first. We provide educational resources, clear disclaimers, and transparent information so you can make confident decisions about your financial and home needs.",
  },
];

export default function WhyChooseUsPage() {
  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-50 via-white to-primary/5" />
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-4 inline-block text-sm font-bold uppercase tracking-widest text-primary">The Wellness Blueprint Difference</span>
            <h1 className="text-4xl font-bold md:text-6xl">Why Choose Us?</h1>
            <p className="mt-6 text-xl text-zinc-600">
              We&apos;re committed to helping American families make informed decisions about their financial future and home improvements. Here&apos;s what sets us apart.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {reasons.map((reason) => (
              <div key={reason.title} className="group rounded-2xl border bg-white p-8 shadow-sm transition-all hover:shadow-xl">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all group-hover:bg-primary group-hover:text-white">
                  <reason.icon className="h-7 w-7" />
                </div>
                <h3 className="mb-4 text-xl font-bold">{reason.title}</h3>
                <p className="leading-relaxed text-zinc-600">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-zinc-50 py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-center text-3xl font-bold">Our Commitment to You</h2>
            <div className="space-y-6">
              {[
                "We will never sell your information to unrelated third parties",
                "We provide clear, honest information about how our service works",
                "We include proper disclosures about debt relief and home services",
                "We connect you only with partners who serve your specific area",
                "We respect your time and your privacy throughout the process"
              ].map((commitment) => (
                <div key={commitment} className="flex items-start gap-4 rounded-xl bg-white p-6 shadow-sm">
                  <CheckCircle2 className="h-6 w-6 shrink-0 text-green-600" />
                  <span className="text-lg text-zinc-700">{commitment}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-zinc-900 py-20 text-white">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl font-bold">Experience the Difference</h2>
          <p className="mx-auto mt-4 max-w-2xl text-zinc-400">
            Join the thousands of American families who have used Wellness Blueprint to find the right solutions for their needs.
          </p>
          <Button variant="secondary" size="lg" className="mt-8 h-16 px-12 text-lg" asChild>
            <Link href="/#get-started">Get Started Today</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
