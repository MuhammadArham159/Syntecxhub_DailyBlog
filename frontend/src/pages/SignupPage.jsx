import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { RiEyeLine, RiEyeOffLine, RiArrowRightLine, RiStarLine, RiLightbulbLine, RiHeartLine, RiRocketLine } from 'react-icons/ri'
import { useDispatch } from 'react-redux'
import { register } from '../store/slices/authSlice'
import { useAuth } from '../hooks/useAuth'
import DoodleBackground from '../components/animations/DoodleBackground'

function FloatingCards() {
  const cards = [
    { icon: <RiStarLine size={18} />, text: 'Unlimited stories', color: '#C9933A', delay: 0 },
    { icon: <RiLightbulbLine size={18} />, text: 'AI writing help', color: '#7B6FA0', delay: 0.4 },
    { icon: <RiHeartLine size={18} />, text: 'Real-time reactions', color: '#E85D4A', delay: 0.8 },
    { icon: <RiRocketLine size={18} />, text: 'Analytics dashboard', color: '#4A7C59', delay: 1.2 },
  ]

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <DoodleBackground variant="auth" />

      <div className="relative z-10 flex flex-col items-center text-center max-w-xs px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="font-display text-5xl font-light text-cream leading-tight mb-4"
        >
          Your story<br />
          <span className="italic text-gold">starts now</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="font-reading italic text-cream/40 text-base mb-14"
        >
          Join thousands of writers who found their voice
        </motion.p>

        <div className="w-full space-y-3">
          {cards.map((card, i) => (
            <motion.div
              key={card.text}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: card.delay + 0.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-4 p-4 rounded-2xl bg-white/6 border border-white/8 text-left"
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: `${card.color}25`, color: card.color }}
              >
                {card.icon}
              </div>
              <span className="font-ui text-sm text-cream/75">{card.text}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function SignupPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { isAuthenticated, loading } = useAuth()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [showPass, setShowPass] = useState(false)

  useEffect(() => {
    if (isAuthenticated) navigate('/dashboard', { replace: true })
  }, [isAuthenticated])

  const strength = form.password.length === 0 ? 0
    : form.password.length < 6 ? 1
    : form.password.length < 10 ? 2
    : 3
  const strengthLabel = ['', 'Weak', 'Good', 'Strong']
  const strengthColor = ['', 'bg-coral', 'bg-gold', 'bg-sage']

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(register(form))
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-cream">
      <div className="flex items-center justify-center p-8 lg:p-16 relative order-2 lg:order-1">
        <div className="absolute inset-0 opacity-[0.025]">
          <svg className="w-full h-full"><defs><pattern id="sg" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M0 16 Q8 0 16 16 T32 16" stroke="#C9933A" strokeWidth="0.5" fill="none"/></pattern></defs><rect width="100%" height="100%" fill="url(#sg)"/></svg>
        </div>

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-md"
        >
          <Link to="/" className="flex items-center gap-2.5 mb-12">
            <div className="w-8 h-8 rounded-full bg-ink flex items-center justify-center">
              <span className="font-display text-sm text-gold font-semibold leading-none">D</span>
            </div>
            <span className="font-display text-xl font-semibold text-ink">Daily<span className="text-gold">Blog</span></span>
          </Link>

          <div className="mb-10">
            <p className="font-script text-gold text-2xl mb-2">Join us today</p>
            <h1 className="font-editorial text-4xl font-bold text-ink mb-3">Create your account</h1>
            <p className="font-ui text-sm text-ink-light">
              Already a member?{' '}
              <Link to="/login" className="text-gold font-medium hover:text-gold-dark underline underline-offset-4 transition-colors">
                Sign in
              </Link>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <label className="font-ui text-sm font-medium text-ink-muted">Full name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your full name"
                required
                minLength={2}
                className="input-field"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-ui text-sm font-medium text-ink-muted">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                required
                className="input-field"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-ui text-sm font-medium text-ink-muted">Password</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="Min. 6 characters"
                  required
                  minLength={6}
                  className="input-field pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-ink-faint hover:text-ink transition-colors"
                >
                  {showPass ? <RiEyeOffLine size={18} /> : <RiEyeLine size={18} />}
                </button>
              </div>
              {form.password.length > 0 && (
                <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="space-y-2 pt-1">
                  <div className="flex gap-1.5">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-400 ${strength >= i ? strengthColor[strength] : 'bg-cream-border'}`} />
                    ))}
                  </div>
                  <p className={`font-ui text-xs font-medium ${strength === 1 ? 'text-coral' : strength === 2 ? 'text-gold' : 'text-sage'}`}>
                    {strengthLabel[strength]} password
                  </p>
                </motion.div>
              )}
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.01, y: -1 }}
              whileTap={{ scale: 0.99 }}
              className="w-full flex items-center justify-center gap-3 py-4 bg-gold text-cream rounded-2xl font-ui font-semibold text-base hover:bg-gold-dark transition-all duration-300 disabled:opacity-50 mt-4"
              data-cursor-hover
            >
              {loading
                ? <span className="w-5 h-5 border-2 border-cream border-t-transparent rounded-full animate-spin" />
                : <>Create account — free forever <RiArrowRightLine size={18} /></>
              }
            </motion.button>
          </form>

          <p className="font-ui text-xs text-ink-faint text-center mt-8">
            By joining you agree to our{' '}
            <Link to="/terms" className="underline hover:text-ink transition-colors">Terms</Link>
            {' '}and{' '}
            <Link to="/privacy" className="underline hover:text-ink transition-colors">Privacy Policy</Link>
          </p>
        </motion.div>
      </div>

      <div className="hidden lg:block relative bg-ink overflow-hidden order-1 lg:order-2">
        <FloatingCards />
      </div>
    </div>
  )
}