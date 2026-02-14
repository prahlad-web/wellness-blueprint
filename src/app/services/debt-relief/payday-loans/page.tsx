import { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, AlertCircle, ShieldCheck, Clock, TrendingDown, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Payday Loan Debt Relief & Consolidation | Wellness Blueprint",
  description: "Trapped in a payday loan cycle? Learn about payday loan debt relief options including consolidation, extended payment plans, and alternative lending. Break free today.",
  keywords: "payday loan relief, payday loan consolidation, payday loan help, payday loan debt, cash advance relief, payday loan cycle",
  openGraph: {
    title: "Payday Loan Debt Relief & Consolidation | Wellness Blueprint",
    description: "Trapped in a payday loan cycle? Learn about payday loan debt relief options including consolidation, extended payment plans, and alternative lending.",
    type: "website",
  },
};

const faqs = [
  {
    q: "What is a payday loan debt trap?",
    a: "The payday loan debt trap occurs when borrowers can't afford to repay their loan in full by the due date, so they roll it over into a new loan with additional fees. With APRs often exceeding 400%, the original loan amount can quickly multiply, trapping borrowers in a cycle of debt that becomes increasingly difficult to escape."
  },
  {
    q: "Can I consolidate payday loans?",
    a: "Yes, payday loan consolidation programs can help you combine multiple payday loans into a single payment with a lower interest rate. This can stop the cycle of rollovers and collection calls. Some personal loan lenders specifically offer products designed for payday loan consolidation."
  },
  {
    q: "What is an extended payment plan (EPP)?",
    a: "Many states require payday lenders to offer Extended Payment Plans, which allow you to repay your loan over a longer period without additional fees. EPPs typically extend the loan by 4-6 pay periods. Ask your lender about EPP availability—it's often not advertised but may be legally required."
  },
  {
    q: "Will payday lenders sue me if I don't pay?",
    a: "While payday lenders can pursue legal action for unpaid debts, many don't because the small loan amounts make lawsuits costly. However, they may sell your debt to collections, which can impact your credit and result in continued collection efforts. It's better to address the debt proactively."
  },
  {
    q: "Are payday loan consolidation companies legitimate?",
    a: "Some are, but the industry has bad actors. Legitimate consolidation companies should: never charge upfront fees, clearly explain their services and costs, not guarantee specific results, and be transparent about the process. Research any company thoroughly and check for complaints with the BBB and state attorney general."
  },
];

export default function PaydayLoanReliefPage() {
  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden py-20 lg:py-28">
        <div className="absolute inset-0 -z-20 bg-gradient-to-br from-slate-50 via-white to-amber-50/30" />
        <div className="absolute -top-40 -right-40 -z-10 h-[500px] w-[500px] rounded-full bg-primary/5 blur-3xl" />
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <span className="mb-4 inline-block text-sm font-bold uppercase tracking-widest text-primary">Debt Relief Services</span>
            <h1 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">Payday Loan Debt Relief</h1>
            <p className="mx-auto mb-8 max-w-2xl text-xl text-zinc-600">
              Caught in the payday loan cycle? High-interest short-term loans can quickly spiral out of control. Learn about your options to break free and regain financial stability.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="h-14 px-8 text-lg shadow-lg shadow-primary/20" asChild>
                <Link href="/#get-started">Get Free Help Now</Link>
              </Button>
              <Button variant="outline" size="lg" className="h-14 px-8 text-lg" asChild>
                <Link href="/how-it-works">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y bg-white py-16">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: TrendingDown, title: "Lower Your Payments", desc: "Consolidate into one affordable monthly payment" },
              { icon: Phone, title: "Stop Harassment", desc: "We communicate with lenders on your behalf" },
              { icon: Clock, title: "Extended Terms", desc: "More time to pay without additional fees" },
              { icon: ShieldCheck, title: "Break the Cycle", desc: "End the rollover trap for good" },
            ].map((benefit) => (
              <div key={benefit.title} className="text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <benefit.icon className="h-7 w-7" />
                </div>
                <h3 className="mb-2 font-bold text-zinc-900">{benefit.title}</h3>
                <p className="text-sm text-zinc-600">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-3xl font-bold">Understanding the Payday Loan Problem</h2>
            <div className="prose prose-lg max-w-none text-zinc-600">
              <p>
                Payday loans are designed as short-term solutions, but their extremely high interest rates—often 400% APR or more—make them one of the most expensive forms of borrowing. When borrowers can&apos;t repay the full amount plus fees by their next payday, they&apos;re forced to roll the loan over, incurring even more fees.
              </p>
              <p>
                This creates a cycle where the original loan amount can double, triple, or grow even larger. What started as a $400 loan can become thousands of dollars in debt. If you&apos;re trapped in this cycle, you&apos;re not alone—and help is available.
              </p>

              <div className="my-6 rounded-xl border border-amber-200 bg-amber-50 p-6 not-prose">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600" />
                  <div>
                    <h5 className="font-bold text-amber-900">The True Cost of Payday Loans</h5>
                    <p className="mt-1 text-sm text-amber-800">
                      A typical two-week payday loan with a $15 per $100 fee translates to an Annual Percentage Rate (APR) of nearly 400%. In comparison, credit cards typically have APRs of 15-25%. This extreme cost is why payday loans can quickly become unmanageable.
                    </p>
                  </div>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-zinc-900">Payday Loan Relief Options</h3>
              
              <h4 className="text-xl font-bold text-zinc-900">1. Extended Payment Plans (EPP)</h4>
              <p>
                Many states require payday lenders to offer Extended Payment Plans at no additional cost. These plans allow you to repay your loan over 4-6 additional pay periods without incurring more fees. Key points:
              </p>
              <ul>
                <li>Must usually request before the loan is due</li>
                <li>No additional fees in most states</li>
                <li>Typically offered once per year per lender</li>
                <li>Contact your lender directly to request</li>
              </ul>

              <h4 className="text-xl font-bold text-zinc-900">2. Payday Loan Consolidation</h4>
              <p>
                Consolidation involves taking out a new, lower-interest loan to pay off all your payday loans at once. You then make one monthly payment to the new lender instead of multiple payments to various payday lenders.
              </p>
              <ul>
                <li>Combines multiple payday loans into one</li>
                <li>Significantly lower interest rate</li>
                <li>Fixed monthly payment amount</li>
                <li>Clear payoff timeline</li>
              </ul>

              <h4 className="text-xl font-bold text-zinc-900">3. Payday Alternative Loans (PALs)</h4>
              <p>
                Federal credit unions offer Payday Alternative Loans with much lower rates than traditional payday loans. PALs typically offer:
              </p>
              <ul>
                <li>Loan amounts from $200 to $1,000</li>
                <li>Terms of 1-6 months</li>
                <li>Maximum APR of 28%</li>
                <li>Application fee capped at $20</li>
              </ul>

              <h4 className="text-xl font-bold text-zinc-900">4. Debt Management Plans</h4>
              <p>
                Non-profit credit counseling agencies may be able to help you set up a debt management plan that includes your payday loans along with other debts. They negotiate with creditors on your behalf.
              </p>

              <h3 className="text-2xl font-bold text-zinc-900">How to Break the Cycle</h3>
              <ol>
                <li><strong>Stop taking new loans</strong> - This is the first and most important step</li>
                <li><strong>Request an EPP</strong> - Ask your current lender about extended payment options</li>
                <li><strong>Explore consolidation</strong> - A lower-interest loan can stop the bleeding</li>
                <li><strong>Build an emergency fund</strong> - Even small savings can prevent future payday loan needs</li>
                <li><strong>Seek help</strong> - A debt specialist can help you create a sustainable plan</li>
              </ol>

              <h3 className="text-2xl font-bold text-zinc-900">Protecting Yourself</h3>
              <p>
                When seeking payday loan relief, be cautious of:
              </p>
              <ul>
                <li>Companies that charge large upfront fees</li>
                <li>Guarantees of specific debt reduction amounts</li>
                <li>Pressure tactics or rushed decisions</li>
                <li>Requests for bank account access</li>
              </ul>
              <p>
                Legitimate debt relief providers will explain their services clearly, disclose all fees, and give you time to make informed decisions.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-zinc-50 py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-12 text-center text-3xl font-bold">Frequently Asked Questions</h2>
            <div className="space-y-6">
              {faqs.map((faq) => (
                <div key={faq.q} className="rounded-2xl border bg-white p-8 shadow-sm">
                  <h3 className="mb-4 text-lg font-bold text-zinc-900">{faq.q}</h3>
                  <p className="leading-relaxed text-zinc-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-4xl rounded-3xl bg-gradient-to-br from-primary to-blue-700 p-12 text-center text-white shadow-2xl md:p-16">
            <h2 className="mb-6 text-3xl font-bold md:text-4xl">Ready to Break Free from Payday Loans?</h2>
            <p className="mx-auto mb-8 max-w-2xl text-lg opacity-90">
              Connect with specialists who understand the payday loan trap and can help you find a way out. Free consultation, no judgment.
            </p>
            <Button variant="secondary" size="lg" className="h-14 px-10 text-lg" asChild>
              <Link href="/#get-started">Get Help Today</Link>
            </Button>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqs.map(faq => ({
              "@type": "Question",
              "name": faq.q,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.a
              }
            }))
          })
        }}
      />
    </div>
  );
}
