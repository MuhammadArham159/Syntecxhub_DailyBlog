import { useDispatch, useSelector } from 'react-redux'
import { toggleTheme } from '../../store/slices/uiSlice'
import { motion } from 'framer-motion'
import { RiSunLine, RiMoonLine } from 'react-icons/ri'

export default function ThemeToggle() {
  const dispatch = useDispatch()
  const { theme } = useSelector((s) => s.ui)

  return (
    <button
      onClick={() => dispatch(toggleTheme())}
      className="relative w-12 h-6 rounded-full bg-cream-warm border border-cream-border transition-all duration-300 hover:border-gold"
      data-cursor-hover
    >
      <motion.div
        className="absolute top-0.5 w-5 h-5 rounded-full bg-ink flex items-center justify-center"
        animate={{ left: theme === 'dark' ? '26px' : '2px' }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      >
        {theme === 'dark'
          ? <RiMoonLine size={11} className="text-cream" />
          : <RiSunLine size={11} className="text-cream" />
        }
      </motion.div>
    </button>
  )
}