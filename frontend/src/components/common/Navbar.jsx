import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useDispatch } from 'react-redux'
import {
  RiSearchLine, RiPencilLine, RiDashboardLine,
  RiUserLine, RiLogoutBoxLine, RiMenuLine, RiCloseLine,
  RiBookmarkLine
} from 'react-icons/ri'
import { useAuth } from '../../hooks/useAuth'
import { openSearch } from '../../store/slices/uiSlice'
import Avatar from '../ui/Avatar'
import LiveClock from './LiveClock'
import ThemeToggle from './ThemeToggle'
import SearchBar from './SearchBar'
import Dropdown from '../ui/Dropdown'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Stories', to: '/search' },
  { label: 'Categories', to: '/category/technology' },
]

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth()
  const dispatch = useDispatch()
  const location = useLocation()
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMobileOpen(false) }, [location.pathname])

  const userMenuItems = [
    { label: 'Dashboard', icon: <RiDashboardLine size={16} />, onClick: () => navigate('/dashboard') },
    { label: 'My Profile', icon: <RiUserLine size={16} />, onClick: () => navigate(`/profile/${user?._id}`) },
    { label: 'Saved Posts', icon: <RiBookmarkLine size={16} />, onClick: () => navigate('/dashboard?tab=saved') },
    { label: 'Sign Out', icon: <RiLogoutBoxLine size={16} />, onClick: logout, danger: true },
  ]

  return (
    <>
      <SearchBar isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'glass-panel shadow-editorial py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-6">
          <Link to="/" className="flex items-center gap-2.5 shrink-0" data-cursor-hover>
            <div className="w-8 h-8 rounded-full bg-ink flex items-center justify-center">
              <span className="font-display text-sm text-gold font-semibold leading-none">D</span>
            </div>
            <span className="font-display text-xl font-semibold text-ink tracking-tight">
              Daily<span className="text-gold">Blog</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                data-cursor-hover
                className={`px-4 py-2 rounded-full font-ui text-sm font-medium transition-all duration-200 ${
                  location.pathname === link.to
                    ? 'bg-ink text-cream'
                    : 'text-ink-muted hover:text-ink hover:bg-cream-warm'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 ml-auto">
            <LiveClock />

            <button
              onClick={() => setSearchOpen(true)}
              data-cursor-hover
              className="p-2 rounded-full text-ink-light hover:text-ink hover:bg-cream-warm transition-all"
            >
              <RiSearchLine size={20} />
            </button>

            <ThemeToggle />

            {isAuthenticated ? (
              <>
                <Link
                  to="/create"
                  data-cursor-hover
                  className="hidden md:flex items-center gap-2 px-4 py-2 bg-gold text-cream rounded-full font-ui text-sm font-medium hover:bg-gold-dark transition-all hover:-translate-y-0.5"
                >
                  <RiPencilLine size={16} />
                  Write
                </Link>
                <Dropdown
                  trigger={
                    <button data-cursor-hover className="flex items-center gap-2">
                      <Avatar src={user?.avatar} name={user?.name} size="sm" ring />
                    </button>
                  }
                  items={userMenuItems}
                  align="right"
                />
              </>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Link to="/login" data-cursor-hover className="btn-ghost text-sm">Sign in</Link>
                <Link to="/signup" data-cursor-hover className="btn-primary text-sm">Get started</Link>
              </div>
            )}

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-full hover:bg-cream-warm text-ink transition-colors"
              data-cursor-hover
            >
              {mobileOpen ? <RiCloseLine size={22} /> : <RiMenuLine size={22} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-cream-border mt-3 bg-cream/95 backdrop-blur-xl"
            >
              <div className="px-6 py-6 space-y-2">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="block px-4 py-3 rounded-2xl font-ui text-sm font-medium text-ink-muted hover:text-ink hover:bg-cream-warm transition-all"
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="pt-4 border-t border-cream-border space-y-2">
                  {isAuthenticated ? (
                    <>
                      <Link to="/create" className="flex items-center gap-2 px-4 py-3 bg-gold text-cream rounded-2xl font-ui text-sm font-medium">
                        <RiPencilLine size={16} /> Write a story
                      </Link>
                      <Link to="/dashboard" className="block px-4 py-3 rounded-2xl font-ui text-sm text-ink-muted hover:bg-cream-warm">
                        Dashboard
                      </Link>
                      <button onClick={logout} className="w-full text-left px-4 py-3 rounded-2xl font-ui text-sm text-coral hover:bg-coral-pale">
                        Sign out
                      </button>
                    </>
                  ) : (
                    <>
                      <Link to="/login" className="block px-4 py-3 rounded-2xl font-ui text-sm text-ink-muted hover:bg-cream-warm">Sign in</Link>
                      <Link to="/signup" className="block px-4 py-3 bg-ink text-cream rounded-2xl font-ui text-sm font-medium text-center">Get started</Link>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  )
}