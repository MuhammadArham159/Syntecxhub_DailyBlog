import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { RiSearchLine } from 'react-icons/ri'
import { postService } from '../services/postService'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import BlogCard from '../components/blog/BlogCard'
import { SkeletonGrid } from '../components/common/SkeletonCard'
import { debounce } from '../utils/helpers'

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const q = searchParams.get('q') || ''
  const [query, setQuery] = useState(q)
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)

  const doSearch = async (val) => {
    if (!val.trim()) { setResults([]); setSearched(false); return }
    setLoading(true)
    setSearched(true)
    try {
      const res = await postService.searchPosts(val)
      setResults(res.posts || [])
    } catch { setResults([]) }
    finally { setLoading(false) }
  }

  useEffect(() => { if (q) doSearch(q) }, [q])

  const handleSearch = (e) => {
    e.preventDefault()
    if (query.trim()) {
      setSearchParams({ q: query })
      doSearch(query)
    }
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-cream pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-14">
            <p className="font-script text-gold text-xl mb-3">Find your next read</p>
            <h1 className="font-display text-display text-ink mb-8">Search stories</h1>

            <form onSubmit={handleSearch} className="flex items-center gap-3 bg-white border border-cream-border rounded-full px-6 py-4 shadow-card focus-within:border-gold focus-within:shadow-gold/20 transition-all">
              <RiSearchLine size={22} className="text-gold shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by title, topic, or tag..."
                className="flex-1 bg-transparent font-ui text-base text-ink placeholder:text-ink-faint outline-none"
              />
              <button type="submit" className="btn-primary text-sm px-5 py-2.5 shrink-0" data-cursor-hover>
                Search
              </button>
            </form>
          </motion.div>

          {loading && <SkeletonGrid count={6} />}

          {!loading && searched && results.length === 0 && (
            <div className="text-center py-20">
              <p className="font-editorial text-3xl text-ink mb-3">No results for "{q}"</p>
              <p className="font-ui text-sm text-ink-faint">Try different keywords or browse categories</p>
            </div>
          )}

          {!loading && results.length > 0 && (
            <div>
              <div className="flex items-center gap-3 mb-8">
                <p className="font-ui text-sm text-ink-light">
                  <strong className="text-ink">{results.length}</strong> results for "{q}"
                </p>
                <div className="flex-1 h-px bg-cream-border" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {results.map((post, i) => <BlogCard key={post._id} post={post} index={i} />)}
              </div>
            </div>
          )}

          {!searched && (
            <div className="text-center py-16">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="text-8xl mb-6"
              >
                🔍
              </motion.div>
              <p className="font-editorial text-2xl text-ink-light mb-2">What are you looking for?</p>
              <p className="font-ui text-sm text-ink-faint">Search stories, authors, or topics</p>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  )
}