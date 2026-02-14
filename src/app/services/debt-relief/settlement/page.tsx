import Link from "next/link";
import { ShieldCheck, CheckCircle2, ArrowRight, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DebtSettlementPage() {
  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-50 via-white to-blue-50/30" />
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-4 inline-block text-sm font-bold uppercase tracking-widest text-primary">Debt Relief Options</span>
            <h1 className="text-4xl font-bold md:text-6xl">Debt Settlement Programs</h1>
            <p className="mt-6 text-xl text-zinc-600">
              Explore whether debt settlement could help you resolve outstanding balances for less than what you owe. Learn about the process, potential outcomes, and important considerations.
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
            <h2 className="mb-8 text-3xl font-bold">What is Debt Settlement?</h2>
            <p className="mb-6 text-lg leading-relaxed text-zinc-600">
              Debt settlement is a process where you negotiate with creditors to pay a lump sum that is less than the total amount you owe. This approach is typically used for unsecured debts like credit cards, medical bills, and personal loans.
            </p>
            <p className="mb-6 text-lg leading-relaxed text-zinc-600">
              While debt settlement can potentially reduce your total debt burden, it&apos;s important to understand both the benefits and risks before pursuing this option.
            </p>

            <div className="my-12 rounded-2xl border border-amber-200 bg-amber-50 p-8">
              <div className="flex items-start gap-4">
                <AlertCircle className="h-6 w-6 shrink-0 text-amber-600" />
                <div>
                  <h4 className="font-bold text-amber-900">Important Considerations</h4>
                  <p className="mt-2 text-sm text-amber-800">
                    Debt settlement programs typically require you to stop making payments to creditors, which may result in late fees, increased interest, and negative impacts to your credit score. Results vary by individual circumstance. We recommend consulting with a financial advisor before enrolling in any debt relief program.
                  </p>
                </div>
              </div>
            </div>

            <h3 className="mb-6 text-2xl font-bold">How Does Debt Settlement Work?</h3>
            <div className="grid gap-6 md:grid-cols-2">
              {[
                { step: "1", title: "Assessment", desc: "A debt specialist reviews your financial situation to determine if settlement is appropriate." },
                { step: "2", title: "Savings Plan", desc: "You make monthly deposits into a dedicated account while the company negotiates with creditors." },
                { step: "3", title: "Negotiation", desc: "Settlement specialists work to reach agreements with your creditors for reduced payoff amounts." },
                { step: "4", title: "Resolution", desc: "Once funds are available and agreements are reached, settlements are paid and debts are resolved." },
              ].map((item) => (
                <div key={item.step} className="rounded-xl border bg-white p-6 shadow-sm">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-lg font-bold text-white">
                    {item.step}
                  </div>
                  <h4 className="mb-2 text-lg font-bold">{item.title}</h4>
                  <p className="text-sm text-zinc-600">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-16">
              <h3 className="mb-6 text-2xl font-bold">Who May Benefit from Debt Settlement?</h3>
              <ul className="space-y-4">
                {[
                  "Individuals with significant unsecured debt ($10,000+)",
                  "Those experiencing financial hardship",
                  "People who want to avoid bankruptcy",
                  "Those who can commit to a multi-year program"
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-green-600" />
                    <span className="text-zinc-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-zinc-900 py-20 text-white">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl font-bold">Explore Your Debt Relief Options</h2>
          <p className="mx-auto mt-4 max-w-2xl text-zinc-400">
            Connect with experienced debt specialists who can evaluate your situation and recommend the most appropriate solution for your needs.
          </p>
          <Button variant="secondary" size="lg" className="mt-8 h-16 px-12 text-lg" asChild>
            <Link href="/#get-started">Get Free Consultation</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
