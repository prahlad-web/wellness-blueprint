import Link from "next/link";
import { Star, Quote, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    name: "Michael R.",
    location: "Houston, TX",
    service: "Debt Consolidation",
    rating: 5,
    text: "I was drowning in credit card debt and didn't know where to turn. Wellness Blueprint connected me with a debt consolidation program that helped me get a handle on my payments. The process was straightforward and I appreciated the no-pressure approach.",
    date: "November 2025"
  },
  {
    name: "Sarah L.",
    location: "Phoenix, AZ",
    service: "Solar Installation",
    rating: 5,
    text: "Got multiple solar quotes through Wellness Blueprint and was able to compare them side by side. Ended up going with a local installer who offered a great package. My electric bills have dropped significantly since the installation.",
    date: "October 2025"
  },
  {
    name: "David & Maria G.",
    location: "Orlando, FL",
    service: "Roofing Services",
    rating: 5,
    text: "After the last hurricane season, we needed a new roof. Wellness Blueprint connected us with several local roofing companies. We got competitive quotes and found a contractor who did excellent work. Very happy with the outcome.",
    date: "September 2025"
  },
  {
    name: "Jennifer K.",
    location: "Sacramento, CA",
    service: "Credit Card Relief",
    rating: 5,
    text: "I was skeptical at first, but the debt relief program I was matched with has been helping me make progress on paying off my balances. It's not an overnight fix, but I'm seeing results and that gives me hope.",
    date: "August 2025"
  },
  {
    name: "Robert T.",
    location: "Denver, CO",
    service: "HVAC Services",
    rating: 5,
    text: "Needed to replace my old furnace before winter. Got quotes from three different HVAC companies through Wellness Blueprint and was able to pick the best option for my budget. Installation was quick and professional.",
    date: "October 2025"
  },
  {
    name: "Amanda S.",
    location: "Atlanta, GA",
    service: "Home Warranty",
    rating: 5,
    text: "The home warranty I found through Wellness Blueprint has already saved me money on a refrigerator repair. The sign-up process was easy and I feel better knowing I'm protected against unexpected breakdowns.",
    date: "July 2025"
  },
];

export default function ReviewsPage() {
  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-50 via-white to-primary/5" />
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-4 inline-block text-sm font-bold uppercase tracking-widest text-primary">Testimonials</span>
            <h1 className="text-4xl font-bold md:text-6xl">What Our Users Say</h1>
            <p className="mt-6 text-xl text-zinc-600">
              Real experiences from real people who have used Wellness Blueprint to find debt relief and home improvement professionals.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 rounded-2xl border border-amber-200 bg-amber-50 p-6 text-center">
              <p className="text-sm text-amber-800">
                <strong>Disclosure:</strong> These testimonials reflect individual experiences and results. Your experience may vary based on your specific circumstances, location, and the services you select. We do not guarantee specific outcomes.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="flex flex-col rounded-2xl border bg-white p-8 shadow-sm transition-all hover:shadow-lg">
                  <div className="mb-4 flex items-center gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="mb-4 h-8 w-8 text-primary/20" />
                  <p className="mb-6 flex-grow leading-relaxed text-zinc-600">{testimonial.text}</p>
                  <div className="border-t pt-6">
                    <div className="font-bold text-zinc-900">{testimonial.name}</div>
                    <div className="flex items-center gap-2 text-sm text-zinc-500">
                      <MapPin className="h-3 w-3" />
                      {testimonial.location}
                    </div>
                    <div className="mt-1 text-xs text-zinc-400">
                      {testimonial.service} • {testimonial.date}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-zinc-900 py-20 text-white">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl font-bold">Ready to Start Your Journey?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-zinc-400">
            Join thousands of Americans who have found the help they needed through Wellness Blueprint.
          </p>
          <Button variant="secondary" size="lg" className="mt-8 h-16 px-12 text-lg" asChild>
            <Link href="/#get-started">Get Your Free Quote</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
