import React, { useEffect, useState, useRef } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { useDispatch, useSelector } from 'react-redux'
import { loadUser } from './store/slices/authSlice'
import { setTheme } from './store/slices/uiSlice'
import SplashScreen from './pages/SplashScreen'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import BlogPostPage from './pages/BlogPostPage'
import CreatePostPage from './pages/CreatePostPage'
import EditPostPage from './pages/EditPostPage'
import DashboardPage from './pages/DashboardPage'
import ProfilePage from './pages/ProfilePage'
import CategoryPage from './pages/CategoryPage'
import SearchPage from './pages/SearchPage'
import PrivacyPolicyPage from './pages/PrivacyPolicyPage'
import TermsPage from './pages/TermsPage'
import NotFoundPage from './pages/NotFoundPage'
import ProtectedRoute from './components/auth/ProtectedRoute'
import ScrollToTop from './components/common/ScrollToTop'
import AIChatbot from './components/common/AIChatbot'
import CursorDoodle from './components/animations/CursorDoodle'

// ─── Custom cursor (the gold dot + ring) ───────────────────────────────────
function ElegantCursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)
  const pos     = useRef({ x: -100, y: -100 })
  const ring    = useRef({ x: -100, y: -100 })
  const hovered = useRef(false)
  const rafRef  = useRef(null)

  useEffect(() => {
    const dot    = dotRef.current
    const ringEl = ringRef.current
    if (!dot || !ringEl) return

    const onMove = (e) => { pos.current = { x: e.clientX, y: e.clientY } }

    const onOver = (e) => {
      const el = e.target.closest('a,button,[data-cursor-hover],input,textarea,select,label')
      if (el) {
        hovered.current = true
        dot.style.opacity         = '0'
        ringEl.style.width        = '44px'
        ringEl.style.height       = '44px'
        ringEl.style.background   = 'rgba(201,147,58,0.1)'
        ringEl.style.borderColor  = '#C9933A'
      } else {
        hovered.current = false
        dot.style.opacity         = '1'
        ringEl.style.width        = '28px'
        ringEl.style.height       = '28px'
        ringEl.style.background   = 'transparent'
        ringEl.style.borderColor  = 'rgba(13,13,13,0.22)'
      }
    }

    const animate = () => {
      const spd = 0.1
      ring.current.x += (pos.current.x - ring.current.x) * spd
      ring.current.y += (pos.current.y - ring.current.y) * spd
      if (!hovered.current) {
        dot.style.transform = `translate(${pos.current.x - 4}px,${pos.current.y - 4}px)`
      }
      ringEl.style.transform = `translate(${ring.current.x - 14}px,${ring.current.y - 14}px)`
      rafRef.current = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onOver)
    rafRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <>
      <div
        ref={dotRef}
        style={{
          position: 'fixed', top: 0, left: 0,
          width: 8, height: 8, borderRadius: '50%',
          background: '#C9933A', pointerEvents: 'none',
          zIndex: 99999, transition: 'opacity 0.15s ease',
          willChange: 'transform',
        }}
      />
      <div
        ref={ringRef}
        style={{
          position: 'fixed', top: 0, left: 0,
          width: 28, height: 28, borderRadius: '50%',
          border: '1.5px solid rgba(13,13,13,0.22)',
          background: 'transparent', pointerEvents: 'none',
          zIndex: 99998,
          transition: 'width 0.25s cubic-bezier(0.16,1,0.3,1),height 0.25s cubic-bezier(0.16,1,0.3,1),background 0.25s ease,border-color 0.25s ease',
          willChange: 'transform',
        }}
      />
    </>
  )
}

function AppRoutes() {
  const location = useLocation()
  const dispatch = useDispatch()
  const [showSplash, setShowSplash] = useState(true)

  useEffect(() => {
    dispatch(loadUser())
  }, [dispatch])

  useEffect(() => {
    const saved = localStorage.getItem('dailyblog_theme') || 'light'
    dispatch(setTheme(saved))
    document.documentElement.classList.toggle('dark', saved === 'dark')
  }, [dispatch])

  return (
    <>
      <AnimatePresence>
        {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      </AnimatePresence>

      {!showSplash && (
        <>
          <AIChatbot />
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/"          element={<HomePage />} />
              <Route path="/login"     element={<LoginPage />} />
              <Route path="/signup"    element={<SignupPage />} />
              <Route path="/post/:slug"     element={<BlogPostPage />} />
              <Route path="/category/:slug" element={<CategoryPage />} />
              <Route path="/search"    element={<SearchPage />} />
              <Route path="/privacy"   element={<PrivacyPolicyPage />} />
              <Route path="/terms"     element={<TermsPage />} />
              <Route path="/profile/:id" element={<ProfilePage />} />
              <Route path="/create"    element={<ProtectedRoute><CreatePostPage /></ProtectedRoute>} />
              <Route path="/edit/:id"  element={<ProtectedRoute><EditPostPage /></ProtectedRoute>} />
              <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
              <Route path="*"          element={<NotFoundPage />} />
            </Routes>
          </AnimatePresence>
        </>
      )}
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      {/* ── Fixed particle background — sits behind all page content ── */}
      <CursorDoodle />

      {/* ── Noise texture overlay ────────────────────────────────────── */}
      <div className="noise-overlay" style={{ zIndex: 1 }} />

      {/* ── Custom cursor — always on top ────────────────────────────── */}
      <ElegantCursor />

      {/* ── App shell — must sit above canvas (z-index: 2+) ─────────── */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        <ScrollToTop />
        <AppRoutes />
      </div>
    </BrowserRouter>
  )
}