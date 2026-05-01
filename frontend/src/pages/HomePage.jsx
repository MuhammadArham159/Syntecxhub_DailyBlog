import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { RiArrowRightLine, RiFireLine, RiCompassLine, RiTimeLine, RiHeartLine, RiEyeLine } from 'react-icons/ri'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPosts, fetchFeaturedPosts } from '../store/slices/postSlice'
import { setCategories } from '../store/slices/uiSlice'
import { usePosts } from '../hooks/usePosts'
import { categoryService } from '../services/categoryService'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import BlogHero from '../components/blog/BlogHero'
import ScrollReveal from '../components/animations/ScrollReveal'
import { CATEGORY_META } from '../utils/constants'
import { MOCK_FEATURED, MOCK_POSTS, MOCK_CATEGORIES } from '../data/mockPosts'

const MARQUEE_WORDS = [
  'Design','✦','Technology','✦','Career','✦','AI & ML','✦',
  'Tutorials','✦','Open Source','✦','Productivity','✦','Web Dev','✦',
]


function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime()
  const days = Math.floor(diff / 86400000)
  if (days === 0) return 'Today'
  if (days === 1) return 'Yesterday'
  if (days < 30)  return `${days}d ago`
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}


function MarqueeStrip() {
  return (
    <div
      className="py-5 bg-gold border-y border-gold-dark/20"
      style={{ position: 'relative', zIndex: 10, overflow: 'hidden' }}
    >
      <div className="flex gap-10" style={{ overflow: 'hidden' }}>
        {['animate-marquee', 'animate-marquee2'].map((cls, k) => (
          <div key={k} className={`flex shrink-0 gap-10 ${cls}`} style={{ minWidth: '100%' }}>
            {MARQUEE_WORDS.map((w, i) => (
              <span key={i} className="font-display text-xl font-light text-ink shrink-0 whitespace-nowrap">{w}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Inline BlogCard (no import needed — matches your design tokens) ───────
function PostCard({ post, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="group relative bg-cream-warm rounded-2xl border border-cream-border overflow-hidden hover:shadow-card transition-all duration-400 flex flex-col"
    >
      {/* Cover */}
      {post.coverImage && (
        <div className="relative overflow-hidden" style={{ height: 200 }}>
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-gold text-ink font-ui text-xs font-semibold">
            {post.category}
          </span>
        </div>
      )}

      {/* Body */}
      <div className="flex flex-col flex-1 p-5">
        {/* Author row */}
        <div className="flex items-center gap-2.5 mb-3">
          <img
            src={post.author.avatar}
            alt={post.author.name}
            className="w-7 h-7 rounded-full object-cover"
          />
          <span className="font-ui text-xs text-ink-muted font-medium">{post.author.name}</span>
          <span className="font-ui text-xs text-ink-faint ml-auto">{timeAgo(post.publishedAt)}</span>
        </div>

        <h3 className="font-editorial font-semibold text-ink text-base leading-snug mb-2 line-clamp-2 group-hover:text-gold transition-colors">
          {post.title}
        </h3>
        <p className="font-reading text-ink-muted text-sm leading-relaxed line-clamp-2 flex-1 mb-4">
          {post.excerpt}
        </p>

        {/* Footer */}
        <div className="flex items-center gap-3 pt-3 border-t border-cream-border">
          <span className="flex items-center gap-1 font-mono text-xs text-ink-faint">
            <RiTimeLine size={12} /> {post.readTime}m
          </span>
          <span className="flex items-center gap-1 font-mono text-xs text-ink-faint">
            <RiEyeLine size={12} /> {post.views.toLocaleString()}
          </span>
          <span className="flex items-center gap-1 font-mono text-xs text-ink-faint ml-auto">
            <RiHeartLine size={12} /> {post.likes.length}
          </span>
        </div>
      </div>
    </motion.article>
  )
}


function FeaturedHeroCard({ post }) {
  if (!post) return null
  return (
    <motion.article
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="group relative rounded-2xl overflow-hidden border border-cream-border bg-cream-warm hover:shadow-card transition-all duration-500 h-full flex flex-col"
      style={{ minHeight: 420 }}
    >
      {post.coverImage && (
        <div className="relative overflow-hidden flex-1" style={{ minHeight: 260 }}>
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            style={{ minHeight: 260 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gold text-ink font-ui text-xs font-semibold mb-3">
              ✦ Featured · {post.category}
            </span>
            <h2 className="font-display font-light text-2xl text-cream leading-tight line-clamp-2">
              {post.title}
            </h2>
          </div>
        </div>
      )}
      <div className="p-5 flex flex-col gap-3">
        <p className="font-reading text-ink-muted text-sm leading-relaxed line-clamp-2">
          {post.excerpt}
        </p>
        <div className="flex items-center gap-3">
          <img src={post.author.avatar} alt={post.author.name} className="w-7 h-7 rounded-full" />
          <span className="font-ui text-xs text-ink-muted">{post.author.name}</span>
          <div className="flex items-center gap-3 ml-auto">
            <span className="flex items-center gap-1 font-mono text-xs text-ink-faint">
              <RiEyeLine size={12} /> {post.views.toLocaleString()}
            </span>
            <span className="flex items-center gap-1 font-mono text-xs text-ink-faint">
              <RiTimeLine size={12} /> {post.readTime}m
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  )
}


function FeaturedSideCard({ post, delay = 0 }) {
  if (!post) return null
  return (
    <motion.article
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="group flex gap-3 p-4 rounded-2xl border border-cream-border bg-cream-warm hover:shadow-card transition-all duration-400 overflow-hidden"
    >
      {post.coverImage && (
        <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </div>
      )}
      <div className="flex flex-col flex-1 min-w-0">
        <span className="font-ui text-[10px] font-semibold text-gold uppercase tracking-wide mb-1">{post.category}</span>
        <h3 className="font-editorial font-semibold text-ink text-sm leading-snug line-clamp-2 group-hover:text-gold transition-colors mb-auto">
          {post.title}
        </h3>
        <div className="flex items-center gap-2 mt-2">
          <img src={post.author.avatar} alt={post.author.name} className="w-5 h-5 rounded-full" />
          <span className="font-ui text-[10px] text-ink-faint truncate">{post.author.name}</span>
          <span className="font-mono text-[10px] text-ink-faint ml-auto">{post.readTime}m read</span>
        </div>
      </div>
    </motion.article>
  )
}


function CategoryShowcase({ categories }) {
  if (!categories.length) return null
  return (
    <section
      className="py-24 bg-ink"
      style={{ position: 'relative', zIndex: 5, overflow: 'hidden' }}
    >
      <div className="absolute inset-0 opacity-[0.035]">
        <svg className="w-full h-full">
          <defs>
            <pattern id="ck" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
              <circle cx="25" cy="25" r="1" fill="#C9933A" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#ck)" />
        </svg>
      </div>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="font-script text-gold text-xl mb-3">Browse by topic</p>
              <h2 className="font-display font-light text-5xl md:text-6xl text-cream leading-none">
                What calls <span className="italic text-gold">to you?</span>
              </h2>
            </div>
            <Link to="/search" data-cursor-hover className="self-start md:self-end inline-flex items-center gap-2 font-ui text-sm text-cream/35 hover:text-gold transition-colors">
              All stories <RiArrowRightLine size={16} />
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {categories.map((cat, i) => {
            const meta = CATEGORY_META?.[cat.slug] || { color: '#C9933A' }
            return (
              <ScrollReveal key={cat._id || i} delay={i * 0.06} direction="scale">
                <Link to={`/category/${cat.slug}`} data-cursor-hover className="block h-full">
                  <motion.div
                    whileHover={{ y: -5 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                    className="group relative p-6 rounded-2xl border border-white/8 bg-white/[0.04] hover:bg-white/[0.08] transition-all duration-400 overflow-hidden flex flex-col"
                    style={{ minHeight: 180 }}
                  >
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                      style={{ background: `radial-gradient(circle at 20% 80%, ${meta.color}18 0%, transparent 65%)` }}
                    />
                    <div className="relative z-10 flex flex-col flex-1">
                      <span className="text-3xl block mb-4">{cat.icon}</span>
                      <h3 className="font-editorial font-semibold text-cream text-base mb-2 group-hover:text-gold transition-colors leading-snug">
                        {cat.name}
                      </h3>
                      <p className="font-ui text-xs text-cream/30 leading-relaxed line-clamp-2 flex-1">
                        {cat.description}
                      </p>
                      <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/6">
                        <span className="font-mono text-xs text-cream/20">{cat.postCount} stories</span>
                        <span className="text-cream/15 group-hover:text-gold/60 transition-colors text-sm">→</span>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}


function EditorialBanner() {
  return (
    <ScrollReveal>
      <div className="relative overflow-hidden rounded-[2.5rem] bg-cream-warm border border-cream-border my-24">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
        <div className="absolute inset-0 opacity-[0.04]">
          <svg className="w-full h-full">
            <defs>
              <pattern id="eb" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
                <circle cx="14" cy="14" r="1" fill="#0D0D0D" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#eb)" />
          </svg>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 relative z-10">
          <div className="p-12 md:p-16 lg:p-20">
            <motion.span
              animate={{ rotate: [0, 6, -4, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="text-5xl block mb-8"
            >✍️</motion.span>
            <p className="font-script text-gold text-2xl mb-4">Your voice matters</p>
            <h2 className="font-display font-light text-5xl text-ink leading-tight mb-6">
              The world needs<br /><span className="italic">your story</span>
            </h2>
            <p className="font-reading text-ink-muted max-w-sm mb-10 leading-relaxed">
              Every great writer started with a blank page. Join thousands who found their voice here.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link to="/signup" data-cursor-hover className="btn-primary px-8 py-4 text-base">Begin writing</Link>
              <Link to="/search"  data-cursor-hover className="btn-outline px-8 py-4 text-base">Read stories</Link>
            </div>
          </div>
          <div className="hidden lg:flex items-center justify-center p-16 relative">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
              className="w-52 h-52 rounded-full border border-cream-border"
            />
            <motion.div
              animate={{ rotate: [360, 0] }}
              transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-[60px] rounded-full border border-gold/20"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-display text-7xl font-light text-ink/8">✦</span>
            </div>
            {[
              { text: `"Start before you're ready."`, top: '8%',  left: '0%',  delay: 0   },
              { text: `"Write with courage."`,        top: '45%', left: '-5%', delay: 0.4 },
              { text: `"One word at a time."`,        top: '75%', left: '10%', delay: 0.8 },
            ].map((q, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: q.delay + 0.5, duration: 0.6 }}
                className="absolute"
                style={{ top: q.top, left: q.left }}
              >
                <div className="bg-white rounded-2xl px-4 py-2.5 shadow-card border border-cream-border whitespace-nowrap">
                  <p className="font-reading italic text-ink-muted text-xs">{q.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </ScrollReveal>
  )
}

export default function HomePage() {
  const dispatch = useDispatch()
  const { posts: livePosts, featuredPosts: liveFeatured, loading } = usePosts()
  const { categories: liveCategories } = useSelector((s) => s.ui)
  const [activeCategory, setActiveCategory] = useState('')
  const [sort, setSort] = useState('newest')

  // Use live data if available, otherwise fall back to mock
  const featuredPosts = liveFeatured?.length  ? liveFeatured  : MOCK_FEATURED
  const categories    = liveCategories?.length ? liveCategories : MOCK_CATEGORIES
  const posts         = livePosts?.length      ? livePosts      : MOCK_POSTS

  useEffect(() => {
    dispatch(fetchFeaturedPosts())
    if (!liveCategories.length) {
      categoryService.getCategories()
        .then((res) => dispatch(setCategories(res.categories)))
        .catch(() => {})
    }
  }, [])

  useEffect(() => {
    const params = { sort, limit: 9 }
    if (activeCategory) {
      const cat = liveCategories.find((c) => c.slug === activeCategory)
      if (cat) params.category = cat._id
    }
    dispatch(fetchPosts(params))
  }, [activeCategory, sort, liveCategories.length])

  return (
    <div style={{ position: 'relative' }}>
      <Navbar />

      {/* Hero */}
      <div style={{ position: 'relative', zIndex: 5 }}>
        <BlogHero />
      </div>

      {/* Marquee */}
      <MarqueeStrip />

      {/* ── Featured stories ─────────────────────────────────────────── */}
      <section
        className="max-w-7xl mx-auto px-6 py-24"
        style={{ position: 'relative', zIndex: 5 }}
      >
        <ScrollReveal>
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="font-script text-gold text-xl mb-2">Hand-picked</p>
              <h2 className="font-display font-light text-5xl text-ink">Featured stories</h2>
            </div>
            <Link to="/search" data-cursor-hover className="inline-flex items-center gap-1.5 font-ui text-sm text-ink-faint hover:text-gold transition-colors">
              See all <RiArrowRightLine size={15} />
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Big left card */}
          <div className="lg:col-span-2">
            <FeaturedHeroCard post={featuredPosts[0]} />
          </div>
          {/* Two small right cards */}
          <div className="flex flex-col gap-4">
            <FeaturedSideCard post={featuredPosts[1]} delay={0.1} />
            <FeaturedSideCard post={featuredPosts[2]} delay={0.2} />

            {/* Stats strip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="mt-auto p-4 rounded-2xl border border-cream-border bg-ink text-cream"
            >
              <p className="font-script text-gold text-sm mb-3">This week on DailyBlog</p>
              <div className="grid grid-cols-3 gap-2 text-center">
                {[
                  { val: '10K+', label: 'Stories' },
                  { val: '5K+',  label: 'Writers' },
                  { val: '50K+', label: 'Readers' },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="font-display text-xl font-light text-gold">{s.val}</p>
                    <p className="font-ui text-[10px] text-cream/40 uppercase tracking-wide">{s.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Category dark section  */}
      <CategoryShowcase categories={categories} />

      {/* ── Latest stories */}
      <section
        className="max-w-7xl mx-auto px-6 py-24"
        style={{ position: 'relative', zIndex: 5 }}
      >
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <div>
              <p className="font-script text-gold text-xl mb-2">Fresh ink</p>
              <h2 className="font-display font-light text-5xl text-ink">Latest stories</h2>
            </div>
            <div className="flex items-center gap-2">
              {[
                { value: 'newest',  label: 'Recent',  icon: <RiCompassLine size={14} /> },
                { value: 'popular', label: 'Trending', icon: <RiFireLine size={14} /> },
              ].map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setSort(opt.value)}
                  data-cursor-hover
                  className={`flex items-center gap-2 px-4 py-2 rounded-full font-ui text-sm font-medium transition-all ${
                    sort === opt.value
                      ? 'bg-ink text-cream'
                      : 'bg-cream-warm text-ink-muted hover:bg-ink hover:text-cream'
                  }`}
                >
                  {opt.icon} {opt.label}
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Category pills */}
        <ScrollReveal>
          <div className="flex flex-wrap gap-2 mb-10">
            <button
              onClick={() => setActiveCategory('')}
              data-cursor-hover
              className={`px-4 py-1.5 rounded-full font-ui text-sm transition-all border ${
                activeCategory === ''
                  ? 'bg-ink text-cream border-ink'
                  : 'bg-transparent text-ink-muted border-cream-border hover:border-ink'
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat._id}
                onClick={() => setActiveCategory(cat.slug)}
                data-cursor-hover
                className={`px-4 py-1.5 rounded-full font-ui text-sm transition-all border ${
                  activeCategory === cat.slug
                    ? 'bg-ink text-cream border-ink'
                    : 'bg-transparent text-ink-muted border-cream-border hover:border-ink'
                }`}
              >
                {cat.icon} {cat.name}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {loading ? (
          // Skeleton shimmer
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array(6).fill(null).map((_, i) => (
              <div key={i} className="rounded-2xl border border-cream-border bg-cream-warm overflow-hidden animate-pulse">
                <div className="h-48 bg-ink/5" />
                <div className="p-5 space-y-3">
                  <div className="h-3 bg-ink/8 rounded-full w-3/4" />
                  <div className="h-3 bg-ink/8 rounded-full w-full" />
                  <div className="h-3 bg-ink/8 rounded-full w-2/3" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post, i) => (
              <PostCard key={post._id} post={post} index={i} />
            ))}
          </div>
        )}

        {posts.length >= 6 && (
          <ScrollReveal>
            <div className="flex justify-center mt-14">
              <Link to="/search" className="btn-outline px-10 py-4 text-base" data-cursor-hover>
                More stories <RiArrowRightLine size={18} />
              </Link>
            </div>
          </ScrollReveal>
        )}
      </section>

      {/* ── Editorial CTA ─────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6" style={{ position: 'relative', zIndex: 5 }}>
        <EditorialBanner />
      </div>

      <Footer />
    </div>
  )
}