import { Metadata } from "next";
import { Phone, MessageSquare, ShieldCheck, BellOff, FileText, Users, AlertCircle, Mail, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "TCPA Compliance & Disclosure | Wellness Blueprint",
  description:
    "Read the Wellness Blueprint TCPA Compliance Disclosure. Understand your rights regarding phone calls, text messages, and how to opt out of communications.",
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
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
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

export default function TCPACompliance() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-violet-50/40 via-white to-zinc-50">
      <div className="container mx-auto px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-4xl">
          {/* Header */}
          <div className="mb-12 text-center">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
              <Phone className="h-7 w-7" />
            </div>
            <h1 className="mb-3 text-3xl font-bold text-zinc-900 md:text-4xl">
              TCPA Compliance &amp; Disclosure
            </h1>
            <p className="text-sm text-zinc-500">Effective Date: January 20, 2026 &middot; Last Updated: February 10, 2026</p>
          </div>

          {/* Intro */}
          <div className="mb-8 rounded-2xl border border-violet-100 bg-violet-50/50 p-6 text-[15px] leading-relaxed text-zinc-700 md:p-8 md:text-base">
            <p>
              The Telephone Consumer Protection Act (TCPA) is a federal law enacted by Congress to protect consumers from unwanted telemarketing calls, text messages, and faxes. Wellness Blueprint is fully committed to complying with the TCPA and all related federal and state regulations governing consumer communications. This disclosure explains how we communicate with you, what consent you provide when using our platform, and how you can opt out at any time.
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-6">
            <SectionCard icon={FileText} title="What Is the TCPA?">
              <p>
                The Telephone Consumer Protection Act (TCPA), codified at 47 U.S.C. &sect; 227, was enacted in 1991 to address growing consumer concerns about unsolicited telemarketing. The TCPA restricts the use of automatic telephone dialing systems (ATDS), artificial or prerecorded voice messages, and unsolicited text messages for marketing purposes.
              </p>
              <p>
                Under the TCPA, businesses must obtain prior express written consent before contacting consumers using automated technology for marketing purposes. The law also requires businesses to honor opt-out requests promptly and maintain an internal Do Not Call list.
              </p>
              <p>
                Wellness Blueprint takes these obligations seriously and has implemented processes to ensure that all communications initiated through our platform comply with TCPA requirements and applicable Federal Communications Commission (FCC) regulations.
              </p>
            </SectionCard>

            <SectionCard icon={CheckCircle} title="Your Express Written Consent">
              <p>
                By submitting your phone number through any form on our Site — including our quote request forms, contact forms, or callback request features — you are providing your prior express written consent to be contacted by Wellness Blueprint and our third-party service providers (&ldquo;Partners&rdquo;). This consent specifically includes:
              </p>
              <ul className="list-inside list-disc space-y-2 pl-1">
                <li><strong>Telephone calls</strong> made using an automatic telephone dialing system (ATDS) or other automated technology</li>
                <li><strong>Calls using artificial or prerecorded voice messages</strong>, including informational and marketing messages</li>
                <li><strong>Text messages (SMS and MMS)</strong> sent using an ATDS or other automated technology</li>
                <li><strong>Contact at the phone number you provided</strong>, even if that number is listed on any internal, corporate, state, or federal Do Not Call registry</li>
              </ul>
              <p>
                Your consent applies to communications from both Wellness Blueprint and any Partners with whom we share your information as part of our matching and referral service. The purpose of these communications may include following up on your service request, providing quotes, sharing relevant service information, and marketing related services.
              </p>
            </SectionCard>

            <SectionCard icon={ShieldCheck} title="Consent Is Not a Condition of Purchase">
              <p>
                <strong>Your consent to receive calls and text messages is not required as a condition of purchasing any goods or services.</strong> You are not required to provide consent to receive automated calls or texts in order to use our platform or to be connected with a service provider.
              </p>
              <p>
                If you prefer not to be contacted via phone or text, you may choose to contact service providers directly through other means. You may also request information via email only by contacting our support team.
              </p>
              <p>
                We want to ensure that all communications are welcome and helpful. Our goal is to connect you with service providers efficiently, and phone and text communications are one way we facilitate that connection — but they are always optional.
              </p>
            </SectionCard>

            <SectionCard icon={MessageSquare} title="Message Frequency and Charges">
              <p>
                When you provide your phone number and consent to receive text messages, you may receive multiple messages related to your service request. Message frequency varies depending on the nature of your inquiry and the number of Partners who may be relevant to your request.
              </p>
              <p>
                Typical message frequency includes:
              </p>
              <ul className="list-inside list-disc space-y-2 pl-1">
                <li>An initial confirmation message acknowledging receipt of your request</li>
                <li>Follow-up messages from one or more Partners regarding your inquiry</li>
                <li>Occasional service-related updates or reminders</li>
              </ul>
              <p>
                <strong>Standard message and data rates may apply.</strong> Messaging charges depend on your wireless carrier and your mobile phone plan. Wellness Blueprint is not responsible for any charges incurred from messages sent to your device. If you have questions about your messaging plan, please contact your wireless carrier.
              </p>
            </SectionCard>

            <SectionCard icon={BellOff} title="How to Opt Out">
              <p>
                You may revoke your consent and opt out of receiving calls and text messages at any time using any of the following methods:
              </p>
              <h3 className="pt-2 font-semibold text-zinc-800">Opt Out of Text Messages</h3>
              <ul className="list-inside list-disc space-y-2 pl-1">
                <li>Reply <strong>STOP</strong> to any text message you receive from us or our Partners</li>
                <li>After replying STOP, you will receive a one-time confirmation message and no further texts will be sent from that sender</li>
              </ul>
              <h3 className="pt-2 font-semibold text-zinc-800">Opt Out of Phone Calls</h3>
              <ul className="list-inside list-disc space-y-2 pl-1">
                <li>During any phone call, verbally request to be placed on our internal Do Not Call list</li>
                <li>Our representative will confirm your request and update your preferences</li>
              </ul>
              <h3 className="pt-2 font-semibold text-zinc-800">Opt Out via Email</h3>
              <ul className="list-inside list-disc space-y-2 pl-1">
                <li>Send an email to <a href="mailto:dnc@wellnessblueprint.com" className="text-violet-600 hover:underline">dnc@wellnessblueprint.com</a> with your phone number and a request to be removed from all call and text lists</li>
                <li>Include &ldquo;Opt-Out Request&rdquo; in the subject line for faster processing</li>
              </ul>
              <p>
                We will process your opt-out request within a reasonable timeframe, typically within 24 to 48 hours. Please note that you may receive one or two additional messages during the processing period.
              </p>
            </SectionCard>

            <SectionCard icon={Users} title="Partner Communications">
              <p>
                When you submit a request through our platform, your contact information may be shared with one or more Partners as described in our Privacy Policy. Once your information has been shared, those Partners may contact you independently.
              </p>
              <p>
                <strong>Important:</strong> Opting out of communications from Wellness Blueprint does not automatically opt you out of communications from Partners who have already received your information. If you wish to stop receiving calls or texts from a specific Partner, you will need to opt out with that Partner directly using their provided opt-out method (typically replying STOP to their texts or requesting removal during a phone call).
              </p>
              <p>
                We require our Partners to maintain their own TCPA compliance programs and to honor consumer opt-out requests promptly. If you experience difficulty opting out of a Partner&rsquo;s communications, please contact us at dnc@wellnessblueprint.com and we will work to resolve the issue.
              </p>
            </SectionCard>

            <SectionCard icon={AlertCircle} title="Our Compliance Commitment">
              <p>
                Wellness Blueprint maintains robust compliance practices to ensure adherence to the TCPA and related regulations. Our compliance measures include:
              </p>
              <ul className="list-inside list-disc space-y-2 pl-1">
                <li>Maintaining an internal Do Not Call list that is honored across all campaigns</li>
                <li>Scrubbing contact lists against the National Do Not Call Registry</li>
                <li>Restricting calling hours to permissible times under federal and state law (generally 8:00 AM to 9:00 PM in the consumer&rsquo;s local time zone)</li>
                <li>Providing clear and conspicuous opt-out instructions in all communications</li>
                <li>Training staff and Partners on TCPA requirements and best practices</li>
                <li>Regularly auditing our communication practices for compliance</li>
              </ul>
            </SectionCard>

            <SectionCard icon={Mail} title="Contact Us">
              <p>
                If you have questions about this TCPA Disclosure, your consent, or how to manage your communication preferences, please contact us:
              </p>
              <div className="rounded-xl border border-zinc-100 bg-zinc-50 p-5">
                <p className="font-semibold text-zinc-800">Wellness Blueprint — Compliance Team</p>
                <p className="mt-2">Do Not Call / Opt-Out Requests: <a href="mailto:dnc@wellnessblueprint.com" className="text-violet-600 hover:underline">dnc@wellnessblueprint.com</a></p>
                <p>General Inquiries: <a href="mailto:compliance@wellnessblueprint.com" className="text-violet-600 hover:underline">compliance@wellnessblueprint.com</a></p>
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
