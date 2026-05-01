import { cn } from '../../utils/helpers'

export default function Badge({ children, variant = 'default', size = 'sm', className = '', dot = false }) {
  const variants = {
    default: 'bg-cream-warm text-ink-muted border-cream-border',
    gold: 'bg-gold-pale text-gold border-gold/20',
    coral: 'bg-coral-pale text-coral border-coral/20',
    sage: 'bg-sage-pale text-sage border-sage/20',
    violet: 'bg-violet-pale text-violet-blog border-violet-blog/20',
    ink: 'bg-ink text-cream border-ink',
    published: 'bg-sage-pale text-sage border-sage/20',
    draft: 'bg-gold-pale text-gold border-gold/20',
    archived: 'bg-cream-warm text-ink-light border-cream-border',
  }

  const sizes = {
    xs: 'px-2 py-0.5 text-xs',
    sm: 'px-2.5 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
  }

  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 rounded-full font-ui font-medium border tracking-wide',
      variants[variant], sizes[size], className
    )}>
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />}
      {children}
    </span>
  )
}