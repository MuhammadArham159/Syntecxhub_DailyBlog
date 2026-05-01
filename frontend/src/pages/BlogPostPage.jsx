import { useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { RiArrowLeftLine, RiShareLine, RiBookmarkLine, RiBookmarkFill } from 'react-icons/ri'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPostBySlug, clearCurrentPost } from '../store/slices/postSlice'
import { clearComments } from '../store/slices/commentSlice'
import { useAuth } from '../hooks/useAuth'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import ReadingProgress from '../components/blog/ReadingProgress'
import CommentSection from '../components/blog/CommentSection'
import RelatedPosts from '../components/blog/RelatedPosts'
import VibeReactions from '../components/blog/VibeReactions'
import PodcastMode from '../components/blog/PodcastMode'
import Avatar from '../components/ui/Avatar'
import Badge from '../components/ui/Badge'
import ScrollReveal from '../components/animations/ScrollReveal'
import { formatDateFull, formatReadTime, formatViews } from '../utils/formatters'
import { CATEGORY_META } from '../utils/constants'
import { updateReactions } from '../store/slices/postSlice'
import toast from 'react-hot-toast'

export default function BlogPostPage() {
  const { slug } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { currentPost: post, loading } = useSelector((s) => s.posts)

  useEffect(() => {
    dispatch(fetchPostBySlug(slug))
    return () => {
      dispatch(clearCurrentPost())
      dispatch(clearComments())
    }
  }, [slug, dispatch])

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: post.title, url: window.location.href })
    } else {
      navigator.clipboard.writeText(window.location.href)
      toast.success('Link copied to clipboard!')
    }
  }

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="max-w-3xl mx-auto px-6 pt-32 pb-20 space-y-6">
          <div className="skeleton h-8 w-32 rounded-full" />
          <div className="skeleton h-16 w-full rounded-2xl" />
          <div className="skeleton h-10 w-3/4 rounded-2xl" />
          <div className="skeleton h-96 w-full rounded-3xl" />
          <div className="space-y-3">
            {[...Array(6)].map((_, i) => <div key={i} className="skeleton h-5 rounded-lg" />)}
          </div>
        </div>
      </>
    )
  }

  if (!post) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="font-editorial text-3xl text-ink mb-4">Story not found</p>
            <Link to="/" className="btn-primary">Go home</Link>
          </div>
        </div>
      </>
    )
  }

  const catMeta = CATEGORY_META[post.category?.slug] || { color: '#C9933A' }

  return (
    <>
      <Helmet>
        <title>{post.metaTitle || post.title} — DailyBlog</title>
        <meta name="description" content={post.metaDescription || post.excerpt} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:image" content={post.coverImage} />
        <meta property="og:type" content="article" />
      </Helmet>

      <ReadingProgress />
      <Navbar />

      <article className="min-h-screen">
        <div className="max-w-3xl mx-auto px-6 pt-32 pb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-ink-light hover:text-ink font-ui text-sm mb-10 transition-colors"
              data-cursor-hover
            >
              <RiArrowLeftLine size={16} /> Back
            </button>

            <div className="flex items-center gap-3 mb-6 flex-wrap">
              {post.category && (
                <Link
                  to={`/category/${post.category.slug}`}
                  className="font-ui text-xs font-bold uppercase tracking-widest hover:opacity-70 transition-opacity"
                  style={{ color: catMeta.color }}
                >
                  {post.category.name}
                </Link>
              )}
              <span className="text-cream-border">·</span>
              <span className="font-ui text-xs text-ink-light">{formatReadTime(post.readTime)}</span>
              <span className="text-cream-border">·</span>
              <span className="font-ui text-xs text-ink-light">{formatViews(post.views)} views</span>
              {post.isFeatured && <Badge variant="gold" dot size="xs">Featured</Badge>}
            </div>

            <h1 className="font-editorial font-bold text-4xl md:text-5xl text-ink leading-tight mb-6 text-balance">
              {post.title}
            </h1>

            {post.excerpt && (
              <p className="font-reading text-xl text-ink-muted leading-relaxed mb-8 italic">
                {post.excerpt}
              </p>
            )}

            <div className="flex items-center justify-between py-6 border-y border-cream-border">
              <Link to={`/profile/${post.author?._id}`} className="flex items-center gap-3" data-cursor-hover>
                <Avatar src={post.author?.avatar} name={post.author?.name} size="md" ring />
                <div>
                  <p className="font-ui text-sm font-semibold text-ink">{post.author?.name}</p>
                  <p className="font-ui text-xs text-ink-light">
                    {formatDateFull(post.createdAt)}
                  </p>
                </div>
              </Link>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleShare}
                  className="p-2.5 rounded-full border border-cream-border hover:border-ink hover:bg-ink hover:text-cream transition-all"
                  data-cursor-hover
                >
                  <RiShareLine size={17} />
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {post.coverImage && (
          <motion.div
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-5xl mx-auto px-6 mb-12"
          >
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full rounded-4xl shadow-editorial object-cover max-h-[520px]"
            />
          </motion.div>
        )}

        <div className="max-w-3xl mx-auto px-6 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="reading-content"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {post.tags?.length > 0 && (
            <ScrollReveal>
              <div className="flex flex-wrap gap-2 mt-12 pt-8 border-t border-cream-border">
                {post.tags.map((tag) => (
                  <Link key={tag} to={`/search?q=${tag}`} className="tag-pill">#{tag}</Link>
                ))}
              </div>
            </ScrollReveal>
          )}

          <ScrollReveal>
            <div className="mt-10 space-y-4">
              <PodcastMode content={post.content} title={post.title} />
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="mt-12 p-8 rounded-3xl bg-cream-warm border border-cream-border text-center">
              <VibeReactions post={post} onUpdate={(reactions) => dispatch(updateReactions(reactions))} />
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="mt-12 p-6 rounded-3xl bg-ink flex flex-col md:flex-row items-center gap-6">
              <Avatar src={post.author?.avatar} name={post.author?.name} size="xl" ring />
              <div className="text-center md:text-left">
                <p className="font-ui text-xs text-cream/40 uppercase tracking-widest mb-1">Written by</p>
                <Link to={`/profile/${post.author?._id}`} data-cursor-hover>
                  <h3 className="font-editorial font-bold text-xl text-cream hover:text-gold transition-colors">
                    {post.author?.name}
                  </h3>
                </Link>
                {post.author?.bio && (
                  <p className="font-reading text-sm text-cream/60 mt-2 max-w-md">{post.author.bio}</p>
                )}
                <div className="flex items-center gap-4 mt-3 justify-center md:justify-start">
                  <span className="font-ui text-xs text-cream/40">{post.author?.followers?.length || 0} followers</span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <RelatedPosts categoryId={post.category?._id} currentSlug={post.slug} />
          <CommentSection postId={post._id} />
        </div>
      </article>

      <Footer />
    </>
  )
}