import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPosts } from '../store/slices/postSlice'
import { setCategories } from '../store/slices/uiSlice'
import { categoryService } from '../services/categoryService'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import BlogCard from '../components/blog/BlogCard'
import ScrollReveal from '../components/animations/ScrollReveal'
import { SkeletonGrid } from '../components/common/SkeletonCard'
import { CATEGORY_META } from '../utils/constants'
import { RiArrowRightLine, RiFireLine, RiCompassLine, RiGridLine, RiListCheck2 } from 'react-icons/ri'

function CategoryHero({ category, meta, total }) {
  return (
    <div className="relative overflow-hidden" style={{ background: '#0D0D0D', minHeight: 320 }}>
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{ background: `radial-gradient(ellipse 80% 60% at 50% 100%, ${meta.color} 0%, transparent 70%)` }}
        />
        <svg className="absolute inset-0 w-full h-full opacity-[0.04]">
          <defs>
            <pattern id="cat-dots" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="14" cy="14" r="1" fill={meta.color} />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cat-dots)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-16">
        <div className="flex items-center gap-2 mb-8 text-sm font-ui">
          <Link to="/" className="text-white/30 hover:text-white/60 transition-colors">Home</Link>
          <span className="text-white/20">/</span>
          <span style={{ color: meta.color }}>Categories</span>
          <span className="text-white/20">/</span>
          <span className="text-white/60">{category?.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
          <div>
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
              className="text-7xl mb-8 inline-block"
            >
              {category?.icon || meta.icon}
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-light text-6xl md:text-7xl text-white leading-none mb-5"
            >
              {category?.name}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="font-reading text-white/50 text-lg max-w-md leading-relaxed"
            >
              {category?.description}
            </motion.p>
          </div>

          <div className="flex flex-wrap gap-4 lg:justify-end">
            {[
              { label: 'Stories', value: total || 0 },
              { label: 'Writers', value: Math.floor((total || 0) * 0.6) + 1 },
              { label: 'Readers', value: (total || 0) * 240 > 0 ? `${((total || 0) * 240 / 1000).toFixed(1)}K` : 0 },
            ].map(({ label, value }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="text-center px-8 py-6 rounded-2xl"
                style={{ background: `${meta.color}12`, border: `1px solid ${meta.color}25` }}
              >
                <p className="font-display text-4xl font-semibold text-white">{value}</p>
                <p className="font-ui text-xs text-white/40 mt-1 uppercase tracking-widest">{label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-16"
        style={{ background: 'linear-gradient(to bottom, transparent, #FAFAF8)' }}
      />
    </div>
  )
}

function AllCategoriesSidebar({ categories, activeSlug }) {
  return (
    <div className="hidden xl:block w-56 shrink-0">
      <div className="sticky top-28 space-y-1">
        <p className="font-ui text-xs text-ink-faint uppercase tracking-widest mb-4 px-3">All categories</p>
        {categories.map((cat) => {
          const m = CATEGORY_META[cat.slug] || { color: '#C9933A', icon: '📝' }
          const isActive = cat.slug === activeSlug
          return (
            <Link
              key={cat._id}
              to={`/category/${cat.slug}`}
              data-cursor-hover
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl font-ui text-sm transition-all duration-200 ${
                isActive
                  ? 'font-semibold'
                  : 'text-ink-muted hover:text-ink hover:bg-cream-warm'
              }`}
              style={isActive ? { color: m.color, background: `${m.color}10` } : {}}
            >
              <span className="text-base leading-none shrink-0">{cat.icon || m.icon}</span>
              <span className="truncate">{cat.name}</span>
              {isActive && (
                <span
                  className="ml-auto w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ background: m.color }}
                />
              )}
            </Link>
          )
        })}
      </div>
    </div>
  )
}

export default function CategoryPage() {
  const { slug } = useParams()
  const dispatch = useDispatch()
  const { posts, loading, total } = useSelector((s) => s.posts)
  const { categories } = useSelector((s) => s.ui)
  const [category, setCategory] = useState(null)
  const [sort, setSort] = useState('newest')
  const [view, setView] = useState('grid')
  const meta = CATEGORY_META[slug] || { color: '#C9933A', bg: '#FDF3E3', icon: '📝' }

  useEffect(() => {
    if (!categories.length) {
      categoryService.getCategories().then((res) => dispatch(setCategories(res.categories))).catch(() => {})
    }
  }, [categories.length, dispatch])

  useEffect(() => {
    categoryService.getCategoryBySlug(slug)
      .then((res) => setCategory(res.category))
      .catch(() => setCategory(null))
  }, [slug])

  useEffect(() => {
    if (category?._id) {
      dispatch(fetchPosts({ category: category._id, sort, limit: 12 }))
    }
  }, [category, sort])

  return (
    <>
      <Navbar />

      <CategoryHero category={category} meta={meta} total={total} />

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex gap-10">
          <AllCategoriesSidebar categories={categories} activeSlug={slug} />

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
              <div>
                <p className="font-ui text-sm text-ink-light">
                  <span className="font-semibold text-ink">{total}</span> {total === 1 ? 'story' : 'stories'} in this category
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 p-1 bg-cream-warm rounded-full border border-cream-border">
                  {[
                    { value: 'newest', icon: <RiCompassLine size={14} />, label: 'Recent' },
                    { value: 'popular', icon: <RiFireLine size={14} />, label: 'Popular' },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => setSort(opt.value)}
                      data-cursor-hover
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-ui text-xs font-medium transition-all ${
                        sort === opt.value ? 'bg-ink text-cream shadow-sm' : 'text-ink-muted hover:text-ink'
                      }`}
                    >
                      {opt.icon} {opt.label}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-1 p-1 bg-cream-warm rounded-full border border-cream-border">
                  <button onClick={() => setView('grid')} data-cursor-hover className={`p-1.5 rounded-full transition-all ${view === 'grid' ? 'bg-ink text-cream' : 'text-ink-muted hover:text-ink'}`}>
                    <RiGridLine size={14} />
                  </button>
                  <button onClick={() => setView('list')} data-cursor-hover className={`p-1.5 rounded-full transition-all ${view === 'list' ? 'bg-ink text-cream' : 'text-ink-muted hover:text-ink'}`}>
                    <RiListCheck2 size={14} />
                  </button>
                </div>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {loading ? (
                <SkeletonGrid count={6} />
              ) : posts.length > 0 ? (
                <motion.div
                  key={`${view}-${slug}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className={view === 'grid'
                    ? 'grid grid-cols-1 md:grid-cols-2 gap-6'
                    : 'flex flex-col gap-4'
                  }
                >
                  {posts.map((post, i) => (
                    <BlogCard
                      key={post._id}
                      post={post}
                      index={i}
                      variant={view === 'list' ? 'horizontal' : 'default'}
                    />
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center py-28 text-center"
                >
                  <motion.div
                    animate={{ y: [0, -12, 0] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="text-8xl mb-8"
                  >
                    {category?.icon || meta.icon}
                  </motion.div>
                  <h3 className="font-editorial text-3xl font-semibold text-ink mb-3">
                    No stories yet
                  </h3>
                  <p className="font-reading text-ink-muted text-lg max-w-sm mb-10">
                    {category?.name} is waiting for its first story. Be the one to start the conversation.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center gap-3">
                    <Link to="/create" data-cursor-hover
                      className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-ui font-semibold text-cream text-base transition-all hover:-translate-y-0.5"
                      style={{ background: meta.color }}
                    >
                      Write in {category?.name}
                      <RiArrowRightLine size={18} />
                    </Link>
                    <Link to="/search" data-cursor-hover className="btn-outline px-8 py-4 text-base">
                      Browse all stories
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <Footer />
    </>
  )
}