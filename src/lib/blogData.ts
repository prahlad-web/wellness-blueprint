export type Article = {
  slug: string
  title: string
  excerpt: string
  content: string
  category: "Health" | "Finance" | "Home"
  imageUrl: string
  date: string
}

export const articles: Article[] = [
  {
    slug: "how-debt-relief-works-2026-guide",
    title: "How Debt Relief Works in the USA: 2026 Guide",
    excerpt:
      "Understand consolidation, settlement, and counseling so you can choose the right path forward.",
    content:
      "If you are carrying high-interest balances, you are not alone. Millions of households balance credit cards, medical bills, and personal loans.\n\n## Your Options\n\nDebt consolidation combines balances into one payment, often at a reduced rate. Debt settlement negotiates with creditors to reduce principal, though it can impact credit while negotiations occur. Non‑profit counseling helps structure a plan and may reduce interest.\n\n## How To Decide\n\nConsider total debt, income stability, and timeline. If cash flow is predictable and credit is fair, consolidation can simplify. If accounts are severely delinquent, settlement may be considered. Counseling is a strong first step for many.\n\n## Next Step\n\nA short conversation with a specialist can map options to your situation and timeline.",
    category: "Finance",
    imageUrl:
      "https://images.unsplash.com/photo-1554224155-3a589877462f?q=80&w=1600&auto=format&fit=crop",
    date: "2026-01-20",
  },
  {
    slug: "is-debt-consolidation-right-for-you",
    title: "Is Debt Consolidation Right for You?",
    excerpt:
      "When a single payment and lower rate can help—and when other routes fit better.",
    content:
      "Consolidation replaces multiple revolving debts with one installment loan. The benefits are predictability and, in many cases, a lower blended APR.\n\n## When It Helps\n\nYou have steady income, credit in the fair to good range, and want one due date. Savings often come from a lower rate and fewer fees.\n\n## When To Reconsider\n\nIf income is uncertain or accounts are already charged-off, other options may align better. Always compare total costs and watch for origination fees.\n\n## Takeaway\n\nRun the numbers with your actual balances, rates, and terms to see true savings.",
    category: "Finance",
    imageUrl:
      "https://images.unsplash.com/photo-1586880244401-456de91b43a5?q=80&w=1600&auto=format&fit=crop",
    date: "2026-01-18",
  },
  {
    slug: "home-improvements-that-increase-value",
    title: "Home Improvements That Increase Property Value",
    excerpt:
      "Focus on upgrades buyers notice: roofs, energy efficiency, and curb appeal.",
    content:
      "Target projects with measurable ROI and broad appeal.\n\n## High-Impact Upgrades\n\nRoof repair or replacement, HVAC efficiency improvements, and modern windows often return strong value while lowering monthly utilities.\n\n## Budget Allocation\n\nBalance quick wins like paint and landscaping with larger structural upgrades.\n\n## Regional Factors\n\nLocal climate and buyer preferences affect payback horizons. Compare bids and warranties across providers.",
    category: "Home",
    imageUrl:
      "https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1600&auto=format&fit=crop",
    date: "2026-01-15",
  },
  {
    slug: "solar-vs-traditional-energy-costs",
    title: "Solar vs. Traditional Energy Costs in 2026",
    excerpt:
      "See how incentives and utility rates shape the payback timeline for US homeowners.",
    content:
      "Higher utility prices and modern incentives have improved solar payback timelines.\n\n## Inputs That Matter\n\nSun hours, roof orientation, local incentives, and utility tariffs determine ROI.\n\n## Financing\n\nCash, loans, and leases change monthly savings and ownership benefits.\n\n## Next Steps\n\nCollect a custom design, incentives, and production estimate from vetted installers.",
    category: "Home",
    imageUrl:
      "https://images.unsplash.com/photo-1509395062183-67c5ad6faff9?q=80&w=1600&auto=format&fit=crop",
    date: "2026-01-12",
  },
  {
    slug: "healthy-habits-that-stick",
    title: "Healthy Habits That Stick: A Practical Framework",
    excerpt:
      "Build small, repeatable routines for better sleep, movement, and nutrition.",
    content:
      "Lasting health changes come from consistency more than intensity.\n\n## Start Small\n\nAnchor one habit to an existing routine. Track streaks and keep friction low.\n\n## Sleep First\n\nQuality sleep improves appetite regulation, energy, and focus. Treat sleep as the first habit.\n\n## Momentum\n\nIncrease complexity gradually. Celebrate adherence over perfection.",
    category: "Health",
    imageUrl:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1600&auto=format&fit=crop",
    date: "2026-01-10",
  },
  {
    slug: "health-insurance-terms-explained",
    title: "Health Insurance Terms, Explained Simply",
    excerpt:
      "Deductible, coinsurance, out‑of‑pocket max—what these mean for real bills.",
    content:
      "Understanding core terms helps you forecast true annual costs.\n\n## Key Terms\n\nDeductible: amount you pay before coverage applies. Coinsurance: percentage you pay after deductible. Out‑of‑pocket max: the most you pay in a plan year for covered care.\n\n## Choosing A Plan\n\nMap expected care to plan design and premiums.\n\n## Tip\n\nLook beyond premiums. Include prescriptions and expected visits.",
    category: "Health",
    imageUrl:
      "https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=1600&auto=format&fit=crop",
    date: "2026-01-08",
  },
]

export function getArticles() {
  return [...articles].sort((a, b) => (a.date < b.date ? 1 : -1))
}

export function getArticleBySlug(slug: string) {
  return articles.find((a) => a.slug === slug) || null
}

export function getRelatedArticles(slug: string, category: Article["category"], limit = 3) {
  const pool = articles.filter((a) => a.slug !== slug && a.category === category)
  return pool.slice(0, limit)
}
