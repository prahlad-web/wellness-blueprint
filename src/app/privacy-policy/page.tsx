import { Metadata } from "next";
import { ShieldCheck, Eye, Database, Cookie, Users, Lock, Globe, Mail, FileText, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | Wellness Blueprint",
  description:
    "Read the Wellness Blueprint Privacy Policy. Learn how we collect, use, protect, and share your personal information when you use our referral and comparison platform.",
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
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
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

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50/60 via-white to-zinc-50">
      <div className="container mx-auto px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-4xl">
          {/* Header */}
          <div className="mb-12 text-center">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
              <ShieldCheck className="h-7 w-7" />
            </div>
            <h1 className="mb-3 text-3xl font-bold text-zinc-900 md:text-4xl">
              Privacy Policy
            </h1>
            <p className="text-sm text-zinc-500">Effective Date: January 20, 2026 &middot; Last Updated: February 10, 2026</p>
          </div>

          {/* Intro */}
          <div className="mb-8 rounded-2xl border border-blue-100 bg-blue-50/50 p-6 text-[15px] leading-relaxed text-zinc-700 md:p-8 md:text-base">
            <p>
              Welcome to Wellness Blueprint (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;). We operate the website located at wellnessblueprint.com (the &ldquo;Site&rdquo;). Wellness Blueprint is a referral and comparison platform that connects consumers with third-party service providers offering financial relief and home services across the United States.
            </p>
            <p className="mt-4">
              We take your privacy seriously. This Privacy Policy describes what information we collect, how we use it, who we share it with, and the choices you have regarding your personal data. By using our Site, you acknowledge that you have read and understood the practices described in this Privacy Policy. If you do not agree with any part of this policy, please discontinue use of our Site immediately.
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-6">
            <SectionCard icon={Database} title="1. Information We Collect">
              <p>
                We collect information that you voluntarily provide to us when you use our matching and comparison services. We also collect certain information automatically when you visit our Site. The categories of information we collect include:
              </p>
              <h3 className="pt-2 font-semibold text-zinc-800">Personal Information You Provide</h3>
              <ul className="list-inside list-disc space-y-2 pl-1">
                <li>Full name (first and last name)</li>
                <li>Email address</li>
                <li>Phone number (including mobile)</li>
                <li>Mailing address, city, state, and ZIP code</li>
                <li>Type of service you are interested in (for example, debt relief, solar installation, roofing, or HVAC services)</li>
                <li>Details about your specific needs, such as estimated debt amount or type of home project</li>
              </ul>
              <h3 className="pt-2 font-semibold text-zinc-800">Information Collected Automatically</h3>
              <ul className="list-inside list-disc space-y-2 pl-1">
                <li>IP address and approximate geographic location</li>
                <li>Browser type, operating system, and device information</li>
                <li>Pages visited, links clicked, and time spent on the Site</li>
                <li>Referring URLs and search terms used to find our Site</li>
                <li>Date and time of your visits</li>
              </ul>
              <h3 className="pt-2 font-semibold text-zinc-800">Information from Third Parties</h3>
              <p>
                We may receive information about you from third-party sources such as marketing partners, advertising networks, and publicly available databases. This information may be combined with other data we collect about you to improve our services and communications.
              </p>
            </SectionCard>

            <SectionCard icon={Eye} title="2. How We Use Your Information">
              <p>
                We use the information we collect for the following purposes:
              </p>
              <ul className="list-inside list-disc space-y-2 pl-1">
                <li><strong>Matching you with providers:</strong> We use your information to connect you with third-party service providers (&ldquo;Partners&rdquo;) who may be able to assist you with the services you have requested, such as debt consolidation, credit card debt relief, solar installation, roofing, or other home services.</li>
                <li><strong>Communicating with you:</strong> We may contact you by phone, email, or text message to follow up on your request, provide information about related services, or send you service-related communications.</li>
                <li><strong>Improving our platform:</strong> We analyze usage data to understand how visitors interact with our Site, identify areas for improvement, and develop new features that enhance the user experience.</li>
                <li><strong>Maintaining security:</strong> We use information to detect and prevent fraud, unauthorized access, and other potentially harmful activities on our platform.</li>
                <li><strong>Legal compliance:</strong> We may use your data to comply with applicable laws, regulations, legal processes, or government requests.</li>
                <li><strong>Marketing and promotions:</strong> With your consent, we may send promotional communications about services that may interest you. You can opt out of marketing messages at any time.</li>
              </ul>
            </SectionCard>

            <SectionCard icon={Users} title="3. How We Share Your Information">
              <p>
                By submitting a request through our Site, you expressly agree that we may share your information with the following categories of recipients:
              </p>
              <h3 className="pt-2 font-semibold text-zinc-800">Third-Party Service Providers (Partners)</h3>
              <p>
                When you submit a request for a service quote, your information may be shared with one or more of our vetted Partners who offer the type of service you are seeking. These Partners may contact you directly by phone, email, or text message to discuss your request and provide quotes or additional information. Once your information has been shared with a Partner, that Partner&rsquo;s own privacy policy governs their use of your data.
              </p>
              <h3 className="pt-2 font-semibold text-zinc-800">Service Providers and Vendors</h3>
              <p>
                We work with trusted service providers who help us operate our business, including hosting providers, email delivery services, analytics providers, and customer support tools. These vendors access your information only to perform services on our behalf and are contractually obligated to protect your data.
              </p>
              <h3 className="pt-2 font-semibold text-zinc-800">Legal and Compliance</h3>
              <p>
                We may disclose your information when we believe in good faith that disclosure is necessary to comply with the law, enforce our Terms of Service, protect our rights or the safety of others, or respond to a government request.
              </p>
              <h3 className="pt-2 font-semibold text-zinc-800">Business Transfers</h3>
              <p>
                In the event of a merger, acquisition, reorganization, or sale of all or part of our assets, your personal information may be transferred as part of that transaction. We will notify you of any such change in ownership or control.
              </p>
            </SectionCard>

            <SectionCard icon={Cookie} title="4. Cookies and Tracking Technologies">
              <p>
                We use cookies, web beacons, pixel tags, and similar technologies to collect information about your browsing activity on our Site. These technologies help us understand how you use our platform, remember your preferences, and deliver relevant content.
              </p>
              <h3 className="pt-2 font-semibold text-zinc-800">Types of Cookies We Use</h3>
              <ul className="list-inside list-disc space-y-2 pl-1">
                <li><strong>Essential cookies:</strong> Necessary for the Site to function properly. These cannot be disabled.</li>
                <li><strong>Analytics cookies:</strong> Help us understand how visitors use our Site, which pages are most popular, and how users navigate between pages.</li>
                <li><strong>Advertising cookies:</strong> Used to deliver relevant advertisements and measure the effectiveness of advertising campaigns.</li>
                <li><strong>Functional cookies:</strong> Remember your preferences and settings to provide a personalized experience.</li>
              </ul>
              <p>
                Most web browsers allow you to manage cookie preferences through browser settings. You can block or delete cookies, though doing so may impact your experience on certain parts of our Site. For more information about cookies and how to control them, visit <span className="text-blue-600">allaboutcookies.org</span>.
              </p>
            </SectionCard>

            <SectionCard icon={Lock} title="5. Data Security">
              <p>
                We implement commercially reasonable administrative, technical, and physical security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. These measures include:
              </p>
              <ul className="list-inside list-disc space-y-2 pl-1">
                <li>SSL/TLS encryption for data transmitted between your browser and our servers</li>
                <li>Secure storage of personal data with access limited to authorized personnel</li>
                <li>Regular security assessments and vulnerability monitoring</li>
                <li>Employee training on data handling and privacy best practices</li>
              </ul>
              <p>
                While we strive to protect your information, no method of transmission over the internet or electronic storage is completely secure. We cannot guarantee absolute security, but we are committed to protecting your personal data using industry-standard safeguards.
              </p>
            </SectionCard>

            <SectionCard icon={CheckCircle} title="6. Your Rights and Choices">
              <p>
                Depending on your state of residence, you may have specific rights concerning your personal information. These rights may include:
              </p>
              <ul className="list-inside list-disc space-y-2 pl-1">
                <li><strong>Right to access:</strong> Request a copy of the personal information we hold about you.</li>
                <li><strong>Right to delete:</strong> Request that we delete the personal information we have collected from you, subject to certain exceptions.</li>
                <li><strong>Right to opt-out:</strong> Opt out of the sale or sharing of your personal information with third parties.</li>
                <li><strong>Right to correct:</strong> Request that we correct inaccurate personal information.</li>
                <li><strong>Right to non-discrimination:</strong> We will not treat you differently for exercising your privacy rights.</li>
              </ul>
              <h3 className="pt-2 font-semibold text-zinc-800">California Residents (CCPA/CPRA)</h3>
              <p>
                If you are a California resident, you have additional rights under the California Consumer Privacy Act (CCPA) and the California Privacy Rights Act (CPRA). Please visit our CCPA Request page to exercise these rights.
              </p>
              <h3 className="pt-2 font-semibold text-zinc-800">Opting Out of Communications</h3>
              <p>
                You can opt out of marketing emails by clicking the &ldquo;unsubscribe&rdquo; link in any promotional email. To opt out of text messages, reply STOP to any message. To opt out of phone calls, request to be placed on our Do Not Call list during any call or email us at privacy@wellnessblueprint.com.
              </p>
            </SectionCard>

            <SectionCard icon={Globe} title="7. Third-Party Links and Services">
              <p>
                Our Site may contain links to websites and services operated by third parties. We are not responsible for the privacy practices of these external sites. We encourage you to read the privacy policies of any third-party website you visit after leaving our platform. Your interactions with third-party providers, including Partners we connect you with, are governed by those providers&rsquo; own privacy policies and terms of service.
              </p>
            </SectionCard>

            <SectionCard icon={FileText} title="8. Data Retention">
              <p>
                We retain your personal information for as long as necessary to fulfill the purposes described in this Privacy Policy, unless a longer retention period is required or permitted by law. When determining the appropriate retention period, we consider the amount, nature, and sensitivity of the information, the potential risk of harm from unauthorized use or disclosure, and applicable legal requirements.
              </p>
              <p>
                If you request deletion of your data, we will process your request in accordance with applicable law and our internal data retention schedule. Some information may be retained in our backup systems for a limited period or as required for legal compliance purposes.
              </p>
            </SectionCard>

            <SectionCard icon={ShieldCheck} title="9. Children's Privacy">
              <p>
                Our Site and services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children under 18. If we become aware that we have inadvertently collected personal data from a child under 18, we will take steps to delete that information as soon as possible. If you believe that a child has provided us with personal information, please contact us immediately at privacy@wellnessblueprint.com.
              </p>
            </SectionCard>

            <SectionCard icon={FileText} title="10. Changes to This Privacy Policy">
              <p>
                We may update this Privacy Policy from time to time to reflect changes in our practices, technology, legal requirements, or other factors. When we make material changes, we will update the &ldquo;Last Updated&rdquo; date at the top of this page. We encourage you to review this Privacy Policy periodically to stay informed about how we protect your information. Your continued use of the Site after any changes constitutes your acceptance of the updated Privacy Policy.
              </p>
            </SectionCard>

            <SectionCard icon={Mail} title="11. Contact Us">
              <p>
                If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us using the information below:
              </p>
              <div className="rounded-xl border border-zinc-100 bg-zinc-50 p-5">
                <p className="font-semibold text-zinc-800">Wellness Blueprint — Privacy Team</p>
                <p className="mt-2">Email: <a href="mailto:privacy@wellnessblueprint.com" className="text-blue-600 hover:underline">privacy@wellnessblueprint.com</a></p>
                <p>Phone: 1-800-WELLNESS</p>
                <p className="mt-2">Mailing Address:<br />Wellness Blueprint<br />Attn: Privacy &amp; Compliance<br />1200 Avenue of the Americas<br />New York, NY 10036<br />United States</p>
              </div>
              <p className="pt-2 text-sm text-zinc-500">
                We will respond to all privacy inquiries within 30 days of receipt. For CCPA-related requests, we will respond within 45 days as required by California law.
              </p>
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
