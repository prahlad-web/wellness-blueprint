import Link from "next/link";
import { Building2, ShieldCheck, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PartnersPage() {
  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-50 via-white to-primary/5" />
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-4 inline-block text-sm font-bold uppercase tracking-widest text-primary">Our Network</span>
            <h1 className="text-4xl font-bold md:text-6xl">Our Partner Network</h1>
            <p className="mt-6 text-xl text-zinc-600">
              Wellness Blueprint works with a network of service providers across the United States. Learn more about how we select our partners and what you can expect.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-3xl font-bold">About Our Partner Network</h2>
            <p className="mb-6 text-lg leading-relaxed text-zinc-600">
              Wellness Blueprint operates as an independent matching service. We are not a debt relief provider, lender, solar installer, or roofing contractor. Instead, we maintain relationships with third-party service providers who may be able to assist you with your specific needs.
            </p>
            <p className="mb-6 text-lg leading-relaxed text-zinc-600">
              When you submit a request through our website, we share your information with partners in our network who offer services relevant to your request and serve your geographic area.
            </p>

            <div className="my-12 rounded-2xl border bg-zinc-50 p-8">
              <h3 className="mb-6 text-2xl font-bold">Partner Categories</h3>
              <div className="grid gap-6 md:grid-cols-2">
                {[
                  {
                    title: "Debt Relief Providers",
                    items: ["Debt consolidation lenders", "Debt settlement companies", "Credit counseling agencies", "Bankruptcy attorneys"]
                  },
                  {
                    title: "Home Service Providers",
                    items: ["Solar installation companies", "Roofing contractors", "HVAC specialists", "Plumbing services", "Window installers", "Home warranty companies"]
                  }
                ].map((category) => (
                  <div key={category.title} className="rounded-xl bg-white p-6">
                    <h4 className="mb-4 font-bold text-zinc-900">{category.title}</h4>
                    <ul className="space-y-2">
                      {category.items.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-sm text-zinc-600">
                          <CheckCircle2 className="h-4 w-4 text-green-600" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <h3 className="mb-6 text-2xl font-bold">Important Information</h3>
            <ul className="space-y-4">
              {[
                "We do not guarantee any specific outcomes or results from our partners",
                "We encourage you to independently verify any partner's credentials",
                "Individual results will vary based on your specific circumstances",
                "We may receive compensation from partners for referrals",
                "You are never obligated to use any service offered by our partners"
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-lg bg-white p-4 shadow-sm">
                  <ShieldCheck className="h-5 w-5 shrink-0 text-primary" />
                  <span className="text-zinc-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-primary py-20 text-white">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl font-bold">Ready to Connect with a Professional?</h2>
          <p className="mx-auto mt-4 max-w-2xl opacity-90">
            Submit your request and we&apos;ll match you with relevant partners from our network.
          </p>
          <Button variant="secondary" size="lg" className="mt-8 h-16 px-12 text-lg" asChild>
            <Link href="/#get-started">Get Started</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
