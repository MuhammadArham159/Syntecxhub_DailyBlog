import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { RiTwitterXLine, RiGithubLine, RiLinkedinLine } from 'react-icons/ri'

const FOOTER_LINKS = {
  Platform: [
    { label: 'Home', to: '/' },
    { label: 'Browse Stories', to: '/search' },
    { label: 'Write a Post', to: '/create' },
    { label: 'Dashboard', to: '/dashboard' },
  ],
  Discover: [
    { label: 'Technology', to: '/category/technology' },
    { label: 'Web Development', to: '/category/web-development' },
    { label: 'AI & Machine Learning', to: '/category/ai-ml' },
    { label: 'Design', to: '/category/design' },
  ],
  Company: [
    { label: 'Privacy Policy', to: '/privacy' },
    { label: 'Terms of Service', to: '/terms' },
  ],
}

const MARQUEE_WORDS = ['Stories', '✦', 'Ideas', '✦', 'Insights', '✦', 'Perspectives', '✦', 'Knowledge', '✦', 'Wisdom', '✦']

export default function Footer() {
  return (
    <footer className="bg-ink text-cream mt-32">
      <div className="overflow-hidden border-b border-white/10 py-5">
        <div className="marquee-wrapper">
          <div className="marquee-track">
            {MARQUEE_WORDS.map((w, i) => (
              <span key={i} className="font-display text-2xl font-light text-cream/40 shrink-0 whitespace-nowrap">{w}</span>
            ))}
          </div>
          <div className="marquee-track2">
            {MARQUEE_WORDS.map((w, i) => (
              <span key={i} className="font-display text-2xl font-light text-cream/40 shrink-0 whitespace-nowrap">{w}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-6">
              <div className="w-9 h-9 rounded-full bg-gold flex items-center justify-center">
                <span className="font-display text-base text-ink font-semibold">D</span>
              </div>
              <span className="font-display text-2xl font-semibold">
                Daily<span className="text-gold">Blog</span>
              </span>
            </Link>
            <p className="font-reading text-cream/60 leading-relaxed max-w-xs mb-8">
              A space where ideas find their voice. Every story begins with a single thought worth sharing.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: <RiTwitterXLine size={18} />, href: '#' },
                { icon: <RiGithubLine size={18} />, href: '#' },
                { icon: <RiLinkedinLine size={18} />, href: '#' },
              ].map((s, i) => (
                <a 
                  key={i}
                  href={s.href}
                  data-cursor-hover
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-cream/50 hover:text-cream hover:border-gold hover:bg-gold/10 transition-all duration-300"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-12">
            {Object.entries(FOOTER_LINKS).map(([section, links]) => (
              <div key={section}>
                <p className="font-ui text-xs text-cream/30 uppercase tracking-widest mb-5">{section}</p>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        data-cursor-hover
                        className="font-ui text-sm text-cream/60 hover:text-cream hover:translate-x-1 inline-block transition-all duration-200"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-ui text-sm text-cream/30">
            © {new Date().getFullYear()} DailyBlog. All rights reserved.
          </p>
          <p className="font-script text-cream/30 text-lg">
            Made with love for writers everywhere
          </p>
        </div>
      </div>
    </footer>
  )
}