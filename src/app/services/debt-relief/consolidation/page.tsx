import { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, CheckCircle2, TrendingDown, Clock, Users, Calculator, AlertCircle, ArrowRight, Phone, BadgeCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Debt Consolidation Loans & Programs",
  description: "Simplify your finances with debt consolidation. Combine multiple debts into one payment with lower interest rates. Get free quotes from verified lenders. No credit impact to check rates.",
  keywords: ["debt consolidation", "debt consolidation loans", "consolidate debt", "combine debts", "lower interest rates", "single payment", "debt relief"],
  openGraph: {
    title: "Debt Consolidation Loans & Programs | Wellness Blueprint",
    description: "Simplify your finances with debt consolidation. Combine multiple debts into one payment with lower interest rates.",
    url: "https://wellnessblueprint.com/services/debt-relief/consolidation",
  },
  alternates: {
    canonical: "https://wellnessblueprint.com/services/debt-relief/consolidation",
  },
};

const benefits = [
  { icon: Calculator, title: "One Simple Payment", desc: "Replace multiple bills with a single monthly payment" },
  { icon: TrendingDown, title: "Lower Interest Rates", desc: "Potentially reduce your overall interest rate" },
  { icon: Clock, title: "Clear Payoff Date", desc: "Know exactly when you'll be debt-free" },
  { icon: ShieldCheck, title: "Protect Your Credit", desc: "On-time payments can help maintain your credit score" },
];

const faqs = [
  {
    q: "What is debt consolidation?",
    a: "Debt consolidation is the process of combining multiple debts—such as credit cards, medical bills, and personal loans—into a single loan with one monthly payment. The goal is typically to secure a lower interest rate, reduce your monthly payment, or pay off debt faster."
  },
  {
    q: "How do I qualify for a debt consolidation loan?",
    a: "Qualification requirements vary by lender but typically include: a credit score of 580 or higher (better rates for 670+), proof of steady income, a debt-to-income ratio below 50%, and being current on most existing accounts. Even with less-than-perfect credit, options may be available."
  },
  {
    q: "Will debt consolidation hurt my credit score?",
    a: "Applying for a consolidation loan will result in a hard credit inquiry, which may temporarily lower your score by a few points. However, consolidating debt can help your credit over time by reducing credit utilization and establishing a positive payment history if you make on-time payments."
  },
  {
    q: "What types of debt can I consolidate?",
    a: "Most unsecured debts can be consolidated, including credit card balances, medical bills, personal loans, payday loans, and some private student loans. Secured debts like mortgages and auto loans typically require different solutions."
  },
  {
    q: "How much can I save with debt consolidation?",
    a: "Savings depend on your current interest rates, the consolidation loan rate you qualify for, and your repayment timeline. Many consumers save thousands of dollars in interest over the life of their loan. A debt specialist can provide a personalized estimate based on your situation."
  },
  {
    q: "How long does the debt consolidation process take?",
    a: "The application process typically takes 15-30 minutes, and you can receive loan offers within 24-48 hours. Once you accept an offer, funding usually occurs within 1-7 business days. Your existing debts are then paid off, and you begin making payments on your new consolidation loan."
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(faq => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.a
    }
  }))
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Debt Consolidation Loans",
  description: "Professional debt consolidation services to combine multiple debts into a single, manageable monthly payment with potentially lower interest rates.",
  provider: {
    "@type": "Organization",
    name: "Wellness Blueprint"
  },
  serviceType: "Debt Consolidation",
  areaServed: {
    "@type": "Country",
    name: "United States"
  },
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    description: "Free consultation and rate check"
  }
};

export default function DebtConsolidationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <div className="flex flex-col">
        <section className="relative overflow-hidden py-20 lg:py-28">
          <div className="absolute inset-0 -z-20 bg-gradient-to-br from-slate-50 via-white to-blue-50/30" />
          <div className="absolute -top-40 -right-40 -z-10 h-[500px] w-[500px] rounded-full bg-primary/5 blur-3xl" />
          <div className="container mx-auto px-4 md:px-8">
            <div className="mx-auto max-w-4xl text-center">
              <nav className="mb-6 flex items-center justify-center gap-2 text-sm text-zinc-500">
                <Link href="/services/debt-relief" className="hover:text-primary">Debt Relief</Link>
                <span>/</span>
                <span className="text-zinc-900">Consolidation</span>
              </nav>
              <span className="mb-4 inline-block text-sm font-bold uppercase tracking-widest text-primary">Debt Relief Services</span>
              <h1 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">Debt Consolidation Loans & Programs</h1>
              <p className="mx-auto mb-8 max-w-2xl text-xl text-zinc-600">
                Juggling multiple debts with different due dates and interest rates? Debt consolidation can simplify your finances by combining everything into one manageable monthly payment—often at a lower rate.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" className="h-14 px-8 text-lg shadow-lg shadow-primary/20" asChild>
                  <Link href="/#get-started">Check Your Rates Free</Link>
                </Button>
                <Button variant="outline" size="lg" className="h-14 px-8 text-lg" asChild>
                  <Link href="/how-it-works">How It Works</Link>
                </Button>
              </div>
              <p className="mt-4 text-sm text-zinc-500">No impact to your credit score to see options</p>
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
              <h2 className="mb-8 text-3xl font-bold">Understanding Debt Consolidation: A Complete Guide</h2>
              <div className="prose prose-lg max-w-none text-zinc-600">
                <p>
                  If you&apos;re like millions of Americans, you may be managing multiple debts at once—credit cards, medical bills, personal loans, and more. Each comes with its own interest rate, due date, and minimum payment, making it easy to feel overwhelmed and difficult to see a clear path to becoming debt-free.
                </p>
                <p>
                  Debt consolidation offers a straightforward solution: combine all of your debts into a single loan with one monthly payment. For many people, this approach not only simplifies their finances but also reduces the total amount of interest paid over time. Understanding how debt consolidation works, who it&apos;s best suited for, and what options are available can help you make an informed decision about whether it&apos;s the right strategy for your financial situation.
                </p>

                <h3 className="text-2xl font-bold text-zinc-900">How Debt Consolidation Works</h3>
                <p>
                  The mechanics of debt consolidation are simple. You apply for a new loan—typically an unsecured personal loan—large enough to pay off all of your existing debts. Once approved, the loan funds are used to pay off your credit cards, medical bills, and other outstanding balances. From that point forward, you make a single monthly payment to your new lender instead of juggling multiple payments to different creditors.
                </p>
                <p>
                  The primary advantages of this approach include simplified bill management, a fixed repayment schedule, and potentially lower interest rates. If your current debts carry high interest rates—as most credit cards do—consolidating them into a loan with a lower rate can save you significant money over the life of the loan while also helping you pay off debt faster.
                </p>

                <h3 className="text-2xl font-bold text-zinc-900">Types of Debt Consolidation Options</h3>
                
                <h4 className="text-xl font-bold text-zinc-900">Personal Consolidation Loans</h4>
                <p>
                  Unsecured personal loans are the most common and accessible form of debt consolidation. These loans don&apos;t require collateral, meaning you don&apos;t have to put your home or other assets at risk. Loan amounts typically range from $5,000 to $100,000, with repayment terms of 2-7 years depending on the lender and your creditworthiness.
                </p>
                <ul>
                  <li>Fixed interest rates provide predictable monthly payments</li>
                  <li>No collateral required—your assets aren&apos;t at risk</li>
                  <li>Funds can be deposited directly to pay off existing debts</li>
                  <li>Terms typically range from 24 to 84 months</li>
                  <li>Available from banks, credit unions, and online lenders</li>
                </ul>

                <h4 className="text-xl font-bold text-zinc-900">Home Equity Options</h4>
                <p>
                  Homeowners with significant equity may be able to consolidate debt through a home equity loan or home equity line of credit (HELOC). These options typically offer lower interest rates than unsecured loans because your home serves as collateral. However, this also means you risk losing your home if you can&apos;t make payments—a serious consideration that shouldn&apos;t be taken lightly.
                </p>

                <h4 className="text-xl font-bold text-zinc-900">Balance Transfer Credit Cards</h4>
                <p>
                  Some credit cards offer 0% APR promotional periods for balance transfers, typically lasting 12-21 months. This can be an effective way to consolidate credit card debt specifically, allowing you to pay down your balance without accruing additional interest. However, you&apos;ll need good to excellent credit to qualify, and you must be disciplined about paying off the balance before the promotional period ends and regular APR applies.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-primary/5 py-16">
          <div className="container mx-auto px-4 md:px-8">
            <div className="mx-auto max-w-4xl text-center">
              <h2 className="mb-6 text-3xl font-bold">See What You Could Save</h2>
              <p className="mb-8 text-lg text-zinc-600">
                Check your rate in minutes with no impact to your credit score. Compare offers from multiple lenders and find the best option for your situation.
              </p>
              <Button size="lg" className="h-14 px-10 text-lg" asChild>
                <Link href="/#get-started">
                  Get Free Quote <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4 md:px-8">
            <div className="mx-auto max-w-4xl">
              <div className="prose prose-lg max-w-none text-zinc-600">
                <h3 className="text-2xl font-bold text-zinc-900">Is Debt Consolidation Right for You?</h3>
                <p>
                  Debt consolidation isn&apos;t a one-size-fits-all solution, and it&apos;s important to evaluate whether it makes sense for your specific situation. Generally, consolidation works best when certain conditions are met.
                </p>
                <p>
                  <strong>You may be a good candidate for debt consolidation if:</strong>
                </p>
                <ul>
                  <li>You have multiple high-interest debts that you&apos;re struggling to manage</li>
                  <li>Your credit score qualifies you for a consolidation loan at a lower rate than your current debts</li>
                  <li>You can comfortably afford the monthly payment on a consolidation loan</li>
                  <li>You&apos;re committed to not accumulating new debt during the repayment period</li>
                  <li>You want a clear, structured timeline for becoming debt-free</li>
                  <li>Your total debt (excluding mortgage) is less than 40-50% of your annual income</li>
                </ul>
                <p>
                  <strong>Debt consolidation may not be ideal if:</strong>
                </p>
                <ul>
                  <li>Your credit score won&apos;t qualify you for a lower interest rate</li>
                  <li>You have a history of continuing to use credit cards after paying them off</li>
                  <li>Your debt is small enough to pay off quickly with your current budget</li>
                  <li>You&apos;re facing severe financial hardship that may require more aggressive solutions</li>
                </ul>

                <h3 className="text-2xl font-bold text-zinc-900">The Debt Consolidation Process: Step by Step</h3>
                <div className="not-prose my-8 grid gap-4 md:grid-cols-4">
                  {[
                    { step: "1", title: "Apply", desc: "Submit your information to check rates with multiple lenders" },
                    { step: "2", title: "Compare", desc: "Review loan offers including rates, terms, and monthly payments" },
                    { step: "3", title: "Accept", desc: "Choose the best offer and complete the full application" },
                    { step: "4", title: "Pay Off", desc: "Loan funds pay off existing debts; you make one payment going forward" },
                  ].map((item) => (
                    <div key={item.step} className="rounded-xl border bg-white p-6 text-center shadow-sm">
                      <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-lg font-bold text-white">
                        {item.step}
                      </div>
                      <h4 className="mb-2 font-bold text-zinc-900">{item.title}</h4>
                      <p className="text-sm text-zinc-600">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <h3 className="text-2xl font-bold text-zinc-900">Debt Consolidation vs. Other Debt Relief Options</h3>
                <p>
                  Understanding how debt consolidation compares to other debt relief strategies can help you choose the right approach for your situation.
                </p>
                <ul>
                  <li><strong>Debt Settlement:</strong> Negotiates with creditors to pay less than the full amount owed. Can save money but typically damages credit more significantly and may have tax implications on forgiven debt.</li>
                  <li><strong>Debt Management Plans:</strong> Non-profit credit counseling agencies work with creditors to reduce interest rates and create a structured repayment plan. You make one payment to the agency, which distributes it to creditors.</li>
                  <li><strong>Bankruptcy:</strong> A legal process that can eliminate or restructure debt, but has serious long-term credit consequences and should generally be considered a last resort.</li>
                </ul>
                <p>
                  Each option has its place depending on your debt level, credit profile, income, and financial goals. A qualified debt specialist can help you evaluate which path makes the most sense for your circumstances.
                </p>

                <h3 className="text-2xl font-bold text-zinc-900">Tips for Successful Debt Consolidation</h3>
                <p>
                  If you decide to pursue debt consolidation, following these best practices can help ensure success:
                </p>
                <ul>
                  <li><strong>Stop using credit cards:</strong> The biggest mistake people make is continuing to charge purchases while paying off consolidation loans, creating new debt on top of the old.</li>
                  <li><strong>Create a budget:</strong> Understand exactly where your money goes each month and ensure you can comfortably make your consolidation loan payment.</li>
                  <li><strong>Build an emergency fund:</strong> Even a small emergency fund can prevent you from turning to credit cards when unexpected expenses arise.</li>
                  <li><strong>Consider automatic payments:</strong> Many lenders offer interest rate discounts for enrolling in autopay, and it ensures you never miss a payment.</li>
                  <li><strong>Monitor your progress:</strong> Watching your debt balance decrease can be motivating and help you stay committed to the process.</li>
                </ul>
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

        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 md:px-8">
            <div className="mx-auto max-w-4xl">
              <h2 className="mb-8 text-center text-2xl font-bold">Why Choose Wellness Blueprint for Debt Consolidation</h2>
              <div className="grid gap-6 md:grid-cols-3">
                {[
                  { icon: BadgeCheck, title: "Verified Lenders", desc: "Our network includes pre-vetted lenders who meet strict standards for fairness and transparency." },
                  { icon: Users, title: "25,000+ Helped", desc: "We've connected thousands of families with debt relief solutions that actually work." },
                  { icon: Phone, title: "Expert Support", desc: "Debt specialists available to answer questions and guide you through the process." },
                ].map((item) => (
                  <div key={item.title} className="text-center">
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <item.icon className="h-6 w-6" />
                    </div>
                    <h3 className="mb-2 font-bold text-zinc-900">{item.title}</h3>
                    <p className="text-sm text-zinc-600">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4 md:px-8">
            <div className="mx-auto max-w-4xl rounded-3xl bg-gradient-to-br from-primary to-blue-700 p-12 text-center text-white shadow-2xl md:p-16">
              <h2 className="mb-6 text-3xl font-bold md:text-4xl">Ready to Simplify Your Debt?</h2>
              <p className="mx-auto mb-8 max-w-2xl text-lg opacity-90">
                Check your rates with multiple lenders in minutes. No impact to your credit score to see your options. Take the first step toward financial freedom today.
              </p>
              <Button variant="secondary" size="lg" className="h-14 px-10 text-lg" asChild>
                <Link href="/#get-started">Check Your Rates Free</Link>
              </Button>
              <p className="mt-4 text-sm opacity-70">No obligation • 100% free • Results in minutes</p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
