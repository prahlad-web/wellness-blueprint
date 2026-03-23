import Link from "next/link"
import Image from "next/image"
import { getArticles, getArticleBySlug, getRelatedArticles } from "@/lib/blogData"
import { Button } from "@/components/ui/button"

type Params = { slug: string }

export function generateStaticParams() {
  const items = getArticles()
  return items.map((a) => ({ slug: a.slug }))
}

export function generateMetadata({ params }: { params: Params }) {
  const article = getArticleBySlug(params.slug)
  if (!article) return {}
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: [{ url: article.imageUrl }],
    },
  }
}

export default function ArticlePage({ params }: { params: Params }) {
  const article = getArticleBySlug(params.slug)
  if (!article) return null
  const related = getRelatedArticles(article.slug, article.category, 3)

  const blocks = article.content.split("\n\n")

  return (
    <article className="py-12">
      <div className="container mx-auto px-4 md:px-8">
        <Link
          href="/resources"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
        >
          ← Back to Resources
        </Link>

        <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
          <div>
            <header className="mb-8">
              <div className="mb-4 flex items-center gap-3">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                  {article.category}
                </span>
                <span className="text-xs text-zinc-400">
                  {new Date(article.date).toLocaleDateString(undefined, {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
              <h1 className="mb-6 text-4xl font-bold md:text-5xl">{article.title}</h1>
            </header>

            <div className="relative mb-10 overflow-hidden rounded-2xl border">
              <div className="relative aspect-[16/9] w-full">
                <Image
                  src={article.imageUrl}
                  alt={article.title}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="prose prose-zinc max-w-none">
              {blocks.map((b, i) => {
                if (b.trim().startsWith("## ")) {
                  return (
                    <h2 key={i} className="font-serif">
                      {b.replace(/^##\s*/, "")}
                    </h2>
                  )
                }
                return <p key={i}>{b}</p>
              })}
            </div>

            <div className="mt-14 rounded-2xl bg-zinc-50 p-8 text-center lg:hidden">
              <h3 className="mb-3 text-2xl font-bold">Get a Free Quote</h3>
              <p className="mb-5 text-zinc-600">
                Compare trusted providers and see options tailored to you.
              </p>
              <Button size="lg" className="h-14 px-10" asChild>
                <Link href="/#get-started">Get Free Quote</Link>
              </Button>
            </div>

            <section className="mt-16">
              <h2 className="mb-6 text-2xl font-bold">Related Articles</h2>
              <div className="grid gap-6 sm:grid-cols-2">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/resources/${r.slug}`}
                    className="group rounded-xl border bg-white p-5 transition-colors hover:border-primary"
                  >
                    <div className="mb-2 flex items-center gap-3">
                      <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-bold text-primary">
                        {r.category}
                      </span>
                      <span className="text-xs text-zinc-400">
                        {new Date(r.date).toLocaleDateString()}
                      </span>
                    </div>
                    <h3 className="mb-1 font-bold group-hover:text-primary">{r.title}</h3>
                    <p className="text-sm text-zinc-600">{r.excerpt}</p>
                  </Link>
                ))}
              </div>
            </section>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-28 rounded-2xl border bg-white p-6 shadow-sm">
              <h3 className="mb-2 text-xl font-bold">Get a Free Quote</h3>
              <p className="mb-4 text-sm text-zinc-600">
                Speak with a specialist and compare options with no obligation.
              </p>
              <Button className="w-full" asChild>
                <Link href="/#get-started">Get Free Quote</Link>
              </Button>
            </div>
          </aside>
        </div>
      </div>
    </article>
  )
}
