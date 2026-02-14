import Link from "next/link";
import { Banknote, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PersonalLoansPage() {
  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-50 via-white to-emerald-50/30" />
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-4 inline-block text-sm font-bold uppercase tracking-widest text-primary">Debt Relief Options</span>
            <h1 className="text-4xl font-bold md:text-6xl">Personal Loan Debt Relief</h1>
            <p className="mt-6 text-xl text-zinc-600">
              Struggling with high-interest personal loans? Explore options to consolidate, refinance, or negotiate better terms on your existing personal loan debt.
            </p>
            <div className="mt-10">
              <Button size="lg" className="h-16 px-12 text-lg shadow-lg shadow-primary/20" asChild>
                <Link href="/#get-started">Check Your Options</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-3xl font-bold">Managing Personal Loan Debt</h2>
            <p className="mb-6 text-lg leading-relaxed text-zinc-600">
              Personal loans can be a helpful financial tool, but high interest rates or multiple loans can quickly become overwhelming. If you&apos;re struggling to keep up with personal loan payments, there are several strategies that may help.
            </p>

            <div className="my-12 grid gap-8 md:grid-cols-3">
              {[
                {
                  title: "Refinancing",
                  desc: "Replace your current loan with a new one at a lower interest rate, potentially reducing monthly payments."
                },
                {
                  title: "Consolidation",
                  desc: "Combine multiple personal loans into a single loan with one monthly payment."
                },
                {
                  title: "Negotiation",
                  desc: "Work with lenders to modify terms, reduce interest rates, or create a hardship plan."
                }
              ].map((option) => (
                <div key={option.title} className="rounded-2xl border bg-white p-8 shadow-sm transition-all hover:shadow-lg">
                  <Banknote className="mb-4 h-10 w-10 text-primary" />
                  <h3 className="mb-3 text-xl font-bold">{option.title}</h3>
                  <p className="text-sm text-zinc-600">{option.desc}</p>
                </div>
              ))}
            </div>

            <h3 className="mb-6 text-2xl font-bold">Benefits of Personal Loan Relief</h3>
            <ul className="space-y-4">
              {[
                "Lower monthly payments that fit your budget",
                "Reduced interest rates over the life of the loan",
                "Single payment instead of managing multiple loans",
                "Clear payoff timeline and debt-free date",
                "Potential improvement to credit score over time"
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

      <section className="bg-primary py-20 text-white">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl font-bold">Ready to Tackle Your Personal Loan Debt?</h2>
          <p className="mx-auto mt-4 max-w-2xl opacity-90">
            Get matched with specialists who can help you find the best solution for your personal loan situation.
          </p>
          <Button variant="secondary" size="lg" className="mt-8 h-16 px-12 text-lg" asChild>
            <Link href="/#get-started">Get Free Quote</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
