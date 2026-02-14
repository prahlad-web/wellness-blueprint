import Link from "next/link";
import { SquareStack, CheckCircle2, Sun, Thermometer, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function WindowReplacementPage() {
  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-50 via-white to-sky-50/30" />
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-4 inline-block text-sm font-bold uppercase tracking-widest text-primary">Home Services</span>
            <h1 className="text-4xl font-bold md:text-6xl">Window Replacement Services</h1>
            <p className="mt-6 text-xl text-zinc-600">
              Upgrade your home&apos;s energy efficiency, curb appeal, and comfort with professional window replacement from trusted local installers.
            </p>
            <div className="mt-10">
              <Button size="lg" className="h-16 px-12 text-lg shadow-lg shadow-primary/20" asChild>
                <Link href="/#get-started">Get Free Window Quotes</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold">Benefits of New Windows</h2>
            <p className="mt-4 text-zinc-600">Modern windows offer significant improvements for your home.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Sun, title: "Energy Savings", desc: "Reduce heating and cooling costs with energy-efficient glass and frames." },
              { icon: Thermometer, title: "Better Comfort", desc: "Eliminate drafts and maintain consistent indoor temperatures." },
              { icon: Volume2, title: "Noise Reduction", desc: "Multi-pane windows significantly reduce outside noise." },
              { icon: SquareStack, title: "Increased Value", desc: "New windows can increase your home's resale value." },
            ].map((benefit) => (
              <div key={benefit.title} className="rounded-2xl border bg-white p-8 shadow-sm transition-all hover:shadow-lg">
                <benefit.icon className="mb-4 h-10 w-10 text-primary" />
                <h3 className="mb-2 text-xl font-bold">{benefit.title}</h3>
                <p className="text-sm text-zinc-600">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-zinc-50 py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-3xl font-bold">Window Types We Cover</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {[
                "Double-hung windows",
                "Casement windows",
                "Sliding windows",
                "Bay and bow windows",
                "Picture windows",
                "Awning windows",
                "Garden windows",
                "Specialty shapes"
              ].map((type) => (
                <div key={type} className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm">
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                  <span className="font-medium text-zinc-700">{type}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-primary py-20 text-white">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl font-bold">Ready for New Windows?</h2>
          <p className="mx-auto mt-4 max-w-2xl opacity-90">
            Get free quotes from licensed window installers in your area. Compare prices and find the best fit for your home.
          </p>
          <Button variant="secondary" size="lg" className="mt-8 h-16 px-12 text-lg" asChild>
            <Link href="/#get-started">Get Free Quotes</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
