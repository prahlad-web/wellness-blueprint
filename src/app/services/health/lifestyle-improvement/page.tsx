import { Metadata } from "next";
import { Sparkles, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Lifestyle Improvement | Wellness Blueprint",
  description: "Coaching and routines to improve daily habits and overall wellness.",
};

export default function LifestyleImprovementPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-zinc-50 py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Sparkles className="h-7 w-7" />
            </div>
            <h1 className="text-4xl font-bold md:text-5xl">Lifestyle Improvement</h1>
            <p className="mt-4 text-zinc-600 md:text-lg">
              Build better habits with structured routines and supportive coaching. Compare options and request quotes.
            </p>
            <div className="mt-8">
              <Button size="lg" asChild>
                <Link href="/#get-started">Get Free Quote</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              "Daily routine planning",
              "Motivation and accountability",
              "Balanced wellness approach",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-xl border bg-white p-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                </div>
                <span className="text-sm font-medium text-zinc-800">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
