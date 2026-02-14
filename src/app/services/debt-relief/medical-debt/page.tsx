import { Metadata } from "next";
import Link from "next/link";
import { HeartPulse, CheckCircle2, AlertCircle, ShieldCheck, Phone, Users, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Medical Debt Relief & Assistance Programs | Wellness Blueprint",
  description: "Struggling with medical bills? Learn about medical debt relief options including negotiation, payment plans, financial assistance programs, and debt consolidation. Get help today.",
  keywords: "medical debt relief, medical bill help, hospital bill assistance, medical debt forgiveness, healthcare debt, medical debt negotiation",
  openGraph: {
    title: "Medical Debt Relief & Assistance Programs | Wellness Blueprint",
    description: "Struggling with medical bills? Learn about medical debt relief options including negotiation, payment plans, and financial assistance programs.",
    type: "website",
  },
};

const faqs = [
  {
    q: "Can medical debt be negotiated or reduced?",
    a: "Yes, medical debt is often negotiable. Hospitals and healthcare providers may offer discounts for prompt payment, financial hardship programs, or be willing to settle for less than the full amount. Many patients don't realize they can negotiate, but healthcare providers often prefer to receive partial payment rather than send accounts to collections."
  },
  {
    q: "How does medical debt affect my credit score?",
    a: "Medical debt can impact your credit score if it's sent to collections and reported to credit bureaus. However, recent changes require credit bureaus to wait one year before reporting medical debt, giving you time to resolve it. Paid medical collections are also now removed from credit reports, and medical debt under $500 is no longer reported."
  },
  {
    q: "What is hospital financial assistance?",
    a: "Non-profit hospitals are required by law to offer financial assistance programs (charity care) to patients who qualify based on income. These programs can reduce or eliminate medical bills entirely. Even for-profit hospitals often have hardship programs. Ask the billing department about available assistance."
  },
  {
    q: "Should I use a credit card to pay medical bills?",
    a: "Generally, it's better to negotiate directly with the healthcare provider before putting medical debt on a credit card. Medical debt often has lower or no interest, while credit cards carry high interest rates. Converting medical debt to credit card debt can make your situation worse."
  },
  {
    q: "Can medical debt lead to bankruptcy?",
    a: "Medical debt is a leading cause of bankruptcy filings in America. However, bankruptcy should generally be a last resort. Many options exist to resolve medical debt before reaching that point, including negotiation, payment plans, financial assistance, and debt consolidation."
  },
];

export default function MedicalDebtPage() {
  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden py-20 lg:py-28">
        <div className="absolute inset-0 -z-20 bg-gradient-to-br from-slate-50 via-white to-rose-50/30" />
        <div className="absolute -top-40 -right-40 -z-10 h-[500px] w-[500px] rounded-full bg-primary/5 blur-3xl" />
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <span className="mb-4 inline-block text-sm font-bold uppercase tracking-widest text-primary">Debt Relief Services</span>
            <h1 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">Medical Debt Relief & Assistance</h1>
            <p className="mx-auto mb-8 max-w-2xl text-xl text-zinc-600">
              Medical bills can be overwhelming, especially when they arrive unexpectedly. If you&apos;re struggling with healthcare debt, you have options. From negotiation to financial assistance programs, help is available.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="h-14 px-8 text-lg shadow-lg shadow-primary/20" asChild>
                <Link href="/#get-started">Get Free Consultation</Link>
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
              { icon: HeartPulse, title: "Compassionate Help", desc: "Understanding specialists who know medical debt challenges" },
              { icon: Phone, title: "Negotiate for You", desc: "Professional negotiators work with hospitals on your behalf" },
              { icon: FileText, title: "Review Bills", desc: "Identify billing errors that could reduce what you owe" },
              { icon: ShieldCheck, title: "Protect Your Credit", desc: "Resolve debt before it damages your credit score" },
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
            <h2 className="mb-8 text-3xl font-bold">Understanding Medical Debt in America</h2>
            <div className="prose prose-lg max-w-none text-zinc-600">
              <p>
                Medical debt affects millions of American families. Unlike other types of debt, medical expenses are often unexpected and can accumulate quickly during a health crisis. The good news is that medical debt is often more negotiable than other types of debt, and numerous programs exist to help.
              </p>

              <h3 className="text-2xl font-bold text-zinc-900">Medical Debt Relief Options</h3>
              
              <h4 className="text-xl font-bold text-zinc-900">1. Hospital Financial Assistance Programs</h4>
              <p>
                Non-profit hospitals are legally required to offer financial assistance to qualifying patients. These charity care programs can significantly reduce or even eliminate your medical bills based on your income level. Even if your income is too high for full charity care, you may qualify for partial discounts.
              </p>
              <ul>
                <li>Available at all non-profit hospitals</li>
                <li>Based on income and family size</li>
                <li>Can reduce bills by 50-100%</li>
                <li>Apply even after receiving bills</li>
              </ul>

              <h4 className="text-xl font-bold text-zinc-900">2. Bill Negotiation</h4>
              <p>
                Hospital bills are often negotiable. Many patients don&apos;t realize they can call the billing department and ask for a reduction. Healthcare providers often prefer to receive partial payment rather than send accounts to collections.
              </p>
              <ul>
                <li>Ask for itemized bills to identify errors</li>
                <li>Request cash-pay discounts (often 20-50% off)</li>
                <li>Propose a settlement amount</li>
                <li>Set up affordable payment plans</li>
              </ul>

              <h4 className="text-xl font-bold text-zinc-900">3. Payment Plans</h4>
              <p>
                Most healthcare providers offer interest-free payment plans that allow you to pay off your balance over time. These plans can make large bills manageable by breaking them into smaller monthly payments.
              </p>

              <h4 className="text-xl font-bold text-zinc-900">4. Medical Bill Advocates</h4>
              <p>
                Professional medical bill advocates and patient advocates can review your bills for errors, negotiate on your behalf, and help you apply for financial assistance programs. Their expertise can often result in significant savings.
              </p>

              <h4 className="text-xl font-bold text-zinc-900">5. Debt Consolidation</h4>
              <p>
                If you have multiple medical bills along with other debts, a consolidation loan might help you manage everything with one monthly payment. This can be especially helpful if your medical debt has already been sent to collections.
              </p>

              <div className="my-6 rounded-xl border border-blue-200 bg-blue-50 p-6 not-prose">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-blue-600" />
                  <div>
                    <h5 className="font-bold text-blue-900">Important Update on Medical Debt Reporting</h5>
                    <p className="mt-1 text-sm text-blue-800">
                      Recent changes have improved protections for consumers with medical debt. Medical debt under $500 is no longer reported to credit bureaus, paid medical collections are removed from credit reports, and unpaid medical debt has a one-year waiting period before it can be reported.
                    </p>
                  </div>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-zinc-900">Steps to Take If You Have Medical Debt</h3>
              <ol>
                <li><strong>Review your bills carefully</strong> - Request itemized bills and check for errors</li>
                <li><strong>Apply for financial assistance</strong> - Contact the hospital about charity care programs</li>
                <li><strong>Negotiate</strong> - Don&apos;t accept the first number; ask for discounts</li>
                <li><strong>Set up a payment plan</strong> - If you can&apos;t pay in full, arrange manageable payments</li>
                <li><strong>Seek professional help</strong> - Consider a medical bill advocate if bills are substantial</li>
              </ol>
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
            <h2 className="mb-6 text-3xl font-bold md:text-4xl">Need Help with Medical Bills?</h2>
            <p className="mx-auto mb-8 max-w-2xl text-lg opacity-90">
              Connect with specialists who understand medical debt and can help you explore your options. Free consultation, no obligation.
            </p>
            <Button variant="secondary" size="lg" className="h-14 px-10 text-lg" asChild>
              <Link href="/#get-started">Get Free Help Now</Link>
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
