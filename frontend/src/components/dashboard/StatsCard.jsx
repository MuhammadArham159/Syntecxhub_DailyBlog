import { motion } from 'framer-motion'
import { formatNumber } from '../../utils/formatters'

export default function StatsCard({ label, value, icon, color = 'gold', change, index = 0 }) {
  const colors = {
    gold: { bg: 'bg-gold-pale', text: 'text-gold', border: 'border-gold/20', icon: 'bg-gold text-cream' },
    coral: { bg: 'bg-coral-pale', text: 'text-coral', border: 'border-coral/20', icon: 'bg-coral text-cream' },
    sage: { bg: 'bg-sage-pale', text: 'text-sage', border: 'border-sage/20', icon: 'bg-sage text-cream' },
    violet: { bg: 'bg-violet-pale', text: 'text-violet-blog', border: 'border-violet-blog/20', icon: 'bg-violet-blog text-cream' },
  }

  const c = colors[color]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      className={`p-6 rounded-2xl ${c.bg} border ${c.border} flex items-start gap-4`}
    >
      <div className={`w-12 h-12 rounded-2xl ${c.icon} flex items-center justify-center shrink-0`}>
        {icon}
      </div>
      <div>
        <p className="font-ui text-sm text-ink-light mb-1">{label}</p>
        <p className={`font-display text-3xl font-semibold ${c.text}`}>
          {typeof value === 'number' ? formatNumber(value) : value}
        </p>
        {change !== undefined && (
          <p className={`font-ui text-xs mt-1 ${change >= 0 ? 'text-sage' : 'text-coral'}`}>
            {change >= 0 ? '↑' : '↓'} {Math.abs(change)}% this week
          </p>
        )}
      </div>
    </motion.div>
  )
}