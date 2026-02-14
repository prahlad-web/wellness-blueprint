import { Metadata } from "next";
import Link from "next/link";
import { Building2, CheckCircle2, AlertCircle, ShieldCheck, TrendingDown, Users, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Business Debt Relief Solutions | Wellness Blueprint",
  description: "Struggling with business debt? Explore business debt relief options including restructuring, consolidation, negotiation, and SBA programs. Get expert help for your business.",
  keywords: "business debt relief, business debt consolidation, small business debt help, commercial debt relief, business debt restructuring",
  openGraph: {
    title: "Business Debt Relief Solutions | Wellness Blueprint",
    description: "Struggling with business debt? Explore business debt relief options including restructuring, consolidation, and negotiation.",
    type: "website",
  },
};

const faqs = [
  {
    q: "What types of business debt can be relieved?",
    a: "Business debt relief programs can address various types of debt including merchant cash advances, business credit cards, equipment financing, lines of credit, vendor accounts, and some SBA loans. The specific options available depend on your business structure, debt types, and financial situation."
  },
  {
    q: "Will business debt relief affect my personal credit?",
    a: "It depends on your business structure and whether you personally guaranteed the debts. Sole proprietors and those who signed personal guarantees may see personal credit impacts. LLCs and corporations with no personal guarantees generally keep business and personal credit separate, though this varies."
  },
  {
    q: "Can I negotiate business debt myself?",
    a: "Yes, you can attempt to negotiate directly with creditors. However, business debt negotiations can be complex, and creditors often have legal teams. Professional negotiators understand creditor psychology, have established relationships, and know what settlements are realistic for different debt types."
  },
  {
    q: "What is merchant cash advance debt relief?",
    a: "Merchant cash advances (MCAs) have become a significant source of business debt due to their high costs. MCA debt relief typically involves negotiating with the MCA company to reduce the payback amount or extend the term. This requires specialized knowledge as MCAs are structured differently than traditional loans."
  },
  {
    q: "Is business bankruptcy the only option for serious debt?",
    a: "No, bankruptcy is not the only option. Many businesses resolve debt through negotiation, restructuring, or consolidation without filing bankruptcy. Chapter 11 reorganization or Subchapter V for small businesses are options, but should generally be considered after exploring other alternatives."
  },
];

export default function BusinessDebtPage() {
  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden py-20 lg:py-28">
        <div className="absolute inset-0 -z-20 bg-gradient-to-br from-slate-50 via-white to-indigo-50/30" />
        <div className="absolute -top-40 -right-40 -z-10 h-[500px] w-[500px] rounded-full bg-primary/5 blur-3xl" />
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <span className="mb-4 inline-block text-sm font-bold uppercase tracking-widest text-primary">Debt Relief Services</span>
            <h1 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">Business Debt Relief Solutions</h1>
            <p className="mx-auto mb-8 max-w-2xl text-xl text-zinc-600">
              Business debt can threaten your company&apos;s future and your personal finances. Whether you&apos;re dealing with merchant cash advances, credit lines, or vendor debt, solutions exist to help your business survive and thrive.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="h-14 px-8 text-lg shadow-lg shadow-primary/20" asChild>
                <Link href="/#get-started">Get Business Debt Help</Link>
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
              { icon: Building2, title: "Save Your Business", desc: "Keep your business operating while resolving debt" },
              { icon: TrendingDown, title: "Reduce Payments", desc: "Lower monthly obligations to improve cash flow" },
              { icon: FileText, title: "Expert Negotiation", desc: "Specialists negotiate with creditors on your behalf" },
              { icon: ShieldCheck, title: "Protect Assets", desc: "Strategies to protect business and personal assets" },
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
            <h2 className="mb-8 text-3xl font-bold">Understanding Business Debt Challenges</h2>
            <div className="prose prose-lg max-w-none text-zinc-600">
              <p>
                Running a business comes with financial risks. Economic downturns, unexpected expenses, slow seasons, or rapid growth can all lead to debt accumulation. When cash flow can&apos;t keep up with debt payments, it&apos;s time to explore your options.
              </p>
              <p>
                Business debt is often more complex than personal debt. You may have multiple types of financing, personal guarantees, and various creditors with different priorities. Understanding these complexities is crucial to finding the right solution.
              </p>

              <h3 className="text-2xl font-bold text-zinc-900">Business Debt Relief Options</h3>
              
              <h4 className="text-xl font-bold text-zinc-900">1. Business Debt Negotiation</h4>
              <p>
                Professional negotiators can work with your creditors to reduce balances, lower interest rates, or establish more manageable payment terms. This approach can help you avoid bankruptcy while significantly reducing your debt burden.
              </p>
              <ul>
                <li>Negotiate reduced payoff amounts</li>
                <li>Lower interest rates on existing debt</li>
                <li>Extended payment terms</li>
                <li>Stop aggressive collection activities</li>
              </ul>

              <h4 className="text-xl font-bold text-zinc-900">2. Business Debt Consolidation</h4>
              <p>
                Consolidating multiple business debts into a single loan can simplify your finances and potentially reduce overall costs. This works best for businesses with decent credit and steady revenue.
              </p>
              <ul>
                <li>One monthly payment instead of many</li>
                <li>Potentially lower overall interest rate</li>
                <li>Improved cash flow management</li>
                <li>Clear payoff timeline</li>
              </ul>

              <h4 className="text-xl font-bold text-zinc-900">3. Merchant Cash Advance Relief</h4>
              <p>
                MCAs can be particularly burdensome due to their high factor rates and daily/weekly payment structure. Specialized MCA relief programs can help negotiate better terms or consolidate MCA debt into more manageable financing.
              </p>
              
              <div className="my-6 rounded-xl border border-amber-200 bg-amber-50 p-6 not-prose">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 shrink-0 text-amber-600" />
                  <div>
                    <h5 className="font-bold text-amber-900">About Merchant Cash Advances</h5>
                    <p className="mt-1 text-sm text-amber-800">
                      MCAs are not technically loans but purchases of future receivables. This structure means different legal considerations apply. Work with professionals experienced specifically in MCA debt if this is your primary concern.
                    </p>
                  </div>
                </div>
              </div>

              <h4 className="text-xl font-bold text-zinc-900">4. Business Restructuring</h4>
              <p>
                Sometimes the best path forward involves restructuring your business operations alongside debt resolution. This might include:
              </p>
              <ul>
                <li>Renegotiating vendor contracts</li>
                <li>Reducing overhead costs</li>
                <li>Pivoting business model</li>
                <li>Asset restructuring</li>
              </ul>

              <h4 className="text-xl font-bold text-zinc-900">5. Chapter 11 & Subchapter V Bankruptcy</h4>
              <p>
                For businesses that can&apos;t resolve debt through other means, bankruptcy reorganization allows you to continue operating while restructuring debt. Subchapter V provides a streamlined process for small businesses.
              </p>

              <h3 className="text-2xl font-bold text-zinc-900">Protecting Personal Assets</h3>
              <p>
                Many business owners have personal liability for business debts through guarantees. A comprehensive debt relief strategy should consider:
              </p>
              <ul>
                <li>Which debts have personal guarantees</li>
                <li>Your business structure (LLC, Corp, Sole Prop)</li>
                <li>State laws regarding business debt and personal liability</li>
                <li>Timing of any asset transfers (avoiding fraudulent transfer issues)</li>
              </ul>

              <h3 className="text-2xl font-bold text-zinc-900">When to Seek Help</h3>
              <p>
                Don&apos;t wait until you&apos;re in crisis. Consider seeking business debt relief if:
              </p>
              <ul>
                <li>Cash flow consistently doesn&apos;t cover debt payments</li>
                <li>You&apos;re taking on new debt to pay existing debt</li>
                <li>Creditors are becoming aggressive</li>
                <li>You&apos;re missing payroll or vendor payments</li>
                <li>Your business debt is affecting personal finances</li>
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

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-4xl rounded-3xl bg-gradient-to-br from-primary to-blue-700 p-12 text-center text-white shadow-2xl md:p-16">
            <h2 className="mb-6 text-3xl font-bold md:text-4xl">Get Expert Help for Your Business</h2>
            <p className="mx-auto mb-8 max-w-2xl text-lg opacity-90">
              Connect with business debt specialists who understand the unique challenges facing business owners. Confidential consultation, actionable solutions.
            </p>
            <Button variant="secondary" size="lg" className="h-14 px-10 text-lg" asChild>
              <Link href="/#get-started">Get Business Debt Help</Link>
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
