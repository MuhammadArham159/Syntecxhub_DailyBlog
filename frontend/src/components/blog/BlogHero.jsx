import { useRef, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const BG_IMAGE = 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1400&q=80'

function FloatingParticles() {
  const canvasRef = useRef(null)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let raf
    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)
    const particles = Array.from({ length: 20 }, () => ({
      x: Math.random() * (canvas.width || 1400),
      y: Math.random() * (canvas.height || 600),
      r: Math.random() * 1.8 + 0.4,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      op: Math.random() * 0.18 + 0.04,
      color: ['#43766C', '#B19470', '#76453B', '#C9933A', '#0D0D0D'][Math.floor(Math.random() * 5)],
    }))
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((p) => {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1
        ctx.save()
        ctx.globalAlpha = p.op
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      })
      raf = requestAnimationFrame(animate)
    }
    animate()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [])
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-[2]" />
}

const WORDS = ['illuminate', 'inspire', 'connect', 'challenge', 'endure']

function CyclingWord() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % WORDS.length), 2200)
    return () => clearInterval(t)
  }, [])
  return (
    <span className="relative inline-block" style={{ minWidth: 260 }}>
      <motion.span
        key={WORDS[i]}
        initial={{ y: 35, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -35, opacity: 0 }}
        transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
        className="block"
        style={{ color: '#43766C', fontStyle: 'italic' }}
      >
        {WORDS[i]}
      </motion.span>
    </span>
  )
}

export default function BlogHero() {
  return (
    <section className="relative overflow-hidden bg-cream" style={{ minHeight: '100vh' }}>
      <FloatingParticles />

      <div className="absolute top-1/3 -left-32 w-80 h-80 rounded-full blur-[120px] pointer-events-none z-[1]" style={{ background: '#43766C18' }} />
      <div className="absolute bottom-1/4 -right-32 w-72 h-72 rounded-full blur-[100px] pointer-events-none z-[1]" style={{ background: '#B1947018' }} />
      <div className="absolute top-3/4 left-1/3 w-64 h-64 rounded-full blur-[90px] pointer-events-none z-[1]" style={{ background: '#76453B10' }} />

      <div className="absolute inset-0 opacity-[0.025] z-[1]">
        <svg className="w-full h-full"><defs><pattern id="hero-dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="16" cy="16" r="1" fill="#0D0D0D"/></pattern></defs><rect width="100%" height="100%" fill="url(#hero-dots)"/></svg>
      </div>

      <div
        className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col"
        style={{ minHeight: '100vh', paddingTop: 140, paddingBottom: 60 }}
      >
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2.5 mb-8 px-4 py-2 rounded-full border"
              style={{ borderColor: '#43766C30', background: '#43766C08' }}
            >
              <span className="flex gap-1">
                {[0, 1, 2].map((j) => (
                  <motion.span
                    key={j}
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: '#43766C' }}
                    animate={{ scale: [1, 1.6, 1] }}
                    transition={{ duration: 1.4, repeat: Infinity, delay: j * 0.2 }}
                  />
                ))}
              </span>
              <span className="font-ui text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: '#43766C' }}>
                New stories every day
              </span>
            </motion.div>

            <div className="mb-8" style={{ lineHeight: 1.02 }}>
              <motion.span
                initial={{ opacity: 0, y: 45 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="font-display font-light text-ink block"
                style={{ fontSize: 'clamp(3.2rem, 7.5vw, 6.5rem)' }}
              >
                Ideas that
              </motion.span>
              <motion.div
                initial={{ opacity: 0, y: 45 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <span
                  className="font-display font-light block"
                  style={{ fontSize: 'clamp(3.2rem, 7.5vw, 6.5rem)' }}
                >
                  <CyclingWord />
                </span>
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="font-reading text-lg text-ink-muted max-w-md leading-relaxed mb-10"
            >
              A curated home for developers, designers and thinkers who believe words can change minds.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
              <Link
                to="/signup"
                data-cursor-hover
                className="group inline-flex items-center gap-3 px-8 py-4 rounded-full font-ui font-semibold text-base transition-all duration-300 hover:-translate-y-0.5"
                style={{ background: '#0D0D0D', color: '#FAFAF8' }}
                onMouseEnter={(e) => { e.currentTarget.style.background = '#43766C' }}
                onMouseLeave={(e) => { e.currentTarget.style.background = '#0D0D0D' }}
              >
                Start writing
                <motion.span
                  className="w-5 h-5 rounded-full flex items-center justify-center"
                  style={{ background: 'rgba(255,255,255,0.12)' }}
                  whileHover={{ x: 4 }}
                >
                  →
                </motion.span>
              </Link>
              <Link
                to="/search"
                data-cursor-hover
                className="inline-flex items-center gap-2 px-8 py-4 border border-cream-border rounded-full font-ui font-medium text-base text-ink-muted hover:border-ink hover:text-ink transition-all duration-300"
              >
                Browse stories
              </Link>
            </motion.div>
          </div>

          <div className="hidden lg:flex lg:col-span-5 items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-sm"
            >
              <motion.div
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative bg-white rounded-[1.75rem] shadow-hover border border-cream-border overflow-hidden"
              >
                <div className="h-44 relative overflow-hidden">
                  <img src={BG_IMAGE} alt="Writing" className="w-full h-full object-cover" />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(13,13,13,0.5), transparent)' }} />
                  <div className="absolute bottom-4 left-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full" style={{ background: 'rgba(201,147,58,0.2)', border: '1px solid rgba(201,147,58,0.35)' }}>
                      <span className="w-1.5 h-1.5 rounded-full bg-gold" style={{ animation: 'pulse 2s infinite' }} />
                      <span className="font-ui text-xs text-gold font-semibold">Featured</span>
                    </span>
                  </div>
                </div>
                <div className="p-5 bg-white">
                  <div className="space-y-2 mb-4">
                    <div className="w-full h-3.5 bg-cream-warm rounded-full" />
                    <div className="w-4/5 h-3.5 rounded-full" style={{ background: '#f0ece4' }} />
                  </div>
                  <div className="w-3/5 h-2.5 rounded-full mb-5" style={{ background: '#ebe7df' }} />
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-full" style={{ background: '#43766C' }} />
                    <div className="space-y-1">
                      <div className="w-20 h-2.5 bg-cream-warm rounded-full" />
                      <div className="w-14 h-2 rounded-full" style={{ background: '#ebe7df' }} />
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0], x: [0, 5, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                className="absolute -top-5 -right-7 bg-white rounded-2xl shadow-card border border-cream-border p-3.5 w-36"
              >
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-4 h-4 rounded-full flex items-center justify-center shrink-0" style={{ background: '#43766C' }}>
                    <span className="text-white text-[9px] font-bold">✓</span>
                  </div>
                  <span className="font-ui text-xs font-semibold text-ink">Published!</span>
                </div>
                <p className="font-ui text-[11px] text-ink-faint">2,400 readers</p>
              </motion.div>

              <motion.div
                animate={{ y: [0, -7, 0], x: [0, -4, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
                className="absolute -bottom-5 -left-7 rounded-2xl p-3.5 shadow-ink w-34"
                style={{ background: '#43766C' }}
              >
                <div className="font-mono text-[10px] text-white/70 mb-1">✦ Trending</div>
                <div className="font-ui text-[11px] text-white/85">↑ 340 views today</div>
              </motion.div>

              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
                className="absolute -top-10 -left-10 w-20 h-20 rounded-full border border-cream-border opacity-60"
              />
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="border-t border-cream-border pt-8 mt-4"
        >
          <div className="flex flex-wrap items-center gap-8 md:gap-16">
            {[
              { value: '10K+', label: 'Published stories' },
              { value: '5K+', label: 'Active writers' },
              { value: '50K+', label: 'Monthly readers' },
              { value: '8', label: 'Categories' },
            ].map(({ value, label }) => (
              <div key={label} className="flex items-baseline gap-2">
                <span className="font-display text-3xl font-semibold text-ink">{value}</span>
                <span className="font-ui text-sm text-ink-light">{label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 overflow-hidden z-10">
        <div className="flex overflow-hidden gap-10 py-4 border-t border-cream-border bg-cream/80 backdrop-blur-sm">
          {['Design', '✦', 'Technology', '✦', 'Career', '✦', 'AI & ML', '✦', 'Tutorials', '✦', 'Open Source', '✦'].map((w, idx) => (
            <span key={idx} className="font-display text-base text-ink/25 shrink-0 whitespace-nowrap">{w}</span>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-16 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <div className="w-5 h-8 rounded-full border border-cream-border flex items-start justify-center pt-1.5">
          <motion.div
            animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="w-0.5 h-2.5 rounded-full"
            style={{ background: '#43766C' }}
          />
        </div>
      </motion.div>
    </section>
  )
}