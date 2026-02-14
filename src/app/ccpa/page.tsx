import { Metadata } from "next";
import { ShieldCheck, FileText, Lock, Eye, Trash2, BellOff, UserCheck, Clock, Mail, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const metadata: Metadata = {
  title: "CCPA Privacy Request | Wellness Blueprint",
  description:
    "Exercise your California Consumer Privacy Act (CCPA) rights. Request access to, deletion of, or opt-out of the sale of your personal information collected by Wellness Blueprint.",
  robots: "noindex, nofollow",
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
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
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

export default function CCPAPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50/40 via-white to-zinc-50">
      <div className="container mx-auto px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-4xl">
          {/* Header */}
          <div className="mb-12 text-center">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-100 text-sky-600">
              <ShieldCheck className="h-7 w-7" />
            </div>
            <h1 className="mb-3 text-3xl font-bold text-zinc-900 md:text-4xl">
              CCPA Privacy Request
            </h1>
            <p className="text-sm text-zinc-500">Exercise your rights under the California Consumer Privacy Act</p>
          </div>

          {/* Intro */}
          <div className="mb-8 rounded-2xl border border-sky-100 bg-sky-50/50 p-6 text-[15px] leading-relaxed text-zinc-700 md:p-8 md:text-base">
            <p>
              The California Consumer Privacy Act (CCPA), as amended by the California Privacy Rights Act (CPRA), provides California residents with important rights regarding their personal information. Wellness Blueprint respects your privacy rights and is committed to providing transparent, accessible processes for exercising those rights.
            </p>
            <p className="mt-4">
              This page explains your rights under the CCPA, describes how to submit a privacy request, and outlines our verification and response process. If you are a California resident and would like to exercise any of the rights described below, please use the form at the bottom of this page or contact us directly.
            </p>
          </div>

          {/* Rights Sections */}
          <div className="space-y-6">
            <SectionCard icon={Eye} title="Right to Know (Access)">
              <p>
                As a California resident, you have the right to request that Wellness Blueprint disclose certain information about our collection and use of your personal information over the past 12 months. Specifically, you may request:
              </p>
              <ul className="list-inside list-disc space-y-2 pl-1">
                <li>The categories of personal information we have collected about you</li>
                <li>The categories of sources from which your personal information was collected</li>
                <li>The business or commercial purpose for collecting or selling your personal information</li>
                <li>The categories of third parties with whom we share your personal information</li>
                <li>The specific pieces of personal information we have collected about you</li>
              </ul>
              <p>
                Upon receiving and verifying your request, we will provide this information in a portable, readily usable format that allows you to transmit the data to another entity without hindrance.
              </p>
            </SectionCard>

            <SectionCard icon={Trash2} title="Right to Delete">
              <p>
                You have the right to request that Wellness Blueprint delete the personal information we have collected from you, subject to certain exceptions. Once we receive and verify your deletion request, we will delete your personal information from our records and direct our service providers to do the same, unless an exception applies.
              </p>
              <p>
                We may deny your deletion request in whole or in part if retaining the information is necessary for us or our service providers to:
              </p>
              <ul className="list-inside list-disc space-y-2 pl-1">
                <li>Complete the transaction for which we collected the information or provide a service you requested</li>
                <li>Detect security incidents, protect against malicious or fraudulent activity, or prosecute those responsible</li>
                <li>Debug products to identify and repair errors that impair existing functionality</li>
                <li>Exercise free speech or ensure the right of another consumer to exercise free speech rights</li>
                <li>Comply with a legal obligation, including tax and record-keeping requirements</li>
                <li>Make other internal and lawful uses of the information that are compatible with the context in which you provided it</li>
              </ul>
            </SectionCard>

            <SectionCard icon={BellOff} title="Right to Opt-Out of Sale or Sharing">
              <p>
                You have the right to direct us to not sell or share your personal information to third parties. When we connect you with service providers through our matching platform, certain information may be shared with Partners to facilitate the services you requested. Under the CCPA, this may be considered a &ldquo;sale&rdquo; or &ldquo;sharing&rdquo; of personal information.
              </p>
              <p>
                If you wish to opt out of the sale or sharing of your personal information, you may:
              </p>
              <ul className="list-inside list-disc space-y-2 pl-1">
                <li>Submit an opt-out request using the form below</li>
                <li>Email us at <a href="mailto:privacy@wellnessblueprint.com" className="text-sky-600 hover:underline">privacy@wellnessblueprint.com</a> with the subject line &ldquo;Do Not Sell My Personal Information&rdquo;</li>
                <li>Call us at 1-800-WELLNESS and request to opt out</li>
              </ul>
              <p>
                Once we process your opt-out request, we will not sell or share your personal information with third parties unless you subsequently provide express authorization to do so. Please note that opting out will not affect information already shared with Partners prior to your request.
              </p>
            </SectionCard>

            <SectionCard icon={FileText} title="Right to Correct">
              <p>
                You have the right to request that we correct inaccurate personal information that we maintain about you. Upon receiving a verified request to correct inaccurate information, we will use commercially reasonable efforts to correct the information as directed, taking into account the nature of the personal information and the purposes of processing.
              </p>
            </SectionCard>

            <SectionCard icon={UserCheck} title="Right to Non-Discrimination">
              <p>
                Wellness Blueprint will not discriminate against you for exercising any of your CCPA rights. We will not:
              </p>
              <ul className="list-inside list-disc space-y-2 pl-1">
                <li>Deny you goods or services</li>
                <li>Charge you different prices or rates for goods or services</li>
                <li>Provide you with a different level or quality of goods or services</li>
                <li>Suggest that you may receive a different price, rate, level, or quality of goods or services</li>
              </ul>
              <p>
                You have the right to exercise your privacy rights freely and without penalty.
              </p>
            </SectionCard>

            <SectionCard icon={Lock} title="Verification Process">
              <p>
                To protect your personal information and prevent unauthorized access, we must verify your identity before processing your privacy request. Our verification process may include:
              </p>
              <ul className="list-inside list-disc space-y-2 pl-1">
                <li>Matching the information you provide in your request against information we already have in our records</li>
                <li>Asking you to provide additional information that we can match to our existing records</li>
                <li>Using a third-party identity verification service in certain cases</li>
              </ul>
              <p>
                The level of verification required depends on the sensitivity of the request. Requests to access specific pieces of personal information or to delete personal information require a higher level of verification than requests for categories of information.
              </p>
              <p>
                If we cannot verify your identity to a sufficient degree of certainty, we will inform you and explain why we are unable to process your request. We will not fulfill a request if we cannot verify that the person making the request is the person about whom we collected information, or someone authorized to act on that person&rsquo;s behalf.
              </p>
            </SectionCard>

            <SectionCard icon={Clock} title="Response Timeline">
              <p>
                We will acknowledge receipt of your privacy request within <strong>10 business days</strong> of receiving it. We will provide a substantive response to your request within <strong>45 calendar days</strong> of receiving your verifiable consumer request.
              </p>
              <p>
                If we need additional time (up to an additional 45 calendar days), we will inform you of the extension, the reason for it, and the expected completion date in writing. In total, the maximum response time for a CCPA request is 90 calendar days from receipt.
              </p>
              <p>
                You may make a verifiable consumer request up to twice within a 12-month period.
              </p>
            </SectionCard>

            <SectionCard icon={HelpCircle} title="Authorized Agents">
              <p>
                You may designate an authorized agent to submit a CCPA request on your behalf. If you use an authorized agent, we may require:
              </p>
              <ul className="list-inside list-disc space-y-2 pl-1">
                <li>Written authorization signed by you designating the agent to act on your behalf</li>
                <li>Verification of your own identity directly with us</li>
                <li>Proof that the authorized agent has been registered with the California Secretary of State (if applicable)</li>
              </ul>
              <p>
                We may deny a request from an authorized agent if proper documentation is not provided.
              </p>
            </SectionCard>
          </div>

          {/* Request Form */}
          <div className="mt-10 rounded-2xl border border-zinc-100 bg-white p-6 shadow-sm md:p-8">
            <h2 className="mb-2 text-2xl font-bold text-zinc-900">Submit a Privacy Request</h2>
            <p className="mb-6 text-sm text-zinc-500">All fields marked are required to process your request. We will respond within the timelines outlined above.</p>
            <form className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="request-type">Request Type</Label>
                <select
                  id="request-type"
                  className="w-full rounded-lg border border-zinc-200 bg-white px-4 py-3 text-zinc-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                >
                  <option value="">Select a request type...</option>
                  <option value="access">Right to Know (Access my data)</option>
                  <option value="delete">Right to Delete (Delete my data)</option>
                  <option value="optout">Right to Opt-Out (Do not sell my data)</option>
                  <option value="correct">Right to Correct (Update my data)</option>
                </select>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="first-name">First Name</Label>
                  <Input id="first-name" placeholder="John" className="h-12" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="last-name">Last Name</Label>
                  <Input id="last-name" placeholder="Doe" className="h-12" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" placeholder="john@example.com" className="h-12" />
                <p className="text-xs text-zinc-500">We&apos;ll use this email to verify your identity and respond to your request.</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number (Optional)</Label>
                <Input id="phone" type="tel" placeholder="(555) 000-0000" className="h-12" />
                <p className="text-xs text-zinc-500">Helps us locate your records if you submitted requests by phone.</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">California Address</Label>
                <Input id="address" placeholder="123 Main St, City, CA 90210" className="h-12" />
                <p className="text-xs text-zinc-500">Required to verify California residency for CCPA rights.</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="details">Additional Details (Optional)</Label>
                <Textarea
                  id="details"
                  placeholder="Provide any additional information that may help us process your request..."
                  className="min-h-[120px]"
                />
              </div>

              <div className="rounded-xl border border-zinc-100 bg-zinc-50 p-4 text-sm text-zinc-600">
                <p>
                  By submitting this form, I certify under penalty of perjury that I am a California resident and that the information provided above is accurate. I understand that Wellness Blueprint may need to verify my identity before processing this request, and that submitting false information may result in denial of the request.
                </p>
              </div>

              <Button className="h-12 w-full text-lg">Submit Privacy Request</Button>
            </form>
          </div>

          {/* Additional Info */}
          <div className="mt-10 space-y-6">
            <SectionCard icon={Mail} title="Alternative Ways to Submit a Request">
              <p>
                In addition to the form above, you may submit a CCPA privacy request through the following methods:
              </p>
              <div className="rounded-xl border border-zinc-100 bg-zinc-50 p-5">
                <p className="font-semibold text-zinc-800">Wellness Blueprint — Privacy Team</p>
                <p className="mt-2">Email: <a href="mailto:privacy@wellnessblueprint.com" className="text-sky-600 hover:underline">privacy@wellnessblueprint.com</a></p>
                <p>Phone: 1-800-WELLNESS</p>
                <p className="mt-2">Mailing Address:<br />Wellness Blueprint<br />Attn: Privacy &amp; Compliance<br />1200 Avenue of the Americas<br />New York, NY 10036<br />United States</p>
              </div>
              <p>
                When contacting us via email or mail, please include your full name, email address, phone number (if applicable), California address, and a description of the specific right you wish to exercise.
              </p>
            </SectionCard>
          </div>

          {/* Bottom Disclaimer */}
          <div className="mt-10 rounded-xl border border-zinc-100 bg-zinc-50 p-6 text-center text-sm text-zinc-500">
            <p>
              Wellness Blueprint is a referral and comparison platform and does not provide financial or home services directly. All services are provided by independent third-party providers. For more details on how we handle your data, please review our Privacy Policy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
