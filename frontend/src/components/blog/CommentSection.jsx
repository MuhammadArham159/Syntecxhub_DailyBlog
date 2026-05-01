import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import { RiSendPlaneLine, RiEditLine, RiDeleteBinLine, RiReplyLine } from 'react-icons/ri'
import { fetchComments, addComment, editComment, removeComment } from '../../store/slices/commentSlice'
import { useSocket } from '../../hooks/useSocket'
import { useAuth } from '../../hooks/useAuth'
import Avatar from '../ui/Avatar'
import { formatRelative } from '../../utils/formatters'
import ScrollReveal from '../animations/ScrollReveal'

function CommentItem({ comment, postId, depth = 0 }) {
  const { user, isAuthenticated, isOwner } = useAuth()
  const dispatch = useDispatch()
  const [editing, setEditing] = useState(false)
  const [replying, setReplying] = useState(false)
  const [editText, setEditText] = useState(comment.content)
  const [replyText, setReplyText] = useState('')

  const handleEdit = () => {
    if (!editText.trim()) return
    dispatch(editComment({ postId, commentId: comment._id, data: { content: editText } }))
    setEditing(false)
  }

  const handleReply = () => {
    if (!replyText.trim()) return
    dispatch(addComment({ postId, data: { content: replyText, parentComment: comment._id } }))
    setReplyText('')
    setReplying(false)
  }

  const handleDelete = () => {
    if (window.confirm('Delete this comment?')) {
      dispatch(removeComment({ postId, commentId: comment._id }))
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex gap-3 ${depth > 0 ? 'ml-10 mt-3' : ''}`}
    >
      <Avatar src={comment.author?.avatar} name={comment.author?.name} size="sm" />
      <div className="flex-1 min-w-0">
        <div className="bg-cream-warm rounded-2xl px-4 py-3">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-ui text-sm font-semibold text-ink">{comment.author?.name}</span>
            <span className="font-ui text-xs text-ink-faint">{formatRelative(comment.createdAt)}</span>
            {comment.isEdited && <span className="font-ui text-xs text-ink-faint italic">(edited)</span>}
          </div>
          {editing ? (
            <div className="flex gap-2">
              <textarea
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                rows={2}
                className="flex-1 input-field text-sm resize-none"
              />
              <div className="flex flex-col gap-1">
                <button onClick={handleEdit} className="text-xs px-3 py-1 bg-gold text-cream rounded-full font-ui">Save</button>
                <button onClick={() => setEditing(false)} className="text-xs px-3 py-1 bg-cream-border text-ink-muted rounded-full font-ui">Cancel</button>
              </div>
            </div>
          ) : (
            <p className="font-ui text-sm text-ink-muted leading-relaxed">{comment.content}</p>
          )}
        </div>

        <div className="flex items-center gap-3 mt-1 px-2">
          {isAuthenticated && depth === 0 && (
            <button onClick={() => setReplying(!replying)} className="flex items-center gap-1 text-xs font-ui text-ink-faint hover:text-ink transition-colors">
              <RiReplyLine size={13} /> Reply
            </button>
          )}
          {isOwner(comment.author?._id) && (
            <>
              <button onClick={() => setEditing(!editing)} className="flex items-center gap-1 text-xs font-ui text-ink-faint hover:text-gold transition-colors">
                <RiEditLine size={13} /> Edit
              </button>
              <button onClick={handleDelete} className="flex items-center gap-1 text-xs font-ui text-ink-faint hover:text-coral transition-colors">
                <RiDeleteBinLine size={13} /> Delete
              </button>
            </>
          )}
        </div>

        {replying && (
          <div className="flex gap-2 mt-2 ml-2">
            <input
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="Write a reply..."
              className="flex-1 input-field text-sm py-2"
              onKeyDown={(e) => { if (e.key === 'Enter') handleReply() }}
            />
            <button onClick={handleReply} className="p-2 bg-ink text-cream rounded-full hover:bg-gold transition-colors">
              <RiSendPlaneLine size={14} />
            </button>
          </div>
        )}

        {comment.replies?.length > 0 && (
          <div className="mt-2 space-y-2">
            {comment.replies.map((reply) => (
              <CommentItem key={reply._id || reply} comment={reply} postId={postId} depth={depth + 1} />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default function CommentSection({ postId }) {
  const dispatch = useDispatch()
  const { comments, loading, submitting } = useSelector((s) => s.comments)
  const { isAuthenticated, user } = useAuth()
  const [text, setText] = useState('')
  useSocket(postId)

  useEffect(() => {
    if (postId) dispatch(fetchComments(postId))
  }, [postId, dispatch])

  const handleSubmit = () => {
    if (!text.trim()) return
    dispatch(addComment({ postId, data: { content: text } }))
    setText('')
  }

  return (
    <ScrollReveal>
      <section className="mt-20">
        <div className="flex items-center gap-4 mb-8">
          <h3 className="font-editorial font-bold text-2xl text-ink">
            Thoughts <span className="text-gold">({comments.length})</span>
          </h3>
          <div className="flex-1 h-px bg-cream-border" />
        </div>

        {isAuthenticated ? (
          <div className="flex gap-3 mb-10">
            <Avatar src={user?.avatar} name={user?.name} size="md" />
            <div className="flex-1">
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Share your thoughts on this story..."
                rows={3}
                className="input-field resize-none text-sm w-full"
                onKeyDown={(e) => { if (e.key === 'Enter' && e.ctrlKey) handleSubmit() }}
              />
              <div className="flex items-center justify-between mt-2">
                <span className="font-ui text-xs text-ink-faint">Ctrl + Enter to post</span>
                <button
                  onClick={handleSubmit}
                  disabled={submitting || !text.trim()}
                  className="flex items-center gap-2 px-5 py-2 bg-ink text-cream rounded-full font-ui text-sm font-medium hover:bg-gold transition-all disabled:opacity-50"
                  data-cursor-hover
                >
                  {submitting ? (
                    <span className="w-4 h-4 border-2 border-cream border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <RiSendPlaneLine size={15} />
                  )}
                  Post
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="mb-10 p-6 rounded-2xl bg-cream-warm border border-cream-border text-center">
            <p className="font-ui text-sm text-ink-muted mb-3">Join the conversation</p>
            <a href="/login" className="btn-primary text-sm">Sign in to comment</a>
          </div>
        )}

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex gap-3">
                <div className="skeleton w-9 h-9 rounded-full shrink-0" />
                <div className="flex-1 space-y-2">
                  <div className="skeleton h-4 w-32 rounded" />
                  <div className="skeleton h-16 rounded-2xl" />
                </div>
              </div>
            ))}
          </div>
        ) : comments.length === 0 ? (
          <div className="text-center py-12">
            <p className="font-editorial text-2xl text-ink-light mb-2">No thoughts yet</p>
            <p className="font-ui text-sm text-ink-faint">Be the first to share your perspective</p>
          </div>
        ) : (
          <AnimatePresence>
            <div className="space-y-6">
              {comments.map((comment) => (
                <CommentItem key={comment._id} comment={comment} postId={postId} />
              ))}
            </div>
          </AnimatePresence>
        )}
      </section>
    </ScrollReveal>
  )
}