import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { RiEyeLine, RiEyeOffLine, RiArrowRightLine, RiQuillPenLine } from 'react-icons/ri'
import { useDispatch } from 'react-redux'
import { login } from '../store/slices/authSlice'
import { useAuth } from '../hooks/useAuth'
import DoodleBackground from '../components/animations/DoodleBackground'

function AnimatedPen() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <DoodleBackground variant="auth" />

      <div className="relative z-10 flex flex-col items-center text-center max-w-sm px-8">
        <motion.div
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="mb-10"
        >
          <div className="w-24 h-24 rounded-full bg-gold/15 border border-gold/25 flex items-center justify-center mb-0">
            <motion.div
              animate={{ rotate: [0, -8, 8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <RiQuillPenLine size={44} className="text-gold" />
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
        >
          <h2 className="font-display text-5xl font-light text-cream leading-tight mb-5">
            Good to have<br />you back
          </h2>
          <p className="font-reading italic text-cream/45 text-lg leading-relaxed">
            Your stories are waiting. Pick up where you left off.
          </p>
        </motion.div>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="w-16 h-px bg-gold/40 mt-10 origin-center"
        />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="mt-10 grid grid-cols-3 gap-8"
        >
          {[{ num: '10K+', label: 'Stories' }, { num: '5K+', label: 'Writers' }, { num: '50K+', label: 'Readers' }].map(({ num, label }) => (
            <div key={label} className="text-center">
              <p className="font-display text-2xl font-semibold text-gold">{num}</p>
              <p className="font-ui text-xs text-cream/30 mt-1 uppercase tracking-wider">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-ink to-transparent pointer-events-none" />
    </div>
  )
}

export default function LoginPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const { isAuthenticated, loading } = useAuth()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const from = location.state?.from?.pathname || '/dashboard'

  useEffect(() => {
    if (isAuthenticated) navigate(from, { replace: true })
  }, [isAuthenticated])

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(login(form))
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-cream">
      <div className="hidden lg:block relative bg-ink overflow-hidden">
        <AnimatedPen />
      </div>

      <div className="flex items-center justify-center p-8 lg:p-16 relative">
        <div className="absolute inset-0 opacity-[0.025]">
          <svg className="w-full h-full"><defs><pattern id="lg" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r="1" fill="#0D0D0D"/></pattern></defs><rect width="100%" height="100%" fill="url(#lg)"/></svg>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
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
            <p className="font-script text-gold text-2xl mb-2">Welcome back</p>
            <h1 className="font-editorial text-4xl font-bold text-ink mb-3">Sign in</h1>
            <p className="font-ui text-sm text-ink-light">
              New here?{' '}
              <Link to="/signup" className="text-gold font-medium hover:text-gold-dark underline underline-offset-4 transition-colors">
                Create an account
              </Link>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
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
                  placeholder="Your password"
                  required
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
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.01, y: -1 }}
              whileTap={{ scale: 0.99 }}
              className="w-full flex items-center justify-center gap-3 py-4 bg-ink text-cream rounded-2xl font-ui font-semibold text-base hover:bg-gold transition-all duration-300 disabled:opacity-50 mt-4"
              data-cursor-hover
            >
              {loading
                ? <span className="w-5 h-5 border-2 border-cream border-t-transparent rounded-full animate-spin" />
                : <>Sign in <RiArrowRightLine size={18} /></>
              }
            </motion.button>
          </form>

          <p className="font-ui text-xs text-ink-faint text-center mt-8">
            By signing in you agree to our{' '}
            <Link to="/terms" className="underline hover:text-ink transition-colors">Terms</Link>
            {' '}and{' '}
            <Link to="/privacy" className="underline hover:text-ink transition-colors">Privacy Policy</Link>
          </p>
        </motion.div>
      </div>
    </div>
  )
}