import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useDispatch, useSelector } from 'react-redux'
import { fetchMyPosts } from '../store/slices/postSlice'
import { useAuth } from '../hooks/useAuth'
import Navbar from '../components/common/Navbar'
import DashboardSidebar from '../components/dashboard/DashboardSidebar'
import PostTable from '../components/dashboard/PostTable'
import ViewsChart from '../components/dashboard/ViewsChart'
import ScrollReveal from '../components/animations/ScrollReveal'
import { formatViews } from '../utils/formatters'
import { RiPencilLine, RiArrowRightLine } from 'react-icons/ri'

function StatCard({ label, value, index, suffix = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      className="bg-white border border-cream-border rounded-2xl p-6"
    >
      <p className="font-ui text-xs text-ink-faint uppercase tracking-widest mb-3">{label}</p>
      <p className="font-display text-4xl font-semibold text-ink">
        {typeof value === 'number' ? formatViews(value) : value}{suffix}
      </p>
    </motion.div>
  )
}

export default function DashboardPage() {
  const dispatch = useDispatch()
  const { user } = useAuth()
  const { myPosts, loading } = useSelector((s) => s.posts)

  useEffect(() => { dispatch(fetchMyPosts()) }, [dispatch])

  const published = myPosts.filter((p) => p.status === 'published').length
  const drafts = myPosts.filter((p) => p.status === 'draft').length
  const totalViews = myPosts.reduce((a, p) => a + (p.views || 0), 0)
  const totalReactions = myPosts.reduce((a, p) => a + Object.values(p.reactions || {}).reduce((x, y) => x + y, 0), 0)

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-cream pt-[72px]">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="flex gap-8">
            <div className="hidden lg:block shrink-0">
              <DashboardSidebar />
            </div>

            <div className="flex-1 min-w-0 space-y-8">
              <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
                <p className="font-script text-gold text-xl mb-1">Your creative space</p>
                <div className="flex items-end justify-between gap-4">
                  <h1 className="font-editorial text-4xl font-bold text-ink">
                    Welcome back, {user?.name?.split(' ')[0]}
                  </h1>
                  <Link to="/create" data-cursor-hover className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-gold text-cream rounded-full font-ui text-sm font-semibold hover:bg-gold-dark transition-all hover:-translate-y-0.5 shrink-0">
                    <RiPencilLine size={16} /> New story
                  </Link>
                </div>
              </motion.div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard label="Total Posts" value={myPosts.length} index={0} />
                <StatCard label="Published" value={published} index={1} />
                <StatCard label="Total Views" value={totalViews} index={2} />
                <StatCard label="Reactions" value={totalReactions} index={3} />
              </div>

              {myPosts.length > 0 && (
                <ScrollReveal>
                  <div className="bg-white border border-cream-border rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-editorial font-semibold text-ink text-lg">Views — Last 30 days</h3>
                      <span className="font-ui text-xs text-ink-faint">Daily breakdown</span>
                    </div>
                    <ViewsChart posts={myPosts} />
                  </div>
                </ScrollReveal>
              )}

              {myPosts.length === 0 && !loading && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-white border border-cream-border rounded-2xl p-12 text-center"
                >
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    className="text-6xl mb-6"
                  >
                    📝
                  </motion.div>
                  <h3 className="font-editorial text-2xl font-semibold text-ink mb-3">Your story awaits</h3>
                  <p className="font-reading text-ink-muted max-w-sm mx-auto mb-8">
                    You haven't published anything yet. Every great writer started with a single post.
                  </p>
                  <Link to="/create" data-cursor-hover className="inline-flex items-center gap-2 px-8 py-4 bg-gold text-cream rounded-full font-ui font-semibold hover:bg-gold-dark transition-all">
                    Write your first story <RiArrowRightLine size={18} />
                  </Link>
                </motion.div>
              )}

              {myPosts.length > 0 && (
                <ScrollReveal>
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <h2 className="font-editorial text-2xl font-semibold text-ink">Your stories</h2>
                      <div className="flex items-center gap-2">
                        <span className="font-ui text-xs text-ink-faint">{published} published · {drafts} drafts</span>
                      </div>
                    </div>
                    <PostTable posts={myPosts} loading={loading} />
                  </div>
                </ScrollReveal>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}