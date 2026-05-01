import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiArrowDownSLine } from 'react-icons/ri'

export default function Dropdown({ trigger, items = [], align = 'left' }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const alignClass = align === 'right' ? 'right-0' : 'left-0'

  return (
    <div ref={ref} className="relative inline-block">
      <div onClick={() => setOpen(!open)}>{trigger || (
        <button className="flex items-center gap-1 text-sm font-ui text-ink-light hover:text-ink transition-colors">
          Options <RiArrowDownSLine size={16} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
      )}</div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className={`absolute ${alignClass} top-full mt-2 w-48 bg-white rounded-2xl shadow-hover border border-cream-border overflow-hidden z-50`}
          >
            {items.map((item, i) => (
              <button
                key={i}
                onClick={() => { item.onClick?.(); setOpen(false) }}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-ui text-left transition-colors
                  ${item.danger ? 'text-coral hover:bg-coral-pale' : 'text-ink-muted hover:bg-cream-warm hover:text-ink'}`}
              >
                {item.icon && <span className="shrink-0">{item.icon}</span>}
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}