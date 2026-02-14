import { Metadata } from "next";
import Link from "next/link";
import { CreditCard, CheckCircle2, ArrowRight, AlertCircle, ShieldCheck, TrendingDown, Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Credit Card Debt Relief Programs | Wellness Blueprint",
  description: "Struggling with credit card debt? Explore proven relief options including debt consolidation, settlement programs, and balance transfer strategies. Get a free quote today.",
  keywords: "credit card debt relief, credit card debt help, reduce credit card debt, credit card consolidation, debt settlement",
  openGraph: {
    title: "Credit Card Debt Relief Programs | Wellness Blueprint",
    description: "Struggling with credit card debt? Explore proven relief options including debt consolidation, settlement programs, and balance transfer strategies.",
    type: "website",
  },
};

const benefits = [
  { icon: TrendingDown, title: "Lower Interest Rates", desc: "Reduce the APR on your balances to save thousands over time" },
  { icon: Clock, title: "Single Payment", desc: "Combine multiple cards into one manageable monthly payment" },
  { icon: ShieldCheck, title: "Stop Collection Calls", desc: "Professional negotiators work with creditors on your behalf" },
  { icon: Users, title: "Expert Guidance", desc: "Work with certified debt specialists who understand your situation" },
];

const faqs = [
  {
    q: "How much credit card debt do I need to qualify for relief programs?",
    a: "Most debt relief programs require a minimum of $7,500 to $10,000 in unsecured debt. However, some consolidation options may be available for lower amounts. The best way to know your options is to speak with a debt specialist who can evaluate your specific situation."
  },
  {
    q: "Will credit card debt relief hurt my credit score?",
    a: "The impact on your credit score depends on the type of relief program you choose. Debt consolidation loans may temporarily lower your score but can help improve it over time with consistent payments. Debt settlement programs may have a more significant short-term impact but can help you become debt-free faster."
  },
  {
    q: "How long does credit card debt relief take?",
    a: "Timelines vary based on the program and your debt amount. Debt consolidation loans typically have 3-5 year terms. Debt settlement programs usually take 24-48 months. Credit counseling debt management plans often run 3-5 years."
  },
  {
    q: "Can I negotiate with credit card companies myself?",
    a: "Yes, you can attempt to negotiate directly with credit card companies. However, professional debt negotiators often achieve better results because they have established relationships with creditors and understand the negotiation process. They also handle all communication, reducing your stress."
  },
  {
    q: "What's the difference between debt consolidation and debt settlement?",
    a: "Debt consolidation combines multiple debts into one loan with a single payment, typically at a lower interest rate. You still pay the full amount owed. Debt settlement involves negotiating with creditors to accept less than you owe, which can reduce your total debt but may impact your credit more significantly."
  },
];

export default function CreditCardDebtPage() {
  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden py-20 lg:py-28">
        <div className="absolute inset-0 -z-20 bg-gradient-to-br from-slate-50 via-white to-emerald-50/30" />
        <div className="absolute -top-40 -right-40 -z-10 h-[500px] w-[500px] rounded-full bg-primary/5 blur-3xl" />
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <span className="mb-4 inline-block text-sm font-bold uppercase tracking-widest text-primary">Debt Relief Services</span>
            <h1 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">Credit Card Debt Relief Programs</h1>
            <p className="mx-auto mb-8 max-w-2xl text-xl text-zinc-600">
              Drowning in credit card debt? You&apos;re not alone. Millions of Americans carry high-interest credit card balances that feel impossible to pay off. Our network of debt specialists can help you find the right solution to eliminate your debt and regain financial freedom.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="h-14 px-8 text-lg shadow-lg shadow-primary/20" asChild>
                <Link href="/#get-started">Get Free Debt Analysis</Link>
              </Button>
              <Button variant="outline" size="lg" className="h-14 px-8 text-lg" asChild>
                <Link href="/how-it-works">Learn How It Works</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y bg-white py-16">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => (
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
            <h2 className="mb-8 text-3xl font-bold">Understanding Credit Card Debt in America</h2>
            <div className="prose prose-lg max-w-none text-zinc-600">
              <p>
                Credit card debt has become a significant financial burden for American households. With average interest rates exceeding 20% APR, even moderate balances can quickly spiral out of control. The minimum payment trap keeps many consumers paying for years while barely touching their principal balance.
              </p>
              <p>
                If you&apos;re struggling with credit card debt, it&apos;s important to know that help is available. Professional debt relief programs have helped millions of Americans reduce their debt burden and create a clear path to financial freedom.
              </p>
              
              <h3 className="text-2xl font-bold text-zinc-900">Credit Card Debt Relief Options</h3>
              
              <h4 className="text-xl font-bold text-zinc-900">1. Debt Consolidation Loans</h4>
              <p>
                A debt consolidation loan allows you to combine multiple credit card balances into a single loan with a fixed interest rate and payment. This approach works best for consumers with good credit who can qualify for a lower rate than their current cards.
              </p>
              <ul>
                <li>Single monthly payment instead of multiple</li>
                <li>Fixed interest rate provides predictability</li>
                <li>Clear payoff timeline</li>
                <li>May require good credit to qualify for best rates</li>
              </ul>

              <h4 className="text-xl font-bold text-zinc-900">2. Balance Transfer Cards</h4>
              <p>
                Some credit cards offer 0% APR promotional periods for balance transfers, typically lasting 12-21 months. This can provide temporary relief and allow you to pay down principal faster.
              </p>
              <ul>
                <li>0% interest during promotional period</li>
                <li>Balance transfer fees typically 3-5%</li>
                <li>Requires good credit to qualify</li>
                <li>Must pay off balance before promotion ends</li>
              </ul>

              <h4 className="text-xl font-bold text-zinc-900">3. Debt Settlement Programs</h4>
              <p>
                Debt settlement involves negotiating with creditors to accept less than the full amount owed. This option may be appropriate for consumers experiencing significant financial hardship who cannot afford their current payments.
              </p>
              
              <div className="my-6 rounded-xl border border-amber-200 bg-amber-50 p-6 not-prose">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 shrink-0 text-amber-600" />
                  <div>
                    <h5 className="font-bold text-amber-900">Important Consideration</h5>
                    <p className="mt-1 text-sm text-amber-800">
                      Debt settlement programs typically require you to stop making payments to creditors while saving for settlement offers. This can result in late fees, increased interest, collection calls, and negative impacts to your credit score. Some creditors may also pursue legal action. Results vary by individual.
                    </p>
                  </div>
                </div>
              </div>

              <h4 className="text-xl font-bold text-zinc-900">4. Credit Counseling & Debt Management Plans</h4>
              <p>
                Non-profit credit counseling agencies can help you create a debt management plan (DMP) that consolidates your payments and often secures reduced interest rates from creditors. This is a structured approach that typically takes 3-5 years.
              </p>

              <h3 className="text-2xl font-bold text-zinc-900">How to Choose the Right Option</h3>
              <p>
                The best credit card debt relief option depends on your specific circumstances:
              </p>
              <ul>
                <li><strong>Total debt amount:</strong> Some programs have minimum requirements</li>
                <li><strong>Credit score:</strong> Affects loan and balance transfer eligibility</li>
                <li><strong>Monthly budget:</strong> What can you afford to pay?</li>
                <li><strong>Timeline:</strong> How quickly do you need to resolve your debt?</li>
                <li><strong>Risk tolerance:</strong> Some options have more potential downsides</li>
              </ul>
              <p>
                Speaking with a qualified debt specialist can help you understand which options are available for your situation and make an informed decision.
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
            <h2 className="mb-6 text-3xl font-bold md:text-4xl">Ready to Tackle Your Credit Card Debt?</h2>
            <p className="mx-auto mb-8 max-w-2xl text-lg opacity-90">
              Get matched with debt relief specialists who can analyze your situation and recommend the best path forward. Free consultation, no obligation.
            </p>
            <Button variant="secondary" size="lg" className="h-14 px-10 text-lg" asChild>
              <Link href="/#get-started">Get Your Free Quote</Link>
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
