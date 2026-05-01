import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { postService } from '../../services/postService'
import { formatDate, formatReadTime } from '../../utils/formatters'
import { CATEGORY_META } from '../../utils/constants'
import ScrollReveal from '../animations/ScrollReveal'

export default function RelatedPosts({ categoryId, currentSlug }) {
  const [posts, setPosts] = useState([])

  useEffect(() => {
    if (!categoryId) return
    postService.getPosts({ category: categoryId, limit: 4 })
      .then((res) => setPosts((res.posts || []).filter((p) => p.slug !== currentSlug).slice(0, 3)))
      .catch(() => {})
  }, [categoryId, currentSlug])

  if (!posts.length) return null

  return (
    <ScrollReveal>
      <section className="mt-20">
        <div className="flex items-center gap-4 mb-8">
          <h3 className="font-editorial font-bold text-2xl text-ink">More to read</h3>
          <div className="flex-1 h-px bg-cream-border" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post, i) => {
            const catMeta = CATEGORY_META[post.category?.slug] || { color: '#C9933A', bg: '#FDF3E3' }
            return (
              <motion.article
                key={post._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group"
              >
                <Link to={`/post/${post.slug}`}>
                  <div className="h-40 rounded-2xl overflow-hidden mb-3 bg-cream-warm">
                    {post.coverImage ? (
                      <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center" style={{ background: catMeta.bg }}>
                        <span className="text-4xl opacity-30">{catMeta.icon}</span>
                      </div>
                    )}
                  </div>
                  <span className="text-xs font-ui font-semibold uppercase tracking-widest" style={{ color: catMeta.color }}>
                    {post.category?.name}
                  </span>
                  <h4 className="font-editorial font-semibold text-ink mt-1 group-hover:text-gold transition-colors line-clamp-2">
                    {post.title}
                  </h4>
                  <p className="font-ui text-xs text-ink-light mt-1">
                    {formatDate(post.createdAt)} · {formatReadTime(post.readTime)}
                  </p>
                </Link>
              </motion.article>
            )
          })}
        </div>
      </section>
    </ScrollReveal>
  )
}