import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { RiSearchLine, RiCloseLine } from 'react-icons/ri'
import { postService } from '../../services/postService'
import { debounce } from '../../utils/helpers'
import { formatDate } from '../../utils/formatters'

export default function SearchBar({ isOpen, onClose }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const inputRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100)
      setQuery('')
      setResults([])
    }
  }, [isOpen])

  const search = debounce(async (q) => {
    if (!q.trim() || q.length < 2) { setResults([]); return }
    setLoading(true)
    try {
      const res = await postService.searchPosts(q)
      setResults(res.posts || [])
    } catch {
      setResults([])
    } finally {
      setLoading(false)
    }
  }, 400)

  const handleChange = (e) => {
    setQuery(e.target.value)
    search(e.target.value)
  }

  const handleSelect = (slug) => {
    navigate(`/post/${slug}`)
    onClose()
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') onClose()
    if (e.key === 'Enter' && query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query)}`)
      onClose()
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-ink/70 backdrop-blur-md"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.97 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-2xl"
          >
            <div className="bg-white rounded-3xl shadow-ink overflow-hidden border border-cream-border">
              <div className="flex items-center gap-4 px-6 py-5 border-b border-cream-border">
                <RiSearchLine size={22} className="text-gold shrink-0" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={handleChange}
                  onKeyDown={handleKeyDown}
                  placeholder="Search stories, ideas, authors..."
                  className="flex-1 bg-transparent font-ui text-lg text-ink placeholder:text-ink-faint outline-none"
                />
                {loading && (
                  <span className="w-5 h-5 border-2 border-gold border-t-transparent rounded-full animate-spin shrink-0" />
                )}
                <button onClick={onClose} className="p-1 rounded-full hover:bg-cream-warm text-ink-light hover:text-ink transition-colors">
                  <RiCloseLine size={20} />
                </button>
              </div>

              <AnimatePresence mode="wait">
                {results.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    {results.slice(0, 6).map((post, i) => (
                      <motion.button
                        key={post._id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        onClick={() => handleSelect(post.slug)}
                        className="w-full flex items-center gap-4 px-6 py-4 hover:bg-cream-warm transition-colors text-left border-b border-cream-border last:border-0"
                      >
                        {post.coverImage && (
                          <img src={post.coverImage} alt={post.title} className="w-12 h-12 rounded-xl object-cover shrink-0" />
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="font-editorial font-semibold text-ink line-clamp-1">{post.title}</p>
                          <p className="font-ui text-xs text-ink-light mt-0.5">
                            {post.author?.name} · {formatDate(post.createdAt)}
                          </p>
                        </div>
                        {post.category && (
                          <span className="text-xs font-ui text-ink-light bg-cream-warm px-2 py-1 rounded-full shrink-0">
                            {post.category.name}
                          </span>
                        )}
                      </motion.button>
                    ))}
                    {query && (
                      <button
                        onClick={() => { navigate(`/search?q=${encodeURIComponent(query)}`); onClose() }}
                        className="w-full px-6 py-4 text-sm font-ui text-gold hover:bg-gold-pale transition-colors text-left"
                      >
                        View all results for "{query}" →
                      </button>
                    )}
                  </motion.div>
                )}
                {query.length >= 2 && results.length === 0 && !loading && (
                  <div className="px-6 py-8 text-center">
                    <p className="font-editorial text-lg text-ink-muted">No stories found</p>
                    <p className="font-ui text-sm text-ink-light mt-1">Try different keywords</p>
                  </div>
                )}
              </AnimatePresence>

              {!query && (
                <div className="px-6 py-4">
                  <p className="font-ui text-xs text-ink-light mb-3 uppercase tracking-widest">Quick tips</p>
                  <div className="flex flex-wrap gap-2">
                    {['Design', 'Web Dev', 'AI', 'Career', 'Tutorials'].map((tag) => (
                      <button
                        key={tag}
                        onClick={() => { setQuery(tag); search(tag) }}
                        className="tag-pill"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}