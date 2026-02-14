import Link from "next/link";
import { ArrowLeft, Clock, User, Sun, Zap, DollarSign, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SolarVsTraditionalArticle() {
  return (
    <article className="py-16">
      <div className="container mx-auto px-4 md:px-8">
        <div className="mx-auto max-w-3xl">
          <Link href="/blog" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
            <ArrowLeft className="h-4 w-4" /> Back to Resources
          </Link>
          
          <header className="mb-12">
            <span className="mb-4 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
              Solar Energy
            </span>
            <h1 className="mb-6 text-4xl font-bold md:text-5xl">Solar vs Traditional Energy Costs in the US</h1>
            <div className="flex items-center gap-6 text-sm text-zinc-500">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                Wellness Blueprint Editorial Team
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                14 min read
              </div>
            </div>
          </header>

          <div className="prose prose-zinc max-w-none">
            <p className="lead text-xl text-zinc-600">
              Is going solar worth it? This comprehensive comparison breaks down the costs of solar energy versus traditional utility power in the United States, helping you understand the financial implications of making the switch.
            </p>

            <h2>The Cost of Traditional Energy</h2>
            <p>
              The average American household spends approximately $1,500 per year on electricity, though this varies significantly by region. Traditional utility rates have historically increased by 2-3% annually, meaning your energy costs are likely to rise over time.
            </p>

            <h3>Factors Affecting Your Electric Bill</h3>
            <ul>
              <li><strong>Location:</strong> Rates vary widely by state and utility company</li>
              <li><strong>Usage:</strong> Larger homes and more devices mean higher bills</li>
              <li><strong>Time of use:</strong> Some utilities charge more during peak hours</li>
              <li><strong>Rate increases:</strong> Utilities regularly raise rates</li>
            </ul>

            <h2>The Cost of Going Solar</h2>
            <p>
              The cost of residential solar has dropped dramatically over the past decade. A typical residential system ranges from $15,000 to $25,000 before incentives, depending on system size and your location.
            </p>

            <h3>Key Cost Factors</h3>
            <ul>
              <li><strong>System size:</strong> Measured in kilowatts (kW), sized to your usage</li>
              <li><strong>Equipment quality:</strong> Panel and inverter choices affect price and performance</li>
              <li><strong>Installation complexity:</strong> Roof type and condition impact costs</li>
              <li><strong>Local labor costs:</strong> Vary by market</li>
            </ul>

            <h2>Solar Incentives and Tax Credits</h2>
            <p>
              Federal and state incentives can significantly reduce the cost of going solar:
            </p>

            <div className="my-8 rounded-xl border bg-zinc-50 p-6">
              <h4 className="mb-4 flex items-center gap-2 font-bold text-zinc-900">
                <DollarSign className="h-5 w-5 text-green-600" /> Federal Investment Tax Credit (ITC)
              </h4>
              <p className="text-zinc-600">
                The federal solar tax credit allows you to deduct a percentage of your solar system cost from your federal taxes. This is one of the most significant incentives available to homeowners.
              </p>
            </div>

            <p>
              Many states offer additional incentives including:
            </p>
            <ul>
              <li>State tax credits</li>
              <li>Property tax exemptions</li>
              <li>Sales tax exemptions</li>
              <li>Net metering programs</li>
              <li>Solar renewable energy certificates (SRECs)</li>
            </ul>

            <h2>Comparing Long-Term Costs</h2>
            
            <div className="my-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border bg-white p-6 shadow-sm">
                <h4 className="mb-4 flex items-center gap-2 font-bold">
                  <Zap className="h-5 w-5 text-amber-500" /> Traditional Utility
                </h4>
                <ul className="space-y-2 text-sm text-zinc-600">
                  <li>Ongoing monthly payments</li>
                  <li>Subject to rate increases</li>
                  <li>No ownership or asset</li>
                  <li>No home value increase</li>
                  <li>$45,000+ over 25 years (typical)</li>
                </ul>
              </div>
              <div className="rounded-xl border border-green-200 bg-green-50 p-6">
                <h4 className="mb-4 flex items-center gap-2 font-bold text-green-800">
                  <Sun className="h-5 w-5" /> Solar Investment
                </h4>
                <ul className="space-y-2 text-sm text-green-700">
                  <li>Upfront or financed cost</li>
                  <li>Locked-in energy costs</li>
                  <li>You own the system</li>
                  <li>Increases home value</li>
                  <li>$20,000-35,000 total cost (typical)</li>
                </ul>
              </div>
            </div>

            <h2>Is Solar Right for You?</h2>
            <p>Solar makes the most financial sense when:</p>
            <ul>
              <li>You own your home</li>
              <li>Your roof is in good condition</li>
              <li>You have adequate sun exposure</li>
              <li>Your electricity rates are high</li>
              <li>You plan to stay in your home for several years</li>
            </ul>

            <h2>Getting Started</h2>
            <p>
              The best way to understand if solar makes sense for your specific situation is to get quotes from multiple installers. They can assess your roof, analyze your energy usage, and provide detailed projections of costs and savings.
            </p>
          </div>

          <div className="mt-16 rounded-2xl bg-zinc-50 p-8 text-center">
            <h3 className="mb-4 text-2xl font-bold">See What Solar Could Save You</h3>
            <p className="mb-6 text-zinc-600">Get free, no-obligation quotes from certified solar installers in your area.</p>
            <Button size="lg" className="h-14 px-10" asChild>
              <Link href="/#get-started">Get Solar Quotes</Link>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
