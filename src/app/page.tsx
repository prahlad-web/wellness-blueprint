import { Metadata } from "next";
import Link from "next/link";
import { 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  Star, 
  Clock, 
  Users, 
  Building2,
  TrendingUp,
  Award,
  Zap,
  Home as HomeIcon,
  Wrench,
  ThermometerSun,
  Phone,
  FileText,
  BadgeCheck,
  Lock,
  HeartPulse,
  Scale,
  Wallet,
  Sparkles,
  User
} from "lucide-react";
import { LeadForm } from "@/components/LeadForm";
import { Button } from "@/components/ui/button";
import { TrustBar } from "@/components/TrustBar";

export const metadata: Metadata = {
  title: "Compare Debt Relief & Home Services | Wellness Blueprint",
  description: "Compare top-rated debt relief programs and home service providers. Free, no-obligation quotes for debt consolidation, solar installation, roofing, HVAC, and more. Trusted by US consumers.",
  openGraph: {
    title: "Compare Debt Relief & Home Services | Wellness Blueprint",
    description: "Get free quotes from verified debt relief and home service professionals. No obligation. Secure and confidential.",
    url: "https://wellnessblueprint.com",
  },
  alternates: {
    canonical: "https://wellnessblueprint.com",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How does debt consolidation work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Debt consolidation combines multiple debts into a single loan, typically at a lower interest rate. Instead of juggling several payments each month, you make one payment. This can help reduce the total interest you pay and make budgeting simpler.",
      },
    },
    {
      "@type": "Question",
      name: "Are the home service quotes really free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Wellness Blueprint connects you with local service professionals who provide no-obligation quotes at no cost to you. You only pay if you decide to hire a contractor for your project.",
      },
    },
    {
      "@type": "Question",
      name: "How does Wellness Blueprint verify its partners?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We work with a network of professionals who meet industry licensing and insurance standards. We encourage consumers to conduct their own research and request references before committing to any service provider.",
      },
    },
    {
      "@type": "Question",
      name: "Will checking my options affect my credit score?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Our initial matching process does not involve a hard credit inquiry and will not impact your credit score. If you choose to proceed with a specific program, the provider may request a credit check with your permission.",
      },
    },
  ],
};

const servicesOfferedSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: [
    {
      "@type": "Service",
      position: 1,
      name: "Debt Consolidation",
      description: "Combine multiple debts into one manageable monthly payment with potentially lower interest rates.",
      provider: { "@type": "Organization", name: "Wellness Blueprint" },
    },
    {
      "@type": "Service",
      position: 2,
      name: "Credit Card Debt Relief",
      description: "Programs designed to help reduce interest rates and pay down credit card balances faster.",
      provider: { "@type": "Organization", name: "Wellness Blueprint" },
    },
    {
      "@type": "Service",
      position: 3,
      name: "Solar Installation",
      description: "Professional solar panel installation to lower energy costs and increase property value.",
      provider: { "@type": "Organization", name: "Wellness Blueprint" },
    },
    {
      "@type": "Service",
      position: 4,
      name: "Roofing Services",
      description: "Connect with licensed roofing contractors for inspections, repairs, or full replacements.",
      provider: { "@type": "Organization", name: "Wellness Blueprint" },
    },
    {
      "@type": "Service",
      position: 5,
      name: "HVAC Services",
      description: "Heating and cooling installation, repair, and seasonal maintenance from certified technicians.",
      provider: { "@type": "Organization", name: "Wellness Blueprint" },
    },
    {
      "@type": "Service",
      position: 6,
      name: "Plumbing Services",
      description: "Licensed plumbers for residential repairs, installations, and emergency callouts.",
      provider: { "@type": "Organization", name: "Wellness Blueprint" },
    },
  ],
};

const stats = [
  { label: "Consumers Served", value: "25,000+", icon: Users },
  { label: "Verified Providers", value: "1,200+", icon: Building2 },
  { label: "Satisfaction Rate", value: "98%", icon: TrendingUp },
  { label: "Average Rating", value: "4.9/5", icon: Star },
];

const services = [
  {
    title: "Debt Consolidation",
    description: "Combine multiple high-interest debts into one payment at a potentially lower rate. Simplify your finances and work toward becoming debt-free.",
    href: "/services/debt-relief/consolidation",
    icon: ShieldCheck,
    gradient: "from-blue-500/10 to-indigo-500/10",
  },
  {
    title: "Credit Card Debt Relief",
    description: "Explore programs that may help reduce your credit card interest rates and create a structured plan to pay down balances.",
    href: "/services/debt-relief/credit-card",
    icon: Award,
    gradient: "from-emerald-500/10 to-teal-500/10",
  },
  {
    title: "Solar Installation",
    description: "Compare quotes from certified solar installers in your area. Lower your utility bills and take advantage of available tax incentives.",
    href: "/services/home-services/solar",
    icon: Zap,
    gradient: "from-amber-500/10 to-orange-500/10",
  },
  {
    title: "Roofing Services",
    description: "Get matched with licensed, insured roofing contractors near you for inspections, repairs, or full replacements.",
    href: "/services/home-services/roofing",
    icon: HomeIcon,
    gradient: "from-rose-500/10 to-pink-500/10",
  },
  {
    title: "Plumbing Services",
    description: "Connect with licensed plumbers for everything from routine maintenance to emergency repairs at your home.",
    href: "/services/home-services/plumbing",
    icon: Wrench,
    gradient: "from-cyan-500/10 to-sky-500/10",
  },
  {
    title: "HVAC Services",
    description: "Find qualified heating and cooling specialists for installation, seasonal tune-ups, and urgent repair needs.",
    href: "/services/home-services/hvac",
    icon: ThermometerSun,
    gradient: "from-violet-500/10 to-purple-500/10",
  },
  {
    title: "Weight Loss",
    description: "Programs and coaching to achieve sustainable weight loss and long-term results.",
    href: "/services/health/weight-loss",
    icon: Scale,
    gradient: "from-fuchsia-500/10 to-pink-500/10",
  },
  {
    title: "Weight Gain",
    description: "Structured planning to build healthy weight and muscle safely and effectively.",
    href: "/services/health/weight-gain",
    icon: Scale,
    gradient: "from-indigo-500/10 to-blue-500/10",
  },
  {
    title: "Health Insurance",
    description: "Compare plans and find coverage that fits your budget and health needs.",
    href: "/services/health/health-insurance",
    icon: HeartPulse,
    gradient: "from-red-500/10 to-rose-500/10",
  },
  {
    title: "Financial Planning",
    description: "Budgeting and planning support for health-related expenses and goals.",
    href: "/services/health/financial-planning",
    icon: Wallet,
    gradient: "from-emerald-500/10 to-green-500/10",
  },
  {
    title: "Lifestyle Improvement",
    description: "Habits and coaching to improve daily routines and overall wellness.",
    href: "/services/health/lifestyle-improvement",
    icon: Sparkles,
    gradient: "from-amber-500/10 to-yellow-500/10",
  },
  {
    title: "Self Improvement",
    description: "Personal development resources to help you reach your wellness goals.",
    href: "/services/health/self-improvement",
    icon: User,
    gradient: "from-sky-500/10 to-cyan-500/10",
  },
];

const steps = [
  {
    title: "Request a Quote",
    description: "Complete a short form with some basic details about the service you need. It takes under two minutes.",
    icon: Clock,
  },
  {
    title: "Compare Providers",
    description: "We match you with professionals in your area. Review their qualifications and compare your options.",
    icon: CheckCircle2,
  },
  {
    title: "Choose & Save",
    description: "Select the provider that fits your budget and goals. There is never any obligation to proceed.",
    icon: TrendingUp,
  },
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesOfferedSchema) }}
      />

      <div className="flex flex-col">
        {/* Hero Section */}
        <section id="get-started" className="relative overflow-hidden py-12 md:py-20 lg:py-32">
          <div className="absolute inset-0 -z-20 bg-gradient-to-br from-slate-50 via-white to-blue-50/50" />
          <div className="absolute -top-40 -right-40 -z-10 h-[600px] w-[600px] rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 -z-10 h-[500px] w-[500px] rounded-full bg-accent/10 blur-3xl" />
          
          <div className="container relative z-10 mx-auto px-4 md:px-8">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
              <div className="space-y-6 text-center md:space-y-8 md:text-left">
                <div className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/20 bg-white px-3 py-1.5 text-xs font-bold text-primary shadow-sm md:justify-start md:px-4 md:py-2 md:text-sm">
                  <Lock className="h-3.5 w-3.5 md:h-4 md:w-4" />
                  Secure &amp; Confidential
                </div>
                <h1 className="text-3xl font-bold leading-tight tracking-tight text-zinc-900 sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
                  Compare Debt Relief &amp;{" "}
                  <span className="bg-gradient-to-r from-primary via-primary to-blue-700 bg-clip-text text-transparent">Home Service</span>{" "}
                  Providers
                </h1>
                <p className="mx-auto max-w-lg text-base leading-relaxed text-zinc-600 md:mx-0 md:text-lg lg:text-xl">
                  Wellness Blueprint connects you with verified professionals for debt consolidation, solar installation, roofing, HVAC, and more. Get free, no-obligation quotes in minutes.
                </p>
                <div className="flex flex-wrap justify-center gap-4 md:justify-start md:gap-6">
                  {[
                    "No Hidden Fees",
                    "No Obligation",
                    "Trusted by Thousands"
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-xs font-semibold text-zinc-800 md:text-sm"
                    >
                      <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-100">
                        <CheckCircle2 className="h-3 w-3 text-green-600 md:h-3.5 md:w-3.5" />
                      </div>
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-br from-primary/20 via-transparent to-accent/20 blur-2xl" />
                <LeadForm />
              </div>
            </div>
          </div>
        </section>

        <TrustBar />

        {/* Stats */}
        <section className="relative border-y bg-white py-10 md:py-16">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-4 md:gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="group relative text-center">
                  <div className="mb-2 flex justify-center md:mb-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all group-hover:scale-110 md:h-12 md:w-12">
                      <stat.icon className="h-5 w-5 md:h-6 md:w-6" />
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-zinc-900 md:text-4xl">{stat.value}</div>
                  <div className="mt-1 text-xs font-medium text-zinc-500 md:text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="relative py-16 md:py-28">
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white via-zinc-50/50 to-white" />
          <div className="container mx-auto px-4 md:px-8">
            <div className="mb-12 text-center md:mb-20">
              <span className="mb-3 inline-block text-xs font-bold uppercase tracking-widest text-primary md:mb-4 md:text-sm">What We Offer</span>
              <h2 className="text-2xl font-bold text-zinc-900 sm:text-3xl md:text-4xl lg:text-5xl">Our Professional Services</h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm text-zinc-600 md:mt-6 md:text-lg">Compare providers for financial relief and home improvement projects across the United States.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
              {services.map((service) => (
                <Link 
                  key={service.title}
                  href={service.href}
                  className={`group relative block h-full overflow-hidden rounded-2xl border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 md:p-8`}
                >
                  <div className={`absolute inset-0 -z-10 bg-gradient-to-br ${service.gradient} opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:shadow-lg group-hover:shadow-primary/30 md:mb-6 md:h-14 md:w-14">
                    <service.icon className="h-6 w-6 md:h-7 md:w-7" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-zinc-900 md:mb-3 md:text-xl">{service.title}</h3>
                  <p className="mb-4 text-sm leading-relaxed text-zinc-500 md:mb-6 md:text-base">{service.description}</p>
                  <div className="flex items-center gap-2 text-sm font-bold text-primary">
                    Learn More <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-2" />
                  </div>
                </Link>
              ))}
            </div>
            <div className="mt-8 text-center md:mt-12">
              <Button size="lg" variant="outline" className="h-12 px-8 md:h-14 md:px-10" asChild>
                <Link href="#get-started">Get Your Free Quote</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Why Wellness Blueprint */}
        <section className="py-16 bg-zinc-50 md:py-28">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
              <div className="space-y-6 md:space-y-8">
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary md:text-sm">Why Wellness Blueprint</span>
                <h2 className="text-2xl font-bold text-zinc-900 sm:text-3xl md:text-4xl lg:text-5xl">
                  A Smarter Way to Find Financial Relief and Home Services
                </h2>
                <p className="text-base text-zinc-600 leading-relaxed md:text-lg">
                  Choosing a debt relief program or hiring a contractor for a major home project are both high-stakes decisions. Wellness Blueprint was built to make those decisions easier. We provide a single platform where US consumers can compare qualified professionals, read educational content, and request free quotes without pressure.
                </p>
                <p className="text-base text-zinc-600 leading-relaxed md:text-lg">
                  Every provider in our network meets baseline licensing and insurance requirements. We do not make guarantees about outcomes because every situation is different, but we do make it simpler to find the right fit for your needs and budget.
                </p>
                <div className="grid grid-cols-2 gap-4 md:gap-6">
                  {[
                    { icon: BadgeCheck, label: "Verified Providers" },
                    { icon: Phone, label: "Responsive Support" },
                    { icon: FileText, label: "Free Consultations" },
                    { icon: ShieldCheck, label: "Secure & Private" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 md:h-10 md:w-10">
                        <item.icon className="h-4 w-4 text-primary md:h-5 md:w-5" />
                      </div>
                      <span className="text-sm font-medium text-zinc-800 md:text-base">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid gap-4 md:gap-6">
                <div className="rounded-2xl border bg-white p-6 shadow-sm md:p-8">
                  <h3 className="mb-3 text-lg font-bold text-zinc-900 md:mb-4 md:text-xl">For Debt Relief</h3>
                  <p className="mb-3 text-sm text-zinc-600 md:mb-4 md:text-base">
                    Our debt relief partners help Americans explore options like consolidation, settlement, and structured repayment. Individual results vary, but many consumers find these programs helpful in reducing monthly payments and total balances over time.
                  </p>
                  <ul className="space-y-2">
                    {["Credit card debt relief", "Personal loan consolidation", "Medical debt assistance", "Payday loan alternatives"].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs text-zinc-600 md:text-sm">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-green-500" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border bg-white p-6 shadow-sm md:p-8">
                  <h3 className="mb-3 text-lg font-bold text-zinc-900 md:mb-4 md:text-xl">For Home Services</h3>
                  <p className="mb-3 text-sm text-zinc-600 md:mb-4 md:text-base">
                    Major home projects demand careful planning and qualified professionals. Our network includes licensed contractors across solar, roofing, HVAC, plumbing, and electrical who provide transparent quotes and stand behind their work.
                  </p>
                  <ul className="space-y-2">
                    {["Solar panel installation", "Roof repair & replacement", "HVAC system upgrades", "Plumbing & electrical"].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs text-zinc-600 md:text-sm">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-green-500" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="relative overflow-hidden bg-zinc-900 py-16 text-white md:py-28">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-zinc-900 to-zinc-900" />
          <div className="container mx-auto px-4 md:px-8">
            <div className="mb-12 text-center md:mb-20">
              <span className="mb-3 inline-block text-xs font-bold uppercase tracking-widest text-accent md:mb-4 md:text-sm">Simple Process</span>
              <h2 className="text-2xl font-bold sm:text-3xl md:text-4xl lg:text-5xl">How It Works</h2>
              <p className="mt-4 text-sm text-zinc-400 md:mt-6 md:text-lg">Three straightforward steps to get connected with the right provider.</p>
            </div>
            <div className="grid gap-8 md:grid-cols-3 md:gap-12">
              {steps.map((step, idx) => (
                <div key={step.title} className="group relative text-center">
                  <div className="mb-6 flex justify-center md:mb-10">
                    <div className="relative">
                      <div className="absolute inset-0 rounded-full bg-primary/50 blur-xl transition-all group-hover:bg-primary/70" />
                      <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary to-blue-700 text-white shadow-2xl shadow-primary/30 transition-transform group-hover:scale-105 md:h-24 md:w-24">
                        <step.icon className="h-8 w-8 md:h-10 md:w-10" />
                      </div>
                      <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-accent text-xs font-bold text-zinc-900 shadow-lg md:-right-3 md:-top-3 md:h-10 md:w-10 md:text-sm">
                        0{idx + 1}
                      </span>
                    </div>
                  </div>
                  <h3 className="mb-3 text-xl font-bold md:mb-4 md:text-2xl">{step.title}</h3>
                  <p className="text-sm text-zinc-400 md:text-base">{step.description}</p>
                </div>
              ))}
            </div>
            <div className="mt-12 text-center md:mt-20">
              <Button size="lg" className="h-14 px-10 text-base shadow-xl shadow-primary/30 transition-all hover:shadow-2xl hover:shadow-primary/40 md:h-16 md:px-12 md:text-lg" asChild>
                <Link href="#get-started">Start Your Free Quote</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Blog Section 1: How Debt Relief Works */}
        <section className="py-16 bg-white md:py-28">
          <div className="container mx-auto px-4 md:px-8">
            <div className="mx-auto max-w-4xl">
              <span className="mb-3 inline-block text-xs font-bold uppercase tracking-widest text-primary md:mb-4 md:text-sm">Resources</span>
              <h2 className="mb-6 text-2xl font-bold text-zinc-900 sm:text-3xl md:mb-8 md:text-4xl">How Debt Relief Works in the US</h2>
              
              <div className="prose prose-zinc max-w-none">
                <p className="text-base leading-relaxed text-zinc-600 md:text-lg">
                  Debt relief is a broad term that covers several different strategies for managing and reducing what you owe. If you are carrying balances on credit cards, personal loans, medical bills, or other unsecured debts, understanding how each approach works is the first step toward regaining control of your finances.
                </p>

                <h3 className="mt-8 text-xl font-bold text-zinc-900 md:mt-10 md:text-2xl">Debt Consolidation</h3>
                <p className="mt-3 text-base leading-relaxed text-zinc-600 md:text-lg">
                  Debt consolidation involves taking out a single new loan to pay off multiple existing debts. The goal is to secure a lower overall interest rate, which can reduce the total amount you pay over time. You also simplify your finances by replacing several monthly payments with one. Common consolidation vehicles include personal loans from banks or credit unions, balance transfer credit cards with introductory 0% APR offers, and home equity loans or lines of credit.
                </p>
                <p className="mt-3 text-base leading-relaxed text-zinc-600 md:text-lg">
                  Consolidation works best when you qualify for a rate that is meaningfully lower than what you are currently paying. It does not reduce the principal you owe, so discipline with the new payment schedule is essential. Missing payments on a consolidation loan can result in fees and credit score damage, just like with any other loan.
                </p>

                <h3 className="mt-8 text-xl font-bold text-zinc-900 md:mt-10 md:text-2xl">Debt Settlement</h3>
                <p className="mt-3 text-base leading-relaxed text-zinc-600 md:text-lg">
                  Debt settlement involves negotiating with creditors to accept a lump-sum payment that is less than the full amount owed. Settlement companies typically ask you to stop making payments to creditors and instead deposit money into a dedicated account. Once enough has accumulated, they negotiate on your behalf. This approach can reduce your total debt, but it carries significant risks: your credit score will likely drop during the process, creditors may pursue legal action, and forgiven debt may be considered taxable income by the IRS.
                </p>

                <h3 className="mt-8 text-xl font-bold text-zinc-900 md:mt-10 md:text-2xl">Credit Counseling and Debt Management Plans</h3>
                <p className="mt-3 text-base leading-relaxed text-zinc-600 md:text-lg">
                  Nonprofit credit counseling agencies offer debt management plans (DMPs) that consolidate your payments through the agency. They negotiate lower interest rates with your creditors and you make a single monthly payment to the agency, which then distributes funds to your creditors. DMPs typically take three to five years to complete and require you to close the credit accounts included in the plan.
                </p>
              </div>

              <div className="mt-8 md:mt-10">
                <Button size="lg" className="h-12 w-full px-8 sm:w-auto md:h-14 md:px-10" asChild>
                  <Link href="#get-started">Explore Your Debt Relief Options</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Blog Section 2: Choosing a Home Service Provider */}
        <section className="py-16 bg-zinc-50 md:py-28">
          <div className="container mx-auto px-4 md:px-8">
            <div className="mx-auto max-w-4xl">
              <h2 className="mb-6 text-2xl font-bold text-zinc-900 sm:text-3xl md:mb-8 md:text-4xl">How to Choose the Right Home Service Provider</h2>
              
              <div className="prose prose-zinc max-w-none">
                <p className="text-base leading-relaxed text-zinc-600 md:text-lg">
                  Whether you are planning a solar panel installation, replacing your roof, upgrading your HVAC system, or addressing a plumbing issue, the contractor you hire will determine the quality of the outcome and the value you receive. Choosing the wrong provider can lead to cost overruns, substandard work, and lingering headaches. Here is a practical framework for making a well-informed decision.
                </p>

                <h3 className="mt-8 text-xl font-bold text-zinc-900 md:mt-10 md:text-2xl">Verify Licensing and Insurance</h3>
                <p className="mt-3 text-base leading-relaxed text-zinc-600 md:text-lg">
                  Every state has licensing requirements for contractors, and these vary by trade and project scope. Before hiring anyone, confirm that they hold the appropriate license for your specific project and that it is current. Ask for proof of both general liability insurance and workers&apos; compensation coverage. If a contractor cannot or will not provide this documentation, move on. Working with an unlicensed or uninsured contractor puts you at financial risk if something goes wrong during the project.
                </p>

                <h3 className="mt-8 text-xl font-bold text-zinc-900 md:mt-10 md:text-2xl">Get Multiple Written Estimates</h3>
                <p className="mt-3 text-base leading-relaxed text-zinc-600 md:text-lg">
                  Request detailed written estimates from at least three contractors. A thorough estimate should itemize labor, materials, permits, and any other costs. Be cautious of bids that are significantly lower than others because they may indicate corners being cut on materials or labor. Conversely, the most expensive quote is not automatically the best. Compare the scope of work described in each estimate to understand what you are actually getting for the price.
                </p>

                <h3 className="mt-8 text-xl font-bold text-zinc-900 md:mt-10 md:text-2xl">Check References and Reviews</h3>
                <p className="mt-3 text-base leading-relaxed text-zinc-600 md:text-lg">
                  Ask each contractor for references from recent projects similar to yours, and actually call those references. Online reviews on platforms like Google, the Better Business Bureau, and industry-specific sites can also provide useful context. Look for patterns in reviews rather than fixating on individual complaints. A contractor with hundreds of positive reviews and a handful of negative ones is likely more reliable than one with only a few glowing testimonials.
                </p>
              </div>

              <div className="mt-8 md:mt-10">
                <Button size="lg" className="h-12 w-full px-8 sm:w-auto md:h-14 md:px-10" asChild>
                  <Link href="#get-started">Get Matched with Local Providers</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Blog Section 3: Consolidation vs Settlement */}
        <section className="py-16 bg-white md:py-28">
          <div className="container mx-auto px-4 md:px-8">
            <div className="mx-auto max-w-4xl">
              <h2 className="mb-6 text-2xl font-bold text-zinc-900 sm:text-3xl md:mb-8 md:text-4xl">Debt Consolidation vs. Debt Settlement: Key Differences</h2>
              
              <div className="prose prose-zinc max-w-none">
                <p className="text-base leading-relaxed text-zinc-600 md:text-lg">
                  Two of the most commonly discussed debt relief strategies are consolidation and settlement. While both aim to help you manage overwhelming debt, they work very differently, carry different risks, and are suited to different financial situations. Understanding the distinction is important before committing to either path.
                </p>

                <h3 className="mt-8 text-xl font-bold text-zinc-900 md:mt-10 md:text-2xl">How They Compare</h3>
                <p className="mt-3 text-base leading-relaxed text-zinc-600 md:text-lg">
                  Debt consolidation replaces multiple debts with a single loan. You still repay the full principal amount, but ideally at a lower interest rate. Your credit score may actually improve over time if you make consistent payments. Debt settlement, on the other hand, aims to reduce the total amount owed by negotiating with creditors to accept less than the full balance. This typically damages your credit score during the negotiation period and can take two to four years.
                </p>

                <h3 className="mt-8 text-xl font-bold text-zinc-900 md:mt-10 md:text-2xl">When Consolidation Makes Sense</h3>
                <p className="mt-3 text-base leading-relaxed text-zinc-600 md:text-lg">
                  Consolidation is generally a good option if you have a steady income, your credit score is fair or better, and you are able to make monthly payments but want to reduce interest costs and simplify your bills. It is a more conservative approach that does not require you to stop paying creditors or risk legal action. Common tools include personal consolidation loans, balance transfer cards, and in some cases, home equity products.
                </p>

                <h3 className="mt-8 text-xl font-bold text-zinc-900 md:mt-10 md:text-2xl">When Settlement May Be Considered</h3>
                <p className="mt-3 text-base leading-relaxed text-zinc-600 md:text-lg">
                  Settlement is typically explored by consumers who are already behind on payments, facing potential collections, or dealing with debt levels that they cannot realistically repay in full. It is a more aggressive strategy with more downsides, including credit damage, potential tax liability on forgiven debt, and the possibility that not all creditors will agree to settle. Anyone considering settlement should understand these risks thoroughly and may benefit from consulting with a financial advisor or attorney.
                </p>

                <p className="mt-6 text-base leading-relaxed text-zinc-600 md:text-lg">
                  Neither consolidation nor settlement is inherently better than the other. The right choice depends on your income, credit profile, total debt, and personal circumstances. Wellness Blueprint can help you explore both options by connecting you with qualified professionals who specialize in each approach.
                </p>
              </div>

              <div className="mt-8 md:mt-10">
                <Button size="lg" className="h-12 w-full px-8 sm:w-auto md:h-14 md:px-10" asChild>
                  <Link href="#get-started">Compare Your Options Now</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="relative py-16 bg-zinc-50 md:py-28">
          <div className="container mx-auto px-4 md:px-8">
            <div className="mx-auto max-w-3xl">
              <div className="mb-10 text-center md:mb-16">
                <span className="mb-3 inline-block text-xs font-bold uppercase tracking-widest text-primary md:mb-4 md:text-sm">Got Questions?</span>
                <h2 className="text-2xl font-bold sm:text-3xl md:text-4xl lg:text-5xl">Frequently Asked Questions</h2>
                <p className="mt-4 text-sm text-zinc-600 md:mt-6 md:text-lg">
                  Common questions about our debt relief and home services comparison platform.
                </p>
              </div>
              <div className="space-y-4 md:space-y-5">
                {[
                  {
                    q: "How does debt consolidation work?",
                    a: "Debt consolidation combines multiple debts into a single loan, typically at a lower interest rate. Instead of managing several payments each month, you make one payment. This can help reduce the total interest you pay and make budgeting simpler. You still repay the full principal amount."
                  },
                  {
                    q: "Are the home service quotes really free?",
                    a: "Yes. Wellness Blueprint connects you with local service professionals who provide no-obligation quotes at no cost to you. You only pay if you decide to move forward with a contractor. There are no hidden fees for using our matching service."
                  },
                  {
                    q: "How does Wellness Blueprint verify its partners?",
                    a: "We work with a network of professionals who meet baseline licensing and insurance standards for their respective trades. We encourage all consumers to conduct their own due diligence, check references, and verify credentials before hiring any service provider."
                  },
                  {
                    q: "Will checking my options affect my credit score?",
                    a: "Our initial matching process does not involve a hard credit inquiry and will not impact your credit score. If you choose to proceed with a specific debt relief program or loan, the provider may request a credit check with your permission at that stage."
                  },
                  {
                    q: "How long does it take to get matched?",
                    a: "Most consumers receive initial matches within 24 to 48 hours of submitting a request. For debt relief services, a phone consultation may be scheduled to discuss your situation in detail. For home services, local contractors will typically reach out to arrange on-site estimates."
                  },
                  {
                    q: "What areas do you serve?",
                    a: "Wellness Blueprint operates across all 50 US states. Our provider network is strongest in major metropolitan areas, but we also serve suburban and rural communities. Enter your zip code in the quote form to see available providers in your area."
                  }
                ].map((faq) => (
                  <div
                    key={faq.q}
                    className="group rounded-2xl border bg-white p-6 shadow-sm transition-all hover:shadow-md md:p-8"
                  >
                    <h4 className="mb-2 text-base font-bold text-zinc-900 md:mb-3 md:text-lg">{faq.q}</h4>
                    <p className="text-sm leading-relaxed text-zinc-600 md:text-base">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-8">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-primary to-blue-800 p-8 text-center text-white shadow-2xl shadow-primary/30 md:rounded-3xl md:p-12 lg:p-20">
              <div className="absolute -left-20 -top-20 h-60 w-60 rounded-full bg-white/10 blur-3xl" />
              <div className="absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-accent/20 blur-3xl" />
              <div className="relative z-10">
                <h2 className="mb-4 text-2xl font-bold sm:text-3xl md:mb-6 md:text-4xl lg:text-5xl">Ready to Take the First Step?</h2>
                <p className="mx-auto mb-8 max-w-2xl text-base opacity-90 md:mb-10 md:text-xl">
                  Thousands of US consumers have found relief and savings through Wellness Blueprint. Get your free, no-obligation quote today.
                </p>
                <Button variant="secondary" size="lg" className="h-14 px-10 text-base shadow-xl transition-all hover:scale-105 md:h-16 md:px-12 md:text-lg" asChild>
                  <Link href="#get-started">Get Your Free Quote Now</Link>
                </Button>
                <p className="mt-4 text-xs opacity-70 md:mt-6 md:text-sm">No obligation &bull; Secure &amp; confidential</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Disclaimer */}
        <section className="pb-8">
          <div className="container mx-auto px-4 md:px-8">
            <p className="text-center text-[11px] leading-relaxed text-zinc-400">
              Wellness Blueprint is a referral platform and does not provide financial or home services directly. Individual results vary. We connect consumers with third-party service providers and may receive compensation for referrals. Review all terms before committing to any service.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
