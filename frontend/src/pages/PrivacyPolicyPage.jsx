import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import ScrollReveal from '../components/animations/ScrollReveal'

const SECTIONS = [
  {
    title: 'Information We Collect',
    content: `When you create an account on DailyBlog, we collect information you provide directly to us — your name, email address, and password. When you write and publish stories, we store your content, cover images, and associated metadata such as tags and categories. We also automatically collect certain usage information when you interact with our platform, including your IP address, browser type, and pages visited.`,
  },
  {
    title: 'How We Use Your Information',
    content: `We use the information we collect to operate, maintain, and improve DailyBlog. This includes personalizing your experience, sending you notifications about comments and engagement on your posts, and providing customer support. We analyze usage patterns in aggregate to understand how our community interacts with content, which helps us build better features. We do not sell your personal information to third parties.`,
  },
  {
    title: 'Content You Share',
    content: `When you publish a story on DailyBlog, that content becomes visible to all visitors of our platform. You retain full ownership and copyright of everything you write. By publishing on DailyBlog, you grant us a non-exclusive license to display, distribute, and promote your content within the platform. You can delete your content at any time, and we will remove it from our systems.`,
  },
  {
    title: 'Cookies and Tracking',
    content: `We use essential cookies to keep you signed in and remember your preferences. We do not use advertising cookies or share your browsing behavior with advertising networks. Our analytics are privacy-focused and designed to help us understand how the platform is used without tracking individuals across the web.`,
  },
  {
    title: 'Data Security',
    content: `We take the security of your personal information seriously. Your password is hashed using industry-standard algorithms and is never stored in plain text. We use encrypted connections for all data transmission. Access to user data within our team is strictly limited to those who need it to operate the service.`,
  },
  {
    title: 'Your Rights',
    content: `You have the right to access, update, or delete your personal information at any time through your account settings. You may also request a copy of the data we hold about you. If you choose to delete your account, we will remove your personal information and all content associated with it within 30 days, except where retention is required by law.`,
  },
  {
    title: 'Changes to This Policy',
    content: `We may update this Privacy Policy from time to time. When we make significant changes, we will notify you through the platform or via email. Your continued use of DailyBlog after changes take effect constitutes your acceptance of the updated policy.`,
  },
]

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-cream">
        <div className="relative pt-32 pb-16 bg-ink overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full"><defs><pattern id="pp" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M0 30 Q15 10 30 30 T60 30" stroke="#C9933A" strokeWidth="0.5" fill="none"/></pattern></defs><rect width="100%" height="100%" fill="url(#pp)"/></svg>
          </div>
          <div className="max-w-3xl mx-auto px-6 relative z-10">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <p className="font-script text-gold text-xl mb-3">Your data, your rights</p>
              <h1 className="font-display text-display text-cream mb-4">Privacy Policy</h1>
              <p className="font-reading text-cream/50">Last updated: January 1, 2025</p>
            </motion.div>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-6 py-20">
          <ScrollReveal>
            <p className="font-reading text-lg text-ink-muted leading-relaxed mb-16 p-8 rounded-3xl bg-gold-pale border border-gold/20">
              At DailyBlog, we believe privacy is a fundamental right, not an afterthought. This policy explains clearly and honestly what information we collect, how we use it, and the controls you have over your data.
            </p>
          </ScrollReveal>

          <div className="space-y-12">
            {SECTIONS.map((section, i) => (
              <ScrollReveal key={section.title} delay={i * 0.05}>
                <div className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center shrink-0 font-ui text-sm font-bold text-ink">
                      {i + 1}
                    </div>
                    {i < SECTIONS.length - 1 && <div className="w-px flex-1 bg-cream-border mt-4" />}
                  </div>
                  <div className="pb-8">
                    <h2 className="font-editorial text-2xl font-bold text-ink mb-4">{section.title}</h2>
                    <p className="font-reading text-ink-muted leading-relaxed text-base">{section.content}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="mt-16 p-8 rounded-3xl bg-ink text-center">
              <h3 className="font-editorial text-2xl font-bold text-cream mb-3">Questions about your privacy?</h3>
              <p className="font-reading text-cream/60 mb-6">We're here to help and committed to transparency.</p>
              <a href="mailto:privacy@dailyblog.com" className="btn-gold" data-cursor-hover>
                Contact our team
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
      <Footer />
    </>
  )
}