import Link from "next/link";
import { ArrowRight, Clock, Star } from "lucide-react";

const featuredPosts = [
  {
    title: "How Debt Relief Works in the USA: A Complete Guide",
    excerpt: "A comprehensive guide explaining the different debt relief options available in the United States.",
    date: "Jan 20, 2026",
    category: "Debt Relief",
    href: "/blog/how-debt-relief-works",
    featured: true,
  },
  {
    title: "Is Debt Consolidation Right for You?",
    excerpt: "Understand how debt consolidation works and whether it could benefit your financial situation.",
    date: "Jan 18, 2026",
    category: "Debt Relief",
    href: "/blog/is-debt-consolidation-right-for-you",
    featured: true,
  },
  {
    title: "Best Home Improvements That Increase Property Value",
    excerpt: "Discover which renovations and upgrades typically provide the best return on investment.",
    date: "Jan 15, 2026",
    category: "Home Services",
    href: "/blog/home-improvements-increase-property-value",
    featured: true,
  },
  {
    title: "Solar vs Traditional Energy Costs in the US",
    excerpt: "A comprehensive comparison of solar energy versus traditional utility power costs.",
    date: "Jan 12, 2026",
    category: "Solar",
    href: "/blog/solar-vs-traditional-energy-costs",
    featured: true,
  },
];

const posts = [
  {
    title: "5 Proven Strategies for Rapid Debt Consolidation",
    excerpt: "Learn how to combine high-interest credit card debt into a single, low-interest payment.",
    date: "Jan 10, 2026",
    category: "Debt Relief",
    href: "#",
  },
  {
    title: "The Ultimate Guide to Solar Panel Incentives in 2026",
    excerpt: "Discover the latest federal and state tax credits available for US homeowners going solar.",
    date: "Jan 08, 2026",
    category: "Solar",
    href: "#",
  },
  {
    title: "Is a Home Warranty Worth It? Pros and Cons Explained",
    excerpt: "Everything you need to know about protecting your home appliances and systems.",
    date: "Jan 05, 2026",
    category: "Home Services",
    href: "#",
  },
  {
    title: "How to Repair Your Credit After a Debt Settlement",
    excerpt: "A step-by-step guide to rebuilding your credit score after completing a relief program.",
    date: "Jan 02, 2026",
    category: "Credit Tips",
    href: "#",
  },
];

export default function BlogHub() {
  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-50 via-white to-primary/5" />
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-4 inline-block text-sm font-bold uppercase tracking-widest text-primary">Learn & Grow</span>
            <h1 className="text-4xl font-bold md:text-6xl">Resource Center</h1>
            <p className="mt-6 text-xl text-zinc-600">
              Expert advice and guides to help you make informed financial and home decisions.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mb-12 flex items-center gap-3">
            <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
            <h2 className="text-2xl font-bold">Featured Articles</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {featuredPosts.map((post) => (
              <Link 
                key={post.title}
                href={post.href} 
                className="group overflow-hidden rounded-2xl border bg-white shadow-sm transition-all hover:border-primary hover:shadow-lg"
              >
                <div className="p-8">
                  <div className="mb-4 flex items-center gap-4">
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                      {post.category}
                    </span>
                    <div className="flex items-center gap-1 text-xs text-zinc-400">
                      <Clock className="h-3 w-3" />
                      {post.date}
                    </div>
                  </div>
                  <h3 className="mb-4 text-2xl font-bold transition-colors group-hover:text-primary">
                    {post.title}
                  </h3>
                  <p className="mb-6 leading-relaxed text-zinc-600">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-2 font-bold text-primary">
                    Read Article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-zinc-50 py-16">
        <div className="container mx-auto px-4 md:px-8">
          <h2 className="mb-12 text-2xl font-bold">More Resources</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {posts.map((post) => (
              <div key={post.title} className="rounded-xl border bg-white p-6 shadow-sm transition-all hover:shadow-lg">
                <span className="mb-3 inline-block rounded-full bg-primary/10 px-2 py-0.5 text-xs font-bold text-primary">
                  {post.category}
                </span>
                <h3 className="mb-2 font-bold text-zinc-900">
                  {post.title}
                </h3>
                <p className="mb-4 text-sm text-zinc-500">
                  {post.excerpt}
                </p>
                <div className="text-xs text-zinc-400">{post.date}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
