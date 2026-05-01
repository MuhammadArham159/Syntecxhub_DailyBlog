import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Navbar from '../components/common/Navbar'

export default function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-cream flex items-center justify-center px-6">
        <div className="text-center max-w-lg">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative inline-block mb-10">
              <motion.span
                className="font-display font-bold text-[12rem] text-ink/5 leading-none select-none"
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                404
              </motion.span>
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span className="text-7xl">🔦</span>
              </motion.div>
            </div>

            <h1 className="font-editorial text-4xl font-bold text-ink mb-4">
              This page wandered off
            </h1>
            <p className="font-reading text-ink-muted text-lg mb-10 leading-relaxed">
              The story you're looking for doesn't exist here — it may have been moved, deleted, or perhaps it was never written.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button onClick={() => navigate(-1)} className="btn-outline px-8 py-3.5" data-cursor-hover>
                ← Go back
              </button>
              <button onClick={() => navigate('/')} className="btn-primary px-8 py-3.5" data-cursor-hover>
                Return home
              </button>
            </div>

            <div className="mt-16 flex items-center justify-center gap-4 opacity-30">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-2 h-2 rounded-full bg-gold"
                  animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </>
  )
}