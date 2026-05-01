import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { CATEGORY_META } from '../../utils/constants'
import { RiArrowLeftSLine, RiArrowRightSLine } from 'react-icons/ri'

export default function CategoryFilter({ categories = [], activeSlug = '', onSelect }) {
  const scrollRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const scroll = (dir) => {
    const el = scrollRef.current
    if (!el) return
    el.scrollBy({ left: dir * 200, behavior: 'smooth' })
  }

  const onScroll = () => {
    const el = scrollRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 10)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 10)
  }

  return (
    <div className="relative flex items-center gap-2">
      {canScrollLeft && (
        <button
          onClick={() => scroll(-1)}
          data-cursor-hover
          className="shrink-0 w-8 h-8 rounded-full bg-white border border-cream-border shadow-card flex items-center justify-center text-ink-muted hover:text-ink hover:border-ink transition-all z-10"
        >
          <RiArrowLeftSLine size={16} />
        </button>
      )}

      <div
        ref={scrollRef}
        onScroll={onScroll}
        className="flex items-center gap-2 overflow-x-auto hide-scrollbar flex-nowrap py-1"
        style={{ scrollSnapType: 'x mandatory' }}
      >
        <button
          onClick={() => onSelect?.('')}
          data-cursor-hover
          style={{ scrollSnapAlign: 'start' }}
          className={`shrink-0 px-5 py-2 rounded-full font-ui text-sm font-medium border transition-all duration-200 whitespace-nowrap ${
            !activeSlug
              ? 'bg-ink text-cream border-ink'
              : 'bg-transparent text-ink-muted border-cream-border hover:border-ink-muted hover:text-ink'
          }`}
        >
          All stories
        </button>

        {categories.map((cat, i) => {
          const meta = CATEGORY_META[cat.slug] || { color: '#C9933A' }
          const isActive = activeSlug === cat.slug
          return (
            <motion.button
              key={cat._id}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.03 }}
              onClick={() => onSelect?.(cat.slug)}
              data-cursor-hover
              style={{
                scrollSnapAlign: 'start',
                ...(isActive ? { background: `${meta.color}15`, borderColor: `${meta.color}45`, color: meta.color } : {}),
              }}
              className={`shrink-0 flex items-center gap-2 px-5 py-2 rounded-full font-ui text-sm font-medium border transition-all duration-200 whitespace-nowrap ${
                isActive
                  ? 'border-transparent'
                  : 'bg-transparent text-ink-muted border-cream-border hover:border-ink-muted hover:text-ink'
              }`}
            >
              <span className="text-base leading-none">{cat.icon}</span>
              <span>{cat.name}</span>
            </motion.button>
          )
        })}
      </div>

      {canScrollRight && categories.length > 5 && (
        <button
          onClick={() => scroll(1)}
          data-cursor-hover
          className="shrink-0 w-8 h-8 rounded-full bg-white border border-cream-border shadow-card flex items-center justify-center text-ink-muted hover:text-ink hover:border-ink transition-all z-10"
        >
          <RiArrowRightSLine size={16} />
        </button>
      )}
    </div>
  )
}