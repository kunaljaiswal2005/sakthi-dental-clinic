import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

const sections = [
  {
    title: '1. Information We Collect',
    content: `We may collect personal identification information from users in several ways, including when users visit our website, fill out forms (e.g., contact or appointment requests), or engage with features, services, or resources on our site.

Types of information we may collect include: Name, Email address, and Phone number.

Users can visit our site anonymously. We only collect personal data when it is voluntarily submitted by users. Refusing to provide certain personal information may limit access to some site features or services.

We may also gather non-personal identification information, such as: browser type, device details, operating system, internet service provider, and technical data related to user interaction with the site.`,
  },
  {
    title: '2. Cookies',
    content: `Our website may use "cookies" to enhance the user experience. Cookies are small files stored on a user's device for record-keeping purposes and to track preferences or site activity.

Users can set their browser to refuse cookies or alert them when cookies are being used. Please note that disabling cookies may affect some site functionality.`,
  },
  {
    title: '3. How We Use Your Information',
    content: `Collected information may be used for the following purposes:

• To operate and manage the website: Ensuring content displays properly and services run smoothly.
• To improve customer service: Helping us respond to inquiries more efficiently.
• To enhance the website experience: Feedback provided may help us improve content, usability, and performance.
• To communicate via email: We may use the email address to respond to inquiries, appointments, or service updates.`,
  },
  {
    title: '4. Data Security',
    content: `We implement appropriate security measures for data collection, storage, and processing to safeguard your personal information from unauthorized access, alteration, or destruction.`,
  },
  {
    title: '5. Information Sharing',
    content: `We do not sell, trade, or rent personal identification information to third parties.

We may share general demographic data (not linked to any personal information) with trusted partners or affiliates to improve service delivery and site performance.`,
  },
  {
    title: "6. Children's Privacy",
    content: `In compliance with the Children's Online Privacy Protection Act (COPPA), we do not knowingly collect any personal information from children under the age of 13. Our site is not intended to attract users below this age group.`,
  },
  {
    title: '7. Changes to This Policy',
    content: `Sakthi Dental Clinic may update this Privacy Policy from time to time. We encourage users to review this page periodically to stay informed about how we protect your information.`,
  },
  {
    title: '8. Acceptance of Terms',
    content: `By using this website, you agree to this policy. If you do not accept our Privacy Policy, please do not use our website.

Continued use of the site following any updates will be deemed as your acceptance of the revised policy.`,
  },
  {
    title: '9. Contact Us',
    content: `If you have any questions about this Privacy Policy or your interactions with our site, please contact us:

📍 Address: B2/8, SBM Layout, Anthivadi, Hosur, Tamil Nadu 635109, India
📧 Email: info@sakthidentalclinic.in
📞 Phone: +91 9862890897 / +91 9363298118`,
  },
]

export default function PrivacyPolicyPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-28 pb-14 bg-gradient-to-br from-slate-900 to-blue-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center gap-2 text-blue-400 text-sm font-medium mb-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={14} />
            <span className="text-white">Privacy Policy</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">Privacy Policy</h1>
          <p className="text-blue-200/80 text-lg max-w-xl">
            At Sakthi Dental Clinic, we are committed to protecting your privacy.
          </p>
          <p className="mt-3 text-blue-300/60 text-sm">Last updated: January 2025</p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 40L1440 40L1440 15C1200 40 960 0 720 15C480 30 240 0 0 15L0 40Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-600 leading-relaxed mb-10 text-base border-l-4 border-blue-200 pl-5 bg-blue-50 py-4 rounded-r-xl">
              This Privacy Policy outlines how we collect, use, store, and disclose information from visitors and users of our website.
            </p>

            <div className="space-y-10">
              {sections.map((section, i) => (
                <div key={i} className="border-b border-gray-100 pb-10 last:border-0">
                  <h2 className="font-display text-xl font-bold text-gray-900 mb-4">
                    {section.title}
                  </h2>
                  <div className="text-gray-600 leading-relaxed text-sm whitespace-pre-line">
                    {section.content}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 p-6 bg-slate-50 rounded-2xl border border-gray-200">
            <p className="text-sm text-gray-500 text-center">
              Questions about this policy?{' '}
              <Link href="/contact" className="text-blue-600 font-semibold hover:underline">
                Contact us
              </Link>{' '}
              and we&apos;ll be happy to help.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
