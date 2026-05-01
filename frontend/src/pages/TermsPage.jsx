import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import ScrollReveal from '../components/animations/ScrollReveal'

const TERMS = [
  { title: 'Acceptance of Terms', content: 'By accessing or using DailyBlog, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our platform. We reserve the right to update these terms at any time, with notice provided through the platform.' },
  { title: 'Your Account', content: 'You are responsible for maintaining the confidentiality of your account credentials. You must be at least 13 years of age to create an account. You agree to provide accurate information and keep it up to date. Accounts found to be in violation of our community standards may be suspended or terminated.' },
  { title: 'Content Standards', content: 'You retain ownership of all content you publish on DailyBlog. By publishing, you confirm that you have the right to share that content and that it does not infringe on any third-party rights. Content that is harmful, hateful, fraudulent, or violates applicable laws is strictly prohibited and will be removed.' },
  { title: 'Intellectual Property', content: 'The DailyBlog platform, including its design, features, and underlying systems, is owned by us and protected by intellectual property laws. Writers retain full copyright to their original work published on the platform. Republishing content from other writers without permission is not allowed.' },
  { title: 'Prohibited Conduct', content: 'You agree not to use DailyBlog for spam, harassment, or impersonation. Automated scraping, unauthorized data collection, or attempts to interfere with platform security are strictly prohibited. We reserve the right to take action against any misuse of the platform.' },
  { title: 'Limitation of Liability', content: 'DailyBlog is provided on an "as is" basis. We make no warranties about the availability or reliability of the service. To the extent permitted by law, we are not liable for any indirect or consequential damages arising from your use of the platform.' },
  { title: 'Termination', content: 'You may delete your account at any time. We reserve the right to suspend or terminate accounts that violate these terms. Upon termination, your published content will be removed from the platform within 30 days.' },
]

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-cream">
        <div className="relative pt-32 pb-16 bg-cream-warm border-b border-cream-border overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            <svg className="w-full h-full"><defs><pattern id="tp" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse"><rect x="18" y="18" width="4" height="4" fill="#0D0D0D" rx="1"/></pattern></defs><rect width="100%" height="100%" fill="url(#tp)"/></svg>
          </div>
          <div className="max-w-3xl mx-auto px-6 relative z-10">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <p className="font-script text-gold text-xl mb-3">The rules of the road</p>
              <h1 className="font-display text-display text-ink mb-4">Terms of Service</h1>
              <p className="font-reading text-ink-light">Last updated: January 1, 2025</p>
            </motion.div>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-6 py-20">
          <ScrollReveal>
            <p className="font-reading text-lg text-ink-muted leading-relaxed mb-16 p-8 rounded-3xl bg-cream-warm border border-cream-border">
              These terms govern your use of DailyBlog. We've written them to be as clear and straightforward as possible. If something is unclear, please reach out — we want you to fully understand your rights and responsibilities.
            </p>
          </ScrollReveal>

          <div className="space-y-10">
            {TERMS.map((term, i) => (
              <ScrollReveal key={term.title} delay={i * 0.05}>
                <div className="p-8 rounded-3xl bg-white border border-cream-border">
                  <h2 className="font-editorial text-xl font-bold text-ink mb-4 flex items-center gap-3">
                    <span className="w-7 h-7 rounded-full bg-ink text-cream flex items-center justify-center font-ui text-xs font-bold shrink-0">{i + 1}</span>
                    {term.title}
                  </h2>
                  <p className="font-reading text-ink-muted leading-relaxed">{term.content}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="mt-12 text-center p-8 rounded-3xl bg-gold-pale border border-gold/20">
              <p className="font-reading text-ink-muted mb-4">
                By using DailyBlog, you agree to these Terms of Service.
              </p>
              <p className="font-ui text-sm text-ink-light">
                Questions? <a href="mailto:hello@dailyblog.com" className="text-gold underline hover:text-gold-dark">Get in touch</a>
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
      <Footer />
    </>
  )
}