import Link from "next/link";
import { ArrowLeft, Clock, User, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DebtConsolidationGuideArticle() {
  return (
    <article className="py-16">
      <div className="container mx-auto px-4 md:px-8">
        <div className="mx-auto max-w-3xl">
          <Link href="/blog" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
            <ArrowLeft className="h-4 w-4" /> Back to Resources
          </Link>
          
          <header className="mb-12">
            <span className="mb-4 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
              Debt Relief
            </span>
            <h1 className="mb-6 text-4xl font-bold md:text-5xl">Is Debt Consolidation Right for You?</h1>
            <div className="flex items-center gap-6 text-sm text-zinc-500">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                Wellness Blueprint Editorial Team
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                12 min read
              </div>
            </div>
          </header>

          <div className="prose prose-zinc max-w-none">
            <p className="lead text-xl text-zinc-600">
              Debt consolidation is one of the most common approaches to managing multiple debts. But is it the right choice for your situation? This guide helps you understand how debt consolidation works and whether it could benefit you.
            </p>

            <h2>What is Debt Consolidation?</h2>
            <p>
              Debt consolidation is the process of combining multiple debts into a single loan or payment. The goal is to simplify your finances and potentially secure better terms, such as a lower interest rate or more manageable monthly payment.
            </p>

            <h2>Types of Debt Consolidation</h2>
            
            <h3>Personal Loans</h3>
            <p>
              A debt consolidation loan is a personal loan used to pay off multiple debts. You then make a single monthly payment to the new lender. These loans typically have fixed interest rates and set repayment terms.
            </p>

            <h3>Balance Transfer Credit Cards</h3>
            <p>
              Some credit cards offer promotional 0% APR periods for balance transfers. You can transfer existing credit card debt to the new card and pay it off during the promotional period without accruing interest.
            </p>

            <h3>Home Equity Loans or Lines of Credit</h3>
            <p>
              Homeowners may be able to use their home equity to consolidate debt. These options often offer lower interest rates but put your home at risk if you can&apos;t make payments.
            </p>

            <h2>Pros and Cons of Debt Consolidation</h2>
            
            <div className="my-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-green-200 bg-green-50 p-6">
                <h4 className="mb-4 flex items-center gap-2 font-bold text-green-800">
                  <CheckCircle2 className="h-5 w-5" /> Potential Benefits
                </h4>
                <ul className="space-y-2 text-sm text-green-700">
                  <li>Simplified finances with one payment</li>
                  <li>Potentially lower interest rate</li>
                  <li>Fixed repayment schedule</li>
                  <li>May improve credit score over time</li>
                  <li>Clear debt-free date</li>
                </ul>
              </div>
              <div className="rounded-xl border border-red-200 bg-red-50 p-6">
                <h4 className="mb-4 flex items-center gap-2 font-bold text-red-800">
                  <XCircle className="h-5 w-5" /> Potential Drawbacks
                </h4>
                <ul className="space-y-2 text-sm text-red-700">
                  <li>May extend repayment period</li>
                  <li>Could pay more interest over time</li>
                  <li>Requires good credit for best rates</li>
                  <li>Doesn&apos;t address spending habits</li>
                  <li>Risk of accumulating new debt</li>
                </ul>
              </div>
            </div>

            <h2>When Debt Consolidation Makes Sense</h2>
            <p>Debt consolidation may be a good option if:</p>
            <ul>
              <li>You have multiple high-interest debts</li>
              <li>Your credit score qualifies you for a lower rate</li>
              <li>You can commit to not accumulating new debt</li>
              <li>You want a clear payoff timeline</li>
              <li>Your total debt is manageable relative to your income</li>
            </ul>

            <h2>When to Consider Other Options</h2>
            <p>Debt consolidation may not be the best choice if:</p>
            <ul>
              <li>Your debt is too high relative to your income</li>
              <li>You can&apos;t qualify for a lower interest rate</li>
              <li>You&apos;re likely to continue accumulating debt</li>
              <li>You&apos;re facing serious financial hardship</li>
            </ul>

            <h2>Questions to Ask Before Consolidating</h2>
            <ol>
              <li>What interest rate can I qualify for?</li>
              <li>What will my monthly payment be?</li>
              <li>How long will it take to pay off the loan?</li>
              <li>What fees are involved?</li>
              <li>Will I pay more or less in total interest?</li>
              <li>Can I afford the monthly payment comfortably?</li>
            </ol>

            <h2>Making Your Decision</h2>
            <p>
              The best way to determine if debt consolidation is right for you is to carefully analyze your financial situation and compare your options. Consider speaking with a financial professional who can review your specific circumstances.
            </p>
          </div>

          <div className="mt-16 rounded-2xl bg-zinc-50 p-8 text-center">
            <h3 className="mb-4 text-2xl font-bold">Explore Your Consolidation Options</h3>
            <p className="mb-6 text-zinc-600">Get matched with lenders who can provide personalized quotes for your situation.</p>
            <Button size="lg" className="h-14 px-10" asChild>
              <Link href="/#get-started">Check Your Options</Link>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
