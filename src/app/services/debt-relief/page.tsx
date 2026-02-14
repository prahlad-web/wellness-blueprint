import Link from "next/link";
import { ShieldCheck, CreditCard, Banknote, HeartPulse, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const subServices = [
  {
    title: "Credit Card Debt Relief",
    description: "Lower your interest rates and pay off balances faster with specialized programs.",
    href: "/services/debt-relief/credit-card",
    icon: CreditCard,
  },
  {
    title: "Debt Consolidation",
    description: "Combine multiple debts into one monthly payment to save money and simplify life.",
    href: "/services/debt-relief/consolidation",
    icon: Banknote,
  },
  {
    title: "Medical Debt Help",
    description: "Navigate medical bills and find relief through negotiation and settlement options.",
    href: "/services/debt-relief/medical-debt",
    icon: HeartPulse,
  },
  {
    title: "Personal Loan Relief",
    description: "Find solutions for high-interest personal loans and unsecured credit lines.",
    href: "/services/debt-relief/personal-loans",
    icon: ShieldCheck,
  },
];

export default function DebtReliefHub() {
  return (
    <div className="flex flex-col">
      <section className="bg-zinc-50 py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold md:text-6xl">Debt Relief Solutions</h1>
            <p className="mt-6 text-xl text-zinc-600">
              Break free from the cycle of debt. We connect you with verified debt relief professionals who can help you reclaim your financial future.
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
                <p className="mb-6 text-zinc-500">{service.description}</p>
                <Link href={service.href} className="flex items-center gap-2 font-bold text-primary">
                  View Program Details <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t bg-white py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-12 text-center text-3xl font-bold">Understanding Your Debt Relief Options</h2>
            <div className="space-y-12">
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-zinc-900">Debt Consolidation vs. Settlement</h3>
                <p className="leading-relaxed text-zinc-600">
                  Debt consolidation typically involves taking out a new loan to pay off existing creditors, maintaining your credit score while simplifying payments. Debt settlement involves negotiating with creditors to accept less than what is owed, which can significantly reduce your total debt but may impact your credit score.
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-zinc-900">How Long Does Relief Take?</h3>
                <p className="leading-relaxed text-zinc-600">
                  The duration of a debt relief program varies based on the amount of debt and the strategy used. Most programs range from 24 to 48 months. Our partners provide personalized timelines during your free consultation.
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-zinc-900">Is Debt Relief Right for You?</h3>
                <p className="leading-relaxed text-zinc-600">
                  If you are struggling to make minimum payments, dealing with high interest rates, or facing collection calls, a professional debt relief program may be the solution you need. We help you explore your options without any upfront commitment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-primary py-20 text-white">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl font-bold">Talk to a Debt Specialist Today</h2>
          <p className="mt-4 opacity-90">Get a free, no-obligation consultation and find the best path forward.</p>
          <Button variant="secondary" size="lg" className="mt-8 h-16 px-12 text-lg" asChild>
            <Link href="/#get-started">Get My Free Quote</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
