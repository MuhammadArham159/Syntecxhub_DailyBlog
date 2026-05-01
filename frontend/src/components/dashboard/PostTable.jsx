import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { RiEditLine, RiDeleteBinLine, RiEyeLine, RiMoreLine } from 'react-icons/ri'
import { useDispatch } from 'react-redux'
import { deletePost, updatePost } from '../../store/slices/postSlice'
import Badge from '../ui/Badge'
import Dropdown from '../ui/Dropdown'
import { formatDate, formatViews } from '../../utils/formatters'

export default function PostTable({ posts = [], loading }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      dispatch(deletePost(id))
    }
  }

  const handlePublish = (post) => {
    const fd = new FormData()
    fd.append('status', post.status === 'published' ? 'draft' : 'published')
    dispatch(updatePost({ id: post._id, data: fd }))
  }

  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="skeleton h-16 rounded-2xl" />
        ))}
      </div>
    )
  }

  if (!posts.length) {
    return (
      <div className="text-center py-20">
        <p className="font-editorial text-2xl text-ink-light mb-2">No posts yet</p>
        <p className="font-ui text-sm text-ink-faint mb-6">Your stories will appear here</p>
        <Link to="/create" className="btn-primary text-sm">Write your first post</Link>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-cream-border">
      <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3 bg-cream-warm border-b border-cream-border">
        <div className="col-span-5"><span className="font-ui text-xs text-ink-faint uppercase tracking-widest">Post</span></div>
        <div className="col-span-2"><span className="font-ui text-xs text-ink-faint uppercase tracking-widest">Status</span></div>
        <div className="col-span-2"><span className="font-ui text-xs text-ink-faint uppercase tracking-widest">Views</span></div>
        <div className="col-span-2"><span className="font-ui text-xs text-ink-faint uppercase tracking-widest">Date</span></div>
        <div className="col-span-1" />
      </div>

      <AnimatePresence>
        {posts.map((post, i) => (
          <motion.div
            key={post._id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ delay: i * 0.05 }}
            className="grid grid-cols-12 gap-4 px-6 py-4 border-b border-cream-border last:border-0 hover:bg-cream-warm transition-colors items-center"
          >
            <div className="col-span-12 md:col-span-5 flex items-center gap-3">
              {post.coverImage && (
                <img src={post.coverImage} alt={post.title} className="w-12 h-9 rounded-lg object-cover shrink-0" />
              )}
              <div className="min-w-0">
                <Link to={`/post/${post.slug}`} className="font-editorial font-semibold text-sm text-ink hover:text-gold transition-colors line-clamp-1 block">
                  {post.title}
                </Link>
                <p className="font-ui text-xs text-ink-light mt-0.5">{post.category?.name}</p>
              </div>
            </div>

            <div className="col-span-4 md:col-span-2">
              <Badge variant={post.status} dot size="sm">{post.status}</Badge>
            </div>

            <div className="col-span-3 md:col-span-2">
              <span className="flex items-center gap-1 font-ui text-sm text-ink-muted">
                <RiEyeLine size={13} /> {formatViews(post.views)}
              </span>
            </div>

            <div className="col-span-4 md:col-span-2">
              <span className="font-ui text-sm text-ink-light">{formatDate(post.createdAt)}</span>
            </div>

            <div className="col-span-1 flex justify-end">
              <Dropdown
                trigger={
                  <button className="p-2 rounded-full hover:bg-cream-border text-ink-light hover:text-ink transition-colors" data-cursor-hover>
                    <RiMoreLine size={16} />
                  </button>
                }
                items={[
                  { label: 'Edit', icon: <RiEditLine size={14} />, onClick: () => navigate(`/edit/${post._id}`) },
                  { label: post.status === 'published' ? 'Unpublish' : 'Publish', icon: <RiEyeLine size={14} />, onClick: () => handlePublish(post) },
                  { label: 'Delete', icon: <RiDeleteBinLine size={14} />, onClick: () => handleDelete(post._id), danger: true },
                ]}
                align="right"
              />
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}