import Link from "next/link"
import Image from "next/image"
import { getArticles } from "@/lib/blogData"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Resources",
  description:
    "Expert articles on Health, Home Improvement, and Finance to help you make informed decisions.",
}

export default function ResourcesIndex() {
  const items = getArticles()
  return (
    <div className="py-16">
      <section className="relative overflow-hidden py-14">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-50 via-white to-primary/5" />
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-4 inline-block text-sm font-bold uppercase tracking-widest text-primary">
              Learn & Grow
            </span>
            <h1 className="text-4xl font-bold md:text-6xl">Resource Center</h1>
            <p className="mt-6 text-lg text-zinc-600">
              Practical, readable guides across Health, Home Improvement, and Finance.
            </p>
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((a) => (
              <Card key={a.slug} className="overflow-hidden border hover:border-primary/60 transition-colors">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={a.imageUrl}
                    alt={a.title}
                    fill
                    sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="mb-3 flex items-center gap-3">
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                      {a.category}
                    </span>
                    <span className="text-xs text-zinc-400">{new Date(a.date).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}</span>
                  </div>
                  <h3 className="mb-2 text-lg font-bold leading-snug">{a.title}</h3>
                  <p className="mb-4 text-sm text-zinc-600">{a.excerpt}</p>
                  <Button size="sm" asChild>
                    <Link href={`/resources/${a.slug}`}>Read Article</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
