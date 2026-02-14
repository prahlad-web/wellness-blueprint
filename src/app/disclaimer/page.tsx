import { Metadata } from "next";
import { AlertTriangle, Info, Users, DollarSign, ShieldCheck, HelpCircle, Mail, FileWarning } from "lucide-react";

export const metadata: Metadata = {
  title: "Disclaimer | Wellness Blueprint",
  description:
    "Read the Wellness Blueprint Disclaimer. Understand that Wellness Blueprint is an informational and referral platform and does not provide direct financial or home services.",
};

function SectionCard({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-zinc-100 bg-white p-6 shadow-sm md:p-8">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
          <Icon className="h-5 w-5" />
        </div>
        <h2 className="text-xl font-bold text-zinc-900 md:text-2xl">{title}</h2>
      </div>
      <div className="space-y-4 text-[15px] leading-relaxed text-zinc-600 md:text-base">
        {children}
      </div>
    </section>
  );
}

export default function Disclaimer() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50/40 via-white to-zinc-50">
      <div className="container mx-auto px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-4xl">
          {/* Header */}
          <div className="mb-12 text-center">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
              <AlertTriangle className="h-7 w-7" />
            </div>
            <h1 className="mb-3 text-3xl font-bold text-zinc-900 md:text-4xl">
              Disclaimer
            </h1>
            <p className="text-sm text-zinc-500">Effective Date: January 20, 2026 &middot; Last Updated: February 10, 2026</p>
          </div>

          {/* Intro */}
          <div className="mb-8 rounded-2xl border border-amber-100 bg-amber-50/50 p-6 text-[15px] leading-relaxed text-zinc-700 md:p-8 md:text-base">
            <p>
              The information provided on wellnessblueprint.com (the &ldquo;Site&rdquo;), operated by Wellness Blueprint (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;), is intended for general informational and referral purposes only. Please read this Disclaimer carefully before using our Site. By accessing or using our platform, you acknowledge and agree to the terms set forth below.
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-6">
            <SectionCard icon={Info} title="General Informational Purpose">
              <p>
                Wellness Blueprint provides informational content and a referral service designed to help consumers explore options for financial relief services and essential home services. The content on this Site, including articles, guides, comparisons, and descriptions of services, is published for informational purposes only and should not be interpreted as professional advice of any kind.
              </p>
              <p>
                Nothing on this Site constitutes financial advice, legal advice, tax advice, or any form of professional consultation. The information presented is general in nature and may not be applicable to your individual circumstances. You should always consult with a qualified professional — such as a licensed financial advisor, attorney, or certified contractor — before making decisions based on information found on this Site.
              </p>
            </SectionCard>

            <SectionCard icon={Users} title="Referral and Matching Service Disclosure">
              <p>
                Wellness Blueprint operates as an independent referral and comparison platform. We are <strong>not</strong> a debt relief company, lender, credit counseling agency, solar installer, roofing contractor, HVAC provider, plumber, or any other type of direct service provider. We do not perform, deliver, or manage any of the services listed on our Site.
              </p>
              <p>
                Our role is limited to connecting consumers with independent third-party service providers (&ldquo;Partners&rdquo;) who may be able to assist with the services requested. When you submit a request through our platform, your information is shared with one or more Partners who may contact you directly. Your interaction and any agreement with a Partner is between you and that provider. We have no control over and assume no responsibility for the quality, safety, legality, or suitability of services offered by any Partner.
              </p>
              <p>
                We do not endorse or recommend any specific provider. The inclusion of a Partner in our network does not constitute a recommendation, endorsement, or guarantee of that provider&rsquo;s services, qualifications, or reliability.
              </p>
            </SectionCard>

            <SectionCard icon={DollarSign} title="Compensation Disclosure">
              <p>
                Wellness Blueprint may receive compensation from the third-party providers in our network when a consumer is connected to or engages with a Partner through our platform. This compensation may take the form of referral fees, lead generation fees, or other forms of payment.
              </p>
              <p>
                This compensation may influence how and where providers appear on our Site, including the order in which they are presented. However, compensation does not affect the information we publish or the general content of our educational materials. We strive to provide balanced, helpful information regardless of our business relationships.
              </p>
              <p>
                We encourage consumers to independently research and compare service providers before making any decisions. The presence of a provider on our platform does not indicate any level of endorsement or preference by Wellness Blueprint.
              </p>
            </SectionCard>

            <SectionCard icon={FileWarning} title="No Guaranteed Results">
              <p>
                We make no guarantees or promises regarding the outcomes of any services provided by our Partners. Results vary significantly based on individual circumstances, including but not limited to:
              </p>
              <ul className="list-inside list-disc space-y-2 pl-1">
                <li>Your financial situation, credit history, and debt amount (for financial services)</li>
                <li>Your property condition, location, and local regulations (for home services)</li>
                <li>Provider availability and capacity in your area</li>
                <li>Market conditions, interest rates, and regulatory changes</li>
                <li>Your eligibility for specific programs or services</li>
              </ul>
              <p>
                Past results or testimonials displayed on this Site are not guarantees of future outcomes. Every consumer&rsquo;s situation is unique, and the results you experience may differ materially from those described on our platform or by any Partner.
              </p>
            </SectionCard>

            <SectionCard icon={ShieldCheck} title="Accuracy of Information">
              <p>
                While we make reasonable efforts to ensure that the information on our Site is accurate and up to date, we do not warrant or guarantee the accuracy, completeness, reliability, or timeliness of any content published on the Site. Information may become outdated, and we are under no obligation to update it.
              </p>
              <p>
                The Site may contain typographical errors, inaccuracies, or omissions. We reserve the right to correct any errors or omissions and to change or update information at any time without prior notice. We disclaim all liability for any reliance placed on the information provided on this Site.
              </p>
            </SectionCard>

            <SectionCard icon={HelpCircle} title="Third-Party Content and Links">
              <p>
                Our Site may contain links to third-party websites, resources, or content that are not owned or controlled by Wellness Blueprint. We provide these links for your convenience and informational purposes only. We do not endorse and are not responsible for the content, privacy policies, practices, or availability of any third-party sites.
              </p>
              <p>
                Accessing third-party links is at your own risk. We encourage you to review the terms and privacy policies of any third-party website before providing personal information or engaging with their services.
              </p>
            </SectionCard>

            <SectionCard icon={Mail} title="Questions About This Disclaimer">
              <p>
                If you have any questions or concerns about this Disclaimer, please contact us:
              </p>
              <div className="rounded-xl border border-zinc-100 bg-zinc-50 p-5">
                <p className="font-semibold text-zinc-800">Wellness Blueprint — Compliance Team</p>
                <p className="mt-2">Email: <a href="mailto:compliance@wellnessblueprint.com" className="text-amber-600 hover:underline">compliance@wellnessblueprint.com</a></p>
                <p>Phone: 1-800-WELLNESS</p>
              </div>
            </SectionCard>
          </div>

          {/* Bottom Disclaimer */}
          <div className="mt-10 rounded-xl border border-zinc-100 bg-zinc-50 p-6 text-center text-sm text-zinc-500">
            <p>
              Wellness Blueprint is a referral and comparison platform and does not provide financial or home services directly. All services are provided by independent third-party providers. Use of this Site constitutes acceptance of this Disclaimer.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
