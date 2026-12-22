import Link from "next/link";
import Image from "next/image";

const sections = [
  {
    h: "1. Agreement and Scope",
    p: [
      `These Website Terms of Use (the "Terms") are a binding agreement between you and AiSound, Inc., a Delaware corporation ("AiSound," "we," "us," or "our"). By accessing or using a website, landing page, waitlist, contact form, investor or media page, or other pre-launch web property that links to these Terms (collectively, the "Website"), you agree to these Terms.`,
      `If you do not agree, do not use the Website. If you access the Website on behalf of an organization, you represent that you have authority to bind that organization to these Terms.`,
    ],
  },
  {
    h: "2. Pre-Launch Information",
    p: [
      `The Website may discuss products, technology, concepts, availability, launch timing, partnerships, features, pricing, territories, integrations, or other plans that are still being developed or finalized. Pre-launch information is provided for general informational purposes and may change at any time without notice.`,
      `Nothing on the Website is a guarantee that a particular product, feature, catalog, commercial relationship, launch date, price, territory, compatibility, or service will be offered or remain available. Final product terms, checkout disclosures, app-store terms, and other service-specific notices will control when applicable.`,
    ],
  },
  {
    h: "3. Permitted Use",
    p: [
      `AiSound grants you a limited, revocable, non-exclusive, non-transferable right to access and use the Website for lawful, personal, informational, or legitimate business-evaluation purposes, subject to these Terms.`,
      `You may not: copy, reproduce, republish, sell, license, or commercially exploit Website content except as permitted by law or with AiSound's written permission; scrape, crawl, harvest, index, extract, or collect Website content or data through automated means except as expressly authorized; reverse engineer, probe, test, or attempt to derive source code, algorithms, models, methods, protected technology, or non-public system behavior; interfere with security, access controls, rate limits, authentication, or the proper operation of the Website; introduce malware, malicious code, denial-of-service activity, or other harmful technical behavior; impersonate another person or organization, submit false information, or use the Website for fraud, harassment, unlawful solicitation, or other unlawful conduct; or use Website content, data, or materials to train or improve a competing artificial-intelligence, audio-personalization, recommendation, or similar product without written permission.`,
    ],
  },
  {
    h: "4. AiSound Intellectual Property",
    p: [
      `The Website and its content, including AiSound names, logos, designs, text, graphics, audio, video, software, interfaces, documentation, technology descriptions, and other materials, are owned by AiSound or its licensors and are protected by applicable intellectual-property laws. Nothing in these Terms transfers ownership or grants a license to AiSound patents, trademarks, trade secrets, copyrights, technology, or other proprietary rights except the limited Website-use right expressly stated above.`,
      `You may not use AiSound names, logos, marks, or confusingly similar branding without prior written permission, except as otherwise permitted by law.`,
    ],
  },
  {
    h: "5. Submissions and Feedback",
    p: [
      `If you voluntarily send AiSound suggestions, ideas, concepts, comments, or other feedback about the Website or AiSound products ("Feedback"), you agree that AiSound may use, modify, and commercialize that Feedback without restriction or compensation. Do not send confidential, proprietary, or third-party information through general Website forms unless AiSound has agreed in writing to receive it confidentially.`,
      `Information you submit through a contact, waitlist, inquiry, or similar form must be accurate and lawful. Your submission does not create an employment, agency, partnership, investment, licensing, or other relationship unless AiSound separately agrees in writing.`,
    ],
  },
  {
    h: "6. Privacy and Communications",
    p: [
      `AiSound's Privacy Policy, when posted and linked from the Website, explains how personal information is collected, used, disclosed, retained, and protected. By submitting your contact information, you authorize AiSound to send service-related responses and, where permitted by law and consistent with your preferences, marketing or launch communications. You may unsubscribe from marketing communications using the method provided in the message.`,
    ],
  },
  {
    h: "7. Third-Party Services and Links",
    p: [
      `The Website may link to or interact with third-party websites, platforms, social networks, app stores, media, service providers, or other external resources. Those third parties may have their own terms and privacy policies. AiSound does not control and is not responsible for third-party content, availability, security, or practices except to the extent required by law or expressly agreed in writing.`,
    ],
  },
  {
    h: "8. Hearing, Wellness, and Informational Disclaimers",
    p: [
      `Website statements concerning sound personalization, hearing-aware experiences, listening preferences, accessibility, wellness, or related technology are provided for general informational and product-description purposes. Unless a specific product is expressly identified as a regulated medical product, Website content is not medical advice, diagnosis, treatment, an audiological evaluation, or a substitute for professional care.`,
      `If you have hearing loss, ear pain, tinnitus, sudden hearing changes, dizziness, or another medical concern, consult a qualified health-care or hearing professional.`,
    ],
  },
  {
    h: "9. No Investment or Professional Advice",
    p: [
      `Nothing on the Website constitutes legal, financial, investment, tax, medical, or other professional advice. Any business, market, financial, performance, growth, partnership, product, or forward-looking information is subject to change and should not be relied upon as a promise, guarantee, or offer to buy or sell securities. Any securities offering, if made, will be made only through the applicable definitive offering materials and in accordance with applicable law.`,
    ],
  },
  {
    h: "10. Website Availability and Changes",
    p: [
      `AiSound may modify, suspend, restrict, replace, or discontinue any part of the Website at any time. The Website may be unavailable because of maintenance, testing, technical failures, third-party outages, security events, or other causes. AiSound does not guarantee uninterrupted, secure, or error-free access.`,
    ],
  },
  {
    h: "11. Disclaimer of Warranties",
    p: [
      `Some jurisdictions do not allow certain warranty disclaimers. This section applies only to the maximum extent permitted by law and does not limit non-waivable rights.`,
      `The Website and all content are provided "as is" and "as available." To the maximum extent permitted by law, AiSound and its affiliates, licensors, and service providers disclaim all express or implied warranties, including warranties of merchantability, fitness for a particular purpose, title, non-infringement, accuracy, availability, and security.`,
      `AiSound does not warrant that Website content is complete, current, error-free, or suitable for a particular purpose, or that any pre-launch product, feature, partnership, commercial term, launch date, or other plan discussed on the Website will occur as described.`,
    ],
  },
  {
    h: "12. Limitation of Liability",
    p: [
      `This section applies only to the maximum extent permitted by law and does not exclude liability that cannot legally be excluded or limited.`,
      `To the maximum extent permitted by law, AiSound, its affiliates, directors, officers, employees, agents, licensors, and service providers will not be liable for indirect, incidental, special, consequential, exemplary, or punitive damages, or for lost profits, lost revenue, lost data, loss of goodwill, business interruption, or cost of substitute services arising out of or relating to the Website or these Terms, even if advised that such damages are possible.`,
      `To the maximum extent permitted by law, AiSound's aggregate liability for all claims arising out of or relating to the Website or these Terms will not exceed the greater of US $100 or the amount, if any, you paid directly to AiSound for access to the Website during the 12 months before the event giving rise to liability.`,
    ],
  },
  {
    h: "13. Indemnification",
    p: [
      `To the extent permitted by law, if your unlawful or unauthorized use of the Website, your submissions, or your violation of these Terms causes a third-party claim, you agree to indemnify and hold harmless AiSound and its affiliates, officers, directors, employees, and agents from resulting claims, losses, liabilities, damages, judgments, costs, and reasonable attorneys' fees. This obligation does not apply to the extent prohibited by applicable consumer law.`,
    ],
  },
  {
    h: "14. Suspension and Termination",
    p: [
      `AiSound may restrict or terminate your access to the Website when reasonably necessary to protect the Website, users, AiSound, third parties, or legal rights; to address security or fraud concerns; or to respond to violations of these Terms or applicable law. Provisions that by their nature should survive termination will survive, including intellectual-property, disclaimer, liability, indemnification, and governing-law provisions.`,
    ],
  },
  {
    h: "15. Governing Law",
    p: [
      `Except to the extent federal law applies or local law gives you non-waivable rights, these Terms are governed by the laws of the State of Utah, without regard to conflict-of-law principles. For disputes relating solely to the Website that are not otherwise required to be heard in another forum by applicable law, you and AiSound consent to jurisdiction in the state courts located in Davis County, Utah, or the United States District Court for the District of Utah, as applicable.`,
    ],
  },
  {
    h: "16. Changes to These Terms",
    p: [
      `AiSound may update these Terms from time to time. The "Last updated" date above will identify the current version. If changes are material, AiSound may provide additional notice where required by law. Your continued use of the Website after updated Terms become effective constitutes acceptance of the revised Terms to the extent permitted by law.`,
    ],
  },
  {
    h: "17. General Terms",
    p: [
      `If any provision of these Terms is found unenforceable, the remaining provisions will remain in effect to the maximum extent permitted by law. AiSound's failure to enforce a provision is not a waiver. You may not assign these Terms without AiSound's written consent; AiSound may assign them in connection with a merger, acquisition, reorganization, financing, sale of assets, or by operation of law, subject to applicable law. These Terms, together with any policies expressly incorporated by reference, constitute the agreement governing your use of the Website.`,
    ],
  },
  {
    h: "18. Contact",
    p: [
      `Questions about these Terms or the Website may be sent to:`,
      `AiSound, Inc.\nEmail: josh@aisound.music`,
    ],
  },
];

function Section({ h, p }: { h: string; p: string[] }) {
  return (
    <div className="mb-10">
      <h3 className="text-lg font-semibold text-white mb-3">{h}</h3>
      {p.map((para, i) => (
        <p
          key={i}
          className="text-[#B7BCC2] text-[15px] leading-relaxed mb-3 whitespace-pre-line"
        >
          {para}
        </p>
      ))}
    </div>
  );
}

export default function TermsPage() {
  return (
    <main style={{ background: "#08090A", minHeight: "100vh" }}>
      <div className="max-w-3xl mx-auto px-6 lg:px-10 pt-16 pb-24">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[#9CA3AF] text-sm hover:text-white transition-colors mb-10"
        >
          ← Back to AuClair
        </Link>

        <Image
          src="/logo.svg"
          alt="AuClair by AiSound"
          width={110}
          height={33}
          className="mb-10"
        />

        <h1
          style={{ color: "#E6C97A" }}
          className="text-3xl sm:text-4xl font-bold mb-3"
        >
          Terms of Use
        </h1>
        <p className="text-[#9CA3AF] text-sm mb-2">Last updated: September 17, 2026</p>
        <div className="mb-10 rounded-lg border border-white/10 bg-white/[0.03] p-5">
          <p className="text-white text-sm font-semibold mb-2">Important scope</p>
          <p className="text-[#B7BCC2] text-[15px] leading-relaxed">
            These Terms govern the public AiSound website and related pre-launch pages,
            forms, and materials that link to them. They do not describe or promise the
            final feature set of any future application, subscription, beta program, or
            other service. Separate or additional terms may apply when those services
            are made available.
          </p>
        </div>

        <div className="border-t border-white/[0.06] pt-12">
          {sections.map((s, i) => (
            <Section key={i} h={s.h} p={s.p} />
          ))}
        </div>

        <div className="border-t border-white/[0.06] pt-8 mt-4 text-[#6B7280] text-xs">
          © {new Date().getFullYear()} AiSound, Inc. All rights reserved.
        </div>
      </div>
    </main>
  );
}
