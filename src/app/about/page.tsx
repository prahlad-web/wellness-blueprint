import { ShieldCheck, Target, Users, Heart } from "lucide-react";

export default function AboutUs() {
  return (
    <div className="flex flex-col">
      <section className="bg-zinc-50 py-20">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h1 className="text-4xl font-bold md:text-6xl">About Wellness Blueprint</h1>
          <p className="mt-6 mx-auto max-w-2xl text-xl text-zinc-600">
            We are dedicated to helping American families navigate their most important financial and home-related decisions with confidence and clarity.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Our Mission</h2>
              <p className="text-lg leading-relaxed text-zinc-600">
                At Wellness Blueprint, we believe that every American deserves access to transparent, professional guidance. Whether you're drowning in high-interest debt or looking to improve your home's energy efficiency, our goal is to connect you with the right experts who can deliver real results.
              </p>
              <p className="text-lg leading-relaxed text-zinc-600">
                We've built a network of pre-vetted partners across the United States, ensuring that no matter where you are, you can find local help that you can trust.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-primary/5 p-8 text-center">
                <ShieldCheck className="mx-auto mb-4 h-8 w-8 text-primary" />
                <h4 className="font-bold">Trust</h4>
              </div>
              <div className="rounded-2xl bg-primary/5 p-8 text-center">
                <Target className="mx-auto mb-4 h-8 w-8 text-primary" />
                <h4 className="font-bold">Precision</h4>
              </div>
              <div className="rounded-2xl bg-primary/5 p-8 text-center">
                <Users className="mx-auto mb-4 h-8 w-8 text-primary" />
                <h4 className="font-bold">Community</h4>
              </div>
              <div className="rounded-2xl bg-primary/5 p-8 text-center">
                <Heart className="mx-auto mb-4 h-8 w-8 text-primary" />
                <h4 className="font-bold">Service</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-zinc-900 py-24 text-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold">Why We're Different</h2>
            <p className="mt-6 text-zinc-400">
              Unlike generic lead networks, we prioritize quality over quantity. We screen our partners for licensing, consumer complaints, and service reliability, so you can focus on making the best choice for your family.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
