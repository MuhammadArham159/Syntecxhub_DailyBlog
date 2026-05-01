import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { postService } from '../../services/postService'
import { REACTIONS } from '../../utils/constants'
import toast from 'react-hot-toast'

export default function VibeReactions({ post, onUpdate }) {
  const [reacting, setReacting] = useState(null)

  const handleReact = async (key) => {
    if (reacting) return
    setReacting(key)
    try {
      const res = await postService.reactToPost(post._id, key)
      onUpdate?.(res.reactions)
    } catch {
      toast.error('Could not register your reaction')
    } finally {
      setReacting(null)
    }
  }

  const total = Object.values(post?.reactions || {}).reduce((a, b) => a + b, 0)

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="font-ui text-sm text-ink-light">How did this make you feel?</p>
      <div className="flex items-center gap-3 flex-wrap justify-center">
        {REACTIONS.map(({ key, emoji, label }) => {
          const count = post?.reactions?.[key] || 0
          return (
            <motion.button
              key={key}
              onClick={() => handleReact(key)}
              whileHover={{ scale: 1.15, y: -4 }}
              whileTap={{ scale: 0.9 }}
              disabled={!!reacting}
              data-cursor-hover
              className="flex flex-col items-center gap-1 px-4 py-3 rounded-2xl bg-cream-warm border border-cream-border hover:border-gold hover:bg-gold-pale transition-all duration-200 min-w-[72px]"
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={reacting === key ? 'reacting' : 'idle'}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-2xl leading-none"
                >
                  {emoji}
                </motion.span>
              </AnimatePresence>
              <span className="font-ui text-xs font-semibold text-ink-muted">{count}</span>
              <span className="font-ui text-[10px] text-ink-faint">{label}</span>
            </motion.button>
          )
        })}
      </div>
      {total > 0 && (
        <p className="font-ui text-xs text-ink-faint">{total} reaction{total !== 1 ? 's' : ''} so far</p>
      )}
    </div>
  )
}