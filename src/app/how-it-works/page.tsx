import Link from "next/link";
import { Clock, CheckCircle2, MessageSquare, TrendingUp, Shield, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Tell Us About Your Needs",
    description: "Start by filling out our simple online form. You'll answer a few questions about your situation, whether you're looking for debt relief options or home improvement services. This takes less than 2 minutes.",
    details: [
      "Select your service type (Debt Relief or Home Services)",
      "Provide basic information about your specific needs",
      "Enter your zip code so we can find local professionals",
      "Share your contact information for follow-up"
    ]
  },
  {
    number: "02",
    icon: Users,
    title: "We Match You with Professionals",
    description: "Our system analyzes your needs and matches you with pre-screened professionals from our network who specialize in your specific situation and serve your area.",
    details: [
      "Your request is reviewed against our partner database",
      "We identify the best-matched professionals for your needs",
      "Partners are notified of your request",
      "You receive confirmation that your request is being processed"
    ]
  },
  {
    number: "03",
    icon: Clock,
    title: "Receive Your Free Quotes",
    description: "Qualified professionals will reach out to you directly with personalized quotes and information. You can compare options and ask questions before making any decisions.",
    details: [
      "Professionals contact you via your preferred method",
      "You receive multiple quotes to compare",
      "Ask questions and get detailed information",
      "Take your time to review all options"
    ]
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Choose the Best Option",
    description: "Review your quotes, compare the options, and select the professional or program that best fits your needs. There's no obligation to proceed, and the choice is always yours.",
    details: [
      "Compare pricing, terms, and services",
      "Select the option that works best for you",
      "Proceed on your timeline",
      "Start saving or get the help you need"
    ]
  }
];

export default function HowItWorksPage() {
  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-50 via-white to-primary/5" />
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-4 inline-block text-sm font-bold uppercase tracking-widest text-primary">Our Process</span>
            <h1 className="text-4xl font-bold md:text-6xl">How Wellness Blueprint Works</h1>
            <p className="mt-6 text-xl text-zinc-600">
              Getting matched with the right professionals is simple, free, and takes just minutes. Here&apos;s exactly what to expect when you use our service.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-4xl space-y-16">
            {steps.map((step, index) => (
              <div key={step.number} className="relative">
                {index < steps.length - 1 && (
                  <div className="absolute left-8 top-24 hidden h-[calc(100%+4rem)] w-0.5 bg-gradient-to-b from-primary to-primary/20 md:block" />
                )}
                <div className="grid gap-8 md:grid-cols-[100px_1fr]">
                  <div className="flex md:flex-col md:items-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-2xl font-bold text-white shadow-lg shadow-primary/30">
                      {step.number}
                    </div>
                  </div>
                  <div className="rounded-2xl border bg-white p-8 shadow-sm transition-all hover:shadow-lg">
                    <div className="mb-4 flex items-center gap-4">
                      <step.icon className="h-8 w-8 text-primary" />
                      <h3 className="text-2xl font-bold">{step.title}</h3>
                    </div>
                    <p className="mb-6 text-lg text-zinc-600">{step.description}</p>
                    <ul className="space-y-3">
                      {step.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-3">
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-green-600" />
                          <span className="text-zinc-700">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-zinc-50 py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-center text-3xl font-bold">Why Our Process Works</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {[
                { icon: Shield, title: "100% Free Service", desc: "Our matching service is completely free for consumers. We're paid by our partners, never by you." },
                { icon: Clock, title: "No Obligation", desc: "Receiving quotes doesn't commit you to anything. Take your time and decide what's right for you." },
                { icon: Users, title: "Pre-Screened Partners", desc: "We vet our network to help ensure you're connected with reputable professionals." },
              ].map((item) => (
                <div key={item.title} className="rounded-xl border bg-white p-6 text-center">
                  <item.icon className="mx-auto mb-4 h-10 w-10 text-primary" />
                  <h4 className="mb-2 font-bold">{item.title}</h4>
                  <p className="text-sm text-zinc-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-primary py-20 text-white">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl font-bold">Ready to Get Started?</h2>
          <p className="mx-auto mt-4 max-w-2xl opacity-90">
            It only takes a couple of minutes to find out what options are available to you.
          </p>
          <Button variant="secondary" size="lg" className="mt-8 h-16 px-12 text-lg" asChild>
            <Link href="/#get-started">Get Your Free Quote</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
