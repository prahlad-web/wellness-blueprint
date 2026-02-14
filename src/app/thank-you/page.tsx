import { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Phone, Mail, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Thank You | Wellness Blueprint",
  description: "Thank you for your submission. A specialist will contact you shortly.",
  robots: "noindex, nofollow",
};

export default function ThankYouPage() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4">
      <div className="mx-auto max-w-2xl text-center">
        <div className="mb-8 inline-flex h-24 w-24 items-center justify-center rounded-full bg-green-100">
          <CheckCircle2 className="h-12 w-12 text-green-600" />
        </div>
        
        <h1 className="mb-4 text-4xl font-bold text-zinc-900 md:text-5xl">
          Thank You!
        </h1>
        
        <p className="mb-8 text-xl text-zinc-600">
          Your request has been submitted successfully. One of our specialists will contact you shortly to discuss your options.
        </p>

        <div className="mb-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <Phone className="mx-auto mb-4 h-8 w-8 text-primary" />
            <h3 className="mb-2 font-bold text-zinc-900">Expect a Call</h3>
            <p className="text-sm text-zinc-500">A specialist will reach out within 24 hours</p>
          </div>
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <Mail className="mx-auto mb-4 h-8 w-8 text-primary" />
            <h3 className="mb-2 font-bold text-zinc-900">Check Your Email</h3>
            <p className="text-sm text-zinc-500">We&apos;ve sent a confirmation to your inbox</p>
          </div>
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <Clock className="mx-auto mb-4 h-8 w-8 text-primary" />
            <h3 className="mb-2 font-bold text-zinc-900">Quick Response</h3>
            <p className="text-sm text-zinc-500">Most inquiries answered same day</p>
          </div>
        </div>

        <div className="rounded-2xl bg-zinc-50 p-8">
          <h2 className="mb-4 text-xl font-bold text-zinc-900">What Happens Next?</h2>
          <ol className="mb-6 space-y-3 text-left text-zinc-600">
            <li className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">1</span>
              <span>A specialist reviews your information and prepares personalized options</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">2</span>
              <span>You&apos;ll receive a call or email with your customized quotes</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">3</span>
              <span>Compare your options and choose the best fit—no obligation</span>
            </li>
          </ol>
          
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild>
              <Link href="/">
                Return Home <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/blog">
                Browse Resources
              </Link>
            </Button>
          </div>
        </div>

        <p className="mt-8 text-sm text-zinc-500">
          Questions? Contact us at{" "}
          <a href="mailto:support@wellnessblueprint.com" className="text-primary hover:underline">
            support@wellnessblueprint.com
          </a>
        </p>
      </div>
    </div>
  );
}
