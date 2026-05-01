import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { RiArrowRightLine, RiEyeLine, RiTimeLine } from 'react-icons/ri'
import Avatar from '../ui/Avatar'
import Badge from '../ui/Badge'
import { formatDate, formatViews, formatReadTime } from '../../utils/formatters'
import { generateExcerpt } from '../../utils/helpers'
import { CATEGORY_META } from '../../utils/constants'

export default function FeaturedPost({ post }) {
  if (!post) return null
  const catMeta = CATEGORY_META[post.category?.slug] || { color: '#C9933A', bg: '#FDF3E3' }

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="group relative bg-ink rounded-4xl overflow-hidden cursor-pointer"
      data-cursor-hover
    >
      <Link to={`/post/${post.slug}`} className="block">
        <div className="absolute inset-0">
          {post.coverImage && (
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-1000"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
        </div>

        <div className="relative z-10 p-8 md:p-12 min-h-[480px] flex flex-col justify-end">
          <div className="flex items-center gap-3 mb-4">
            <Badge variant="gold" dot>Featured</Badge>
            {post.category && (
              <span className="text-xs font-ui font-semibold uppercase tracking-widest text-white/60">
                {post.category.name}
              </span>
            )}
          </div>

          <h2 className="font-editorial font-bold text-3xl md:text-4xl lg:text-5xl text-cream leading-tight mb-4 group-hover:text-gold transition-colors duration-500">
            {post.title}
          </h2>

          <p className="font-reading text-cream/70 text-base leading-relaxed mb-6 max-w-xl line-clamp-2">
            {generateExcerpt(post.content || post.excerpt, 180)}
          </p>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar src={post.author?.avatar} name={post.author?.name} size="md" ring />
              <div>
                <p className="font-ui text-sm font-medium text-cream">{post.author?.name}</p>
                <p className="font-ui text-xs text-cream/50">{formatDate(post.createdAt)}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3 text-cream/50 text-xs font-ui">
                <span className="flex items-center gap-1"><RiEyeLine size={13} /> {formatViews(post.views)}</span>
                <span className="flex items-center gap-1"><RiTimeLine size={13} /> {formatReadTime(post.readTime)}</span>
              </div>
              <motion.div
                whileHover={{ x: 4 }}
                className="w-10 h-10 rounded-full bg-gold flex items-center justify-center"
              >
                <RiArrowRightLine size={18} className="text-cream" />
              </motion.div>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  )
}