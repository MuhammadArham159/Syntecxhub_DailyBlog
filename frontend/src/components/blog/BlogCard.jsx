import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { RiEyeLine, RiTimeLine, RiHeartLine } from 'react-icons/ri'
import Avatar from '../ui/Avatar'
import Badge from '../ui/Badge'
import { formatDate, formatViews, formatReadTime } from '../../utils/formatters'
import { generateExcerpt } from '../../utils/helpers'
import { CATEGORY_META } from '../../utils/constants'

export default function BlogCard({ post, index = 0, variant = 'default' }) {
  if (!post) return null

  const catMeta = CATEGORY_META[post.category?.slug] || { color: '#C9933A', bg: '#FDF3E3' }

  if (variant === 'horizontal') {
    return (
      <motion.article
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.08, duration: 0.5 }}
        className="group flex gap-5 bg-white rounded-2xl p-4 border border-cream-border hover:shadow-hover hover:-translate-y-0.5 transition-all duration-400"
      >
        {post.coverImage && (
          <Link to={`/post/${post.slug}`} className="shrink-0">
            <img
              src={post.coverImage}
              alt={post.title}
              loading="lazy"
              className="w-28 h-24 object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
            />
          </Link>
        )}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            {post.category && (
              <span className="text-xs font-ui font-medium" style={{ color: catMeta.color }}>
                {post.category.name}
              </span>
            )}
            <span className="text-ink-faint text-xs">·</span>
            <span className="text-xs font-ui text-ink-light">{formatReadTime(post.readTime)}</span>
          </div>
          <Link to={`/post/${post.slug}`}>
            <h3 className="font-editorial font-semibold text-ink line-clamp-2 group-hover:text-gold transition-colors">
              {post.title}
            </h3>
          </Link>
          <div className="flex items-center gap-3 mt-3">
            <Avatar src={post.author?.avatar} name={post.author?.name} size="xs" />
            <span className="font-ui text-xs text-ink-light">{post.author?.name}</span>
            <span className="ml-auto font-ui text-xs text-ink-faint flex items-center gap-1">
              <RiEyeLine size={12} /> {formatViews(post.views)}
            </span>
          </div>
        </div>
      </motion.article>
    )
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="group card-editorial flex flex-col"
    >
      <Link to={`/post/${post.slug}`} className="block overflow-hidden">
        <div className="relative h-52 overflow-hidden bg-cream-warm">
          {post.coverImage ? (
            <img
              src={post.coverImage}
              alt={post.title}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          ) : (
            <div
              className="w-full h-full flex items-center justify-center"
              style={{ background: catMeta.bg }}
            >
              <span className="text-5xl opacity-30">{catMeta.icon || '📝'}</span>
            </div>
          )}
          {post.isFeatured && (
            <div className="absolute top-3 left-3">
              <Badge variant="gold" dot>Featured</Badge>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      </Link>

      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center gap-2 mb-3">
          {post.category && (
            <Link
              to={`/category/${post.category.slug}`}
              className="text-xs font-ui font-semibold uppercase tracking-widest hover:opacity-70 transition-opacity"
              style={{ color: catMeta.color }}
            >
              {post.category.name}
            </Link>
          )}
          <span className="text-ink-faint text-xs">·</span>
          <span className="text-xs font-ui text-ink-light">{formatDate(post.createdAt)}</span>
        </div>

        <Link to={`/post/${post.slug}`} className="flex-1">
          <h2 className="font-editorial font-bold text-lg text-ink leading-snug mb-2 group-hover:text-gold transition-colors duration-300">
            {post.title}
          </h2>
          <p className="font-ui text-sm text-ink-light leading-relaxed line-clamp-2">
            {generateExcerpt(post.content || post.excerpt, 120)}
          </p>
        </Link>

        {post.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {post.tags.slice(0, 3).map((tag) => (
              <Link key={tag} to={`/search?q=${tag}`} className="tag-pill text-xs">#{tag}</Link>
            ))}
          </div>
        )}

        <div className="flex items-center gap-3 mt-4 pt-4 border-t border-cream-border">
          <Link to={`/profile/${post.author?._id}`} className="flex items-center gap-2 min-w-0">
            <Avatar src={post.author?.avatar} name={post.author?.name} size="sm" />
            <span className="font-ui text-xs font-medium text-ink-muted truncate">{post.author?.name}</span>
          </Link>
          <div className="ml-auto flex items-center gap-3 shrink-0">
            <span className="flex items-center gap-1 text-xs font-ui text-ink-faint">
              <RiEyeLine size={13} /> {formatViews(post.views)}
            </span>
            <span className="flex items-center gap-1 text-xs font-ui text-ink-faint">
              <RiTimeLine size={13} /> {formatReadTime(post.readTime)}
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  )
}