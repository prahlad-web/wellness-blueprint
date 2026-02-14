import { Metadata } from "next";
import { Scale, FileText, Users, AlertTriangle, Shield, Globe, BookOpen, Mail, Gavel, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service | Wellness Blueprint",
  description:
    "Read the Wellness Blueprint Terms of Service. Understand the terms and conditions that govern your use of our referral and comparison platform.",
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
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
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

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/40 via-white to-zinc-50">
      <div className="container mx-auto px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-4xl">
          {/* Header */}
          <div className="mb-12 text-center">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
              <Scale className="h-7 w-7" />
            </div>
            <h1 className="mb-3 text-3xl font-bold text-zinc-900 md:text-4xl">
              Terms of Service
            </h1>
            <p className="text-sm text-zinc-500">Effective Date: January 20, 2026 &middot; Last Updated: February 10, 2026</p>
          </div>

          {/* Intro */}
          <div className="mb-8 rounded-2xl border border-emerald-100 bg-emerald-50/50 p-6 text-[15px] leading-relaxed text-zinc-700 md:p-8 md:text-base">
            <p>
              Welcome to Wellness Blueprint. These Terms of Service (&ldquo;Terms&rdquo;) govern your access to and use of the website located at wellnessblueprint.com (the &ldquo;Site&rdquo;), operated by Wellness Blueprint (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;). By accessing or using the Site, you agree to be bound by these Terms. If you do not agree with any part of these Terms, you must discontinue use of the Site immediately.
            </p>
            <p className="mt-4">
              We reserve the right to update or modify these Terms at any time. Changes become effective when posted on this page. Your continued use of the Site following any changes constitutes acceptance of the revised Terms. We encourage you to review this page periodically.
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-6">
            <SectionCard icon={BookOpen} title="1. Description of Service">
              <p>
                Wellness Blueprint is a referral and comparison platform that connects consumers with independent third-party service providers (&ldquo;Partners&rdquo;) offering financial relief services and home services across the United States. Our services include, but are not limited to, connecting users with providers of debt relief, debt consolidation, credit card debt assistance, solar installation, roofing, HVAC, plumbing, and other home services.
              </p>
              <p>
                <strong>Important:</strong> Wellness Blueprint does not directly provide debt relief services, financial advice, legal counsel, solar installation, roofing, or any other home services. We act solely as an intermediary that facilitates connections between consumers and qualified third-party providers. Any services you receive are provided entirely by independent Partners, and your relationship with those providers is separate from your relationship with Wellness Blueprint.
              </p>
              <p>
                We do not endorse, guarantee, or warrant any particular provider, their qualifications, or the quality of services they deliver. We encourage you to independently verify the credentials, licensing, and reputation of any provider before engaging their services.
              </p>
            </SectionCard>

            <SectionCard icon={Users} title="2. Eligibility and User Responsibilities">
              <p>
                To use the Site and our matching services, you must meet the following requirements:
              </p>
              <ul className="list-inside list-disc space-y-2 pl-1">
                <li>You must be at least 18 years of age.</li>
                <li>You must be a legal resident of the United States.</li>
                <li>You must provide accurate, complete, and current information when submitting any request through our Site.</li>
                <li>You must not use the Site for any unlawful purpose or in violation of any applicable local, state, or federal law.</li>
              </ul>
              <p>
                By using the Site, you represent and warrant that you meet all eligibility requirements. You are responsible for maintaining the confidentiality of any account credentials and for all activity that occurs under your account or through your submissions. You agree to notify us immediately of any unauthorized use or security breach.
              </p>
              <h3 className="pt-2 font-semibold text-zinc-800">Prohibited Conduct</h3>
              <p>You agree not to:</p>
              <ul className="list-inside list-disc space-y-2 pl-1">
                <li>Submit false, misleading, or fraudulent information</li>
                <li>Use automated scripts, bots, or scrapers to access the Site</li>
                <li>Attempt to interfere with, compromise, or disrupt the Site&rsquo;s infrastructure</li>
                <li>Impersonate another person or entity</li>
                <li>Use the Site for any commercial purpose without our written consent</li>
                <li>Harvest or collect personal information of other users</li>
              </ul>
            </SectionCard>

            <SectionCard icon={FileText} title="3. Lead Submission and Consent">
              <p>
                When you submit a request through our Site, you are authorizing Wellness Blueprint to share your submitted information with one or more of our Partners so they may contact you regarding the services you requested. By clicking &ldquo;Get Free Quote,&rdquo; &ldquo;Submit,&rdquo; or a similar call-to-action button, you expressly consent to the following:
              </p>
              <ul className="list-inside list-disc space-y-2 pl-1">
                <li>Your information may be shared with multiple Partners who offer the type of service you selected.</li>
                <li>Partners may contact you by phone (including autodialed and prerecorded calls), email, or text message (SMS/MMS) at the number and email address you provided.</li>
                <li>This consent is not a condition of purchasing any goods or services.</li>
                <li>Standard message and data rates may apply to text messages.</li>
              </ul>
              <p>
                For full details about our communication practices, please review our TCPA Compliance page.
              </p>
            </SectionCard>

            <SectionCard icon={Shield} title="4. Intellectual Property">
              <p>
                All content on the Site, including but not limited to text, graphics, logos, icons, images, audio clips, digital downloads, data compilations, and software, is the property of Wellness Blueprint or its content suppliers and is protected by United States and international copyright, trademark, and other intellectual property laws.
              </p>
              <p>
                You may not reproduce, distribute, modify, create derivative works from, publicly display, publicly perform, republish, download, store, or transmit any content from the Site without our prior written consent, except as follows:
              </p>
              <ul className="list-inside list-disc space-y-2 pl-1">
                <li>Your computer or device may temporarily store copies of materials in RAM incidental to your access and viewing of those materials.</li>
                <li>You may store files that are automatically cached by your web browser for display enhancement purposes.</li>
                <li>You may print or download one copy of a reasonable number of pages from the Site for your own personal, non-commercial use and not for further reproduction, publication, or distribution.</li>
              </ul>
            </SectionCard>

            <SectionCard icon={AlertTriangle} title="5. Disclaimer of Warranties">
              <p>
                THE SITE AND ALL CONTENT, MATERIALS, INFORMATION, SERVICES, AND PRODUCTS AVAILABLE THROUGH THE SITE ARE PROVIDED ON AN &ldquo;AS IS&rdquo; AND &ldquo;AS AVAILABLE&rdquo; BASIS WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED.
              </p>
              <p>
                To the fullest extent permitted by applicable law, Wellness Blueprint disclaims all warranties, express or implied, including but not limited to implied warranties of merchantability, fitness for a particular purpose, title, and non-infringement. We do not warrant that:
              </p>
              <ul className="list-inside list-disc space-y-2 pl-1">
                <li>The Site will be uninterrupted, timely, secure, or error-free</li>
                <li>The results obtained from use of the Site will be accurate or reliable</li>
                <li>Any provider you are connected with will meet your expectations or requirements</li>
                <li>Any defects in the Site will be corrected</li>
              </ul>
              <p>
                Your use of the Site is at your sole risk. We are not responsible for any decisions you make based on information provided on the Site.
              </p>
            </SectionCard>

            <SectionCard icon={Gavel} title="6. Limitation of Liability">
              <p>
                TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL WELLNESS BLUEPRINT, ITS OFFICERS, DIRECTORS, EMPLOYEES, AGENTS, OR AFFILIATES BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO LOSS OF PROFITS, DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES, ARISING OUT OF OR IN CONNECTION WITH:
              </p>
              <ul className="list-inside list-disc space-y-2 pl-1">
                <li>Your use of, or inability to use, the Site or any services obtained through the Site</li>
                <li>Any conduct or content of any third party on or through the Site, including any Partner</li>
                <li>Any content obtained from the Site</li>
                <li>Unauthorized access, use, or alteration of your transmissions or content</li>
              </ul>
              <p>
                In no event shall our total aggregate liability exceed the greater of one hundred dollars ($100) or the amount you paid us, if any, in the past six months for the services giving rise to the claim. This limitation applies regardless of the legal theory on which the claim is based.
              </p>
            </SectionCard>

            <SectionCard icon={CheckCircle} title="7. Indemnification">
              <p>
                You agree to indemnify, defend, and hold harmless Wellness Blueprint and its officers, directors, employees, agents, and affiliates from and against any and all claims, damages, losses, liabilities, costs, and expenses (including reasonable attorney&rsquo;s fees) arising from or related to:
              </p>
              <ul className="list-inside list-disc space-y-2 pl-1">
                <li>Your use of the Site or our services</li>
                <li>Your violation of these Terms</li>
                <li>Your violation of any rights of a third party</li>
                <li>Any content or information you submit through the Site</li>
              </ul>
            </SectionCard>

            <SectionCard icon={Globe} title="8. Governing Law and Dispute Resolution">
              <p>
                These Terms shall be governed by and construed in accordance with the laws of the State of New York, without regard to its conflict of law provisions. You agree that any legal action or proceeding arising out of or relating to these Terms or your use of the Site shall be brought exclusively in the state or federal courts located in New York County, New York, and you consent to the personal jurisdiction of such courts.
              </p>
              <h3 className="pt-2 font-semibold text-zinc-800">Informal Dispute Resolution</h3>
              <p>
                Before filing any legal claim, you agree to attempt to resolve any dispute informally by contacting us at legal@wellnessblueprint.com. We will attempt to resolve the dispute informally within 60 days. If the dispute is not resolved within that period, either party may proceed with formal legal action.
              </p>
              <h3 className="pt-2 font-semibold text-zinc-800">Severability</h3>
              <p>
                If any provision of these Terms is found to be unenforceable or invalid by a court of competent jurisdiction, that provision will be enforced to the maximum extent permissible and the remaining provisions will continue in full force and effect.
              </p>
            </SectionCard>

            <SectionCard icon={FileText} title="9. Modifications to the Site and Terms">
              <p>
                We reserve the right to modify, suspend, or discontinue any aspect of the Site at any time without notice, including the availability of any feature, database, or content. We may also impose limits on certain features or restrict your access to parts or all of the Site without notice or liability.
              </p>
              <p>
                We may revise these Terms at any time by updating this page. All changes are effective immediately when posted. It is your responsibility to check this page periodically for updates. Your continued use of the Site following any modifications constitutes your acceptance of the updated Terms.
              </p>
            </SectionCard>

            <SectionCard icon={Mail} title="10. Contact Information">
              <p>
                If you have any questions about these Terms of Service, please contact us:
              </p>
              <div className="rounded-xl border border-zinc-100 bg-zinc-50 p-5">
                <p className="font-semibold text-zinc-800">Wellness Blueprint — Legal Department</p>
                <p className="mt-2">Email: <a href="mailto:legal@wellnessblueprint.com" className="text-emerald-600 hover:underline">legal@wellnessblueprint.com</a></p>
                <p>Phone: 1-800-WELLNESS</p>
                <p className="mt-2">Mailing Address:<br />Wellness Blueprint<br />Attn: Privacy &amp; Compliance<br />1200 Avenue of the Americas<br />New York, NY 10036<br />United States</p>
              </div>
            </SectionCard>
          </div>

          {/* Bottom Disclaimer */}
          <div className="mt-10 rounded-xl border border-zinc-100 bg-zinc-50 p-6 text-center text-sm text-zinc-500">
            <p>
              Wellness Blueprint is a referral and comparison platform and does not provide financial or home services directly. All services are provided by independent third-party providers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
