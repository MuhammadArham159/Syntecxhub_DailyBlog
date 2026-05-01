import { motion } from 'framer-motion'
import { cn } from '../../utils/helpers'

export default function Button({
  children, variant = 'primary', size = 'md',
  loading = false, disabled = false, className = '',
  onClick, type = 'button', icon, iconRight, ...props
}) {
  const base = 'inline-flex items-center justify-center gap-2 font-ui font-medium tracking-wide rounded-full transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed select-none'

  const variants = {
    primary: 'bg-ink text-cream hover:bg-ink-soft hover:shadow-ink hover:-translate-y-0.5 active:translate-y-0',
    gold: 'bg-gold text-cream hover:bg-gold-dark hover:shadow-gold hover:-translate-y-0.5',
    outline: 'border border-cream-border text-ink hover:border-ink hover:bg-ink hover:text-cream hover:-translate-y-0.5',
    ghost: 'text-ink-light hover:bg-cream-warm hover:text-ink',
    coral: 'bg-coral text-cream hover:bg-coral-dark hover:-translate-y-0.5',
    danger: 'bg-red-50 text-red-600 border border-red-200 hover:bg-red-600 hover:text-white hover:-translate-y-0.5',
    white: 'bg-white text-ink shadow-card hover:shadow-hover hover:-translate-y-0.5',
  }

  const sizes = {
    xs: 'px-3 py-1.5 text-xs',
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
    xl: 'px-10 py-5 text-lg',
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={cn(base, variants[variant], sizes[size], className)}
      whileTap={{ scale: 0.97 }}
      {...props}
    >
      {loading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : icon ? (
        <span className="shrink-0">{icon}</span>
      ) : null}
      {children}
      {iconRight && !loading && <span className="shrink-0">{iconRight}</span>}
    </motion.button>
  )
}