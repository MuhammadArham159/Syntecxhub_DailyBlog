import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import { updatePost } from '../store/slices/postSlice'
import { setCategories } from '../store/slices/uiSlice'
import { postService } from '../services/postService'
import { categoryService } from '../services/categoryService'
import Navbar from '../components/common/Navbar'
import RichTextEditor from '../components/editor/RichTextEditor'
import AIAssistant from '../components/editor/AIAssistant'
import CoverImageUploader from '../components/editor/CoverImageUploader'
import { RiSaveLine, RiSendPlaneLine, RiArrowLeftLine } from 'react-icons/ri'
import { PageLoader } from '../components/common/LoadingSpinner'
import toast from 'react-hot-toast'

export default function EditPostPage() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const categories = useSelector((s) => s.ui.categories)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [originalPost, setOriginalPost] = useState(null)
  const [form, setForm] = useState({
    title: '', content: '', category: '', tags: '',
    excerpt: '', metaTitle: '', metaDescription: '',
  })
  const [coverImage, setCoverImage] = useState(null)

  useEffect(() => {
    if (!categories.length) {
      categoryService.getCategories().then((res) => {
        dispatch(setCategories(res.categories))
      }).catch(() => {})
    }
  }, [categories.length, dispatch])

  useEffect(() => {
    postService.getMyPosts().then((res) => {
      const found = res.posts.find((p) => p._id === id)
      if (!found) { toast.error('Post not found'); navigate('/dashboard'); return }
      setOriginalPost(found)
      setForm({
        title: found.title || '',
        content: found.content || '',
        category: found.category?._id || '',
        tags: found.tags?.join(', ') || '',
        excerpt: found.excerpt || '',
        metaTitle: found.metaTitle || '',
        metaDescription: found.metaDescription || '',
      })
      setLoading(false)
    }).catch(() => { navigate('/dashboard') })
  }, [id])

  const handleSubmit = async (status) => {
    if (!form.title.trim()) { toast.error('Title is required'); return }
    if (!form.content || form.content === '<p><br></p>') { toast.error('Content is required'); return }
    setSaving(true)
    const fd = new FormData()
    fd.append('title', form.title)
    fd.append('content', form.content)
    fd.append('category', form.category)
    fd.append('excerpt', form.excerpt)
    fd.append('metaTitle', form.metaTitle)
    fd.append('metaDescription', form.metaDescription)
    fd.append('status', status)
    const tagsArr = form.tags.split(',').map((t) => t.trim()).filter(Boolean).slice(0, 5)
    fd.append('tags', JSON.stringify(tagsArr))
    if (coverImage instanceof File) fd.append('coverImage', coverImage)

    const res = await dispatch(updatePost({ id, data: fd }))
    setSaving(false)
    if (updatePost.fulfilled.match(res)) {
      navigate(`/post/${res.payload.post.slug}`)
    }
  }

  if (loading) return <PageLoader />

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-cream">
        <div className="sticky top-[72px] z-30 bg-cream/95 backdrop-blur-sm border-b border-cream-border">
          <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between gap-4">
            <button onClick={() => navigate(-1)} className="flex items-center gap-2 font-ui text-sm text-ink-light hover:text-ink transition-colors" data-cursor-hover>
              <RiArrowLeftLine size={16} /> Back
            </button>
            <div className="flex items-center gap-2">
              <AIAssistant
                title={form.title}
                content={form.content}
                onInsert={(html) => setForm((f) => ({ ...f, content: f.content + html }))}
                onSEO={(seo) => setForm((f) => ({ ...f, ...seo }))}
              />
              <button onClick={() => handleSubmit('draft')} disabled={saving} className="flex items-center gap-2 px-4 py-2 border border-cream-border rounded-full font-ui text-sm font-medium text-ink-muted hover:border-ink hover:text-ink transition-all" data-cursor-hover>
                <RiSaveLine size={15} /> Draft
              </button>
              <button onClick={() => handleSubmit('published')} disabled={saving} className="flex items-center gap-2 px-5 py-2 bg-gold text-cream rounded-full font-ui text-sm font-semibold hover:bg-gold-dark transition-all disabled:opacity-60" data-cursor-hover>
                {saving ? <span className="w-4 h-4 border-2 border-cream border-t-transparent rounded-full animate-spin" /> : <><RiSendPlaneLine size={15} /> Update</>}
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 pt-10 pb-20">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
            <p className="font-script text-gold text-xl mb-1">Refine your story</p>
            <h1 className="font-editorial text-3xl font-bold text-ink">Editing post</h1>
          </motion.div>

          <div className="grid grid-cols-1 xl:grid-cols-5 gap-10">
            <div className="xl:col-span-3 space-y-6">
              <textarea
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                rows={2}
                className="w-full bg-transparent font-editorial text-4xl md:text-5xl font-bold text-ink placeholder:text-ink/20 outline-none resize-none leading-tight"
              />
              <textarea
                value={form.excerpt}
                onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                placeholder="Brief description..."
                rows={2}
                className="w-full bg-transparent font-reading text-xl text-ink-muted placeholder:text-ink-faint outline-none resize-none italic border-b border-cream-border pb-6"
              />
              <RichTextEditor
                value={form.content}
                onChange={(v) => setForm({ ...form, content: v })}
              />
            </div>

            <div className="xl:col-span-2">
              <div className="sticky top-36 space-y-4">
                <div className="p-6 rounded-3xl bg-white border border-cream-border shadow-card space-y-5">
                  <h3 className="font-editorial font-semibold text-ink">Post settings</h3>

                  <CoverImageUploader value={coverImage} onChange={setCoverImage} preview={originalPost?.coverImage} />

                  <div className="space-y-2">
                    <label className="font-ui text-xs font-semibold text-ink-muted uppercase tracking-widest block">Category</label>
                    <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input-field">
                      <option value="">Choose a category</option>
                      {categories.map((cat) => <option key={cat._id} value={cat._id}>{cat.icon} {cat.name}</option>)}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="font-ui text-xs font-semibold text-ink-muted uppercase tracking-widest block">Tags</label>
                    <input type="text" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} placeholder="tag1, tag2, tag3" className="input-field text-sm" />
                  </div>

                  <div className="space-y-2">
                    <label className="font-ui text-xs font-semibold text-ink-muted uppercase tracking-widest block">SEO Title</label>
                    <input type="text" value={form.metaTitle} onChange={(e) => setForm({ ...form, metaTitle: e.target.value })} className="input-field text-sm" maxLength={60} />
                  </div>

                  <div className="space-y-2">
                    <label className="font-ui text-xs font-semibold text-ink-muted uppercase tracking-widest block">SEO Description</label>
                    <textarea value={form.metaDescription} onChange={(e) => setForm({ ...form, metaDescription: e.target.value })} rows={3} className="input-field text-sm resize-none" maxLength={160} />
                  </div>
                </div>

                <button onClick={() => handleSubmit('published')} disabled={saving} className="w-full flex items-center justify-center gap-2 py-4 bg-gold text-cream rounded-2xl font-ui font-semibold hover:bg-gold-dark transition-all disabled:opacity-60" data-cursor-hover>
                  {saving ? <span className="w-5 h-5 border-2 border-cream border-t-transparent rounded-full animate-spin" /> : <><RiSendPlaneLine size={18} /> Publish update</>}
                </button>
                <button onClick={() => handleSubmit('draft')} disabled={saving} className="w-full flex items-center justify-center gap-2 py-3 border border-cream-border rounded-2xl font-ui text-sm font-medium text-ink-muted hover:border-ink hover:text-ink transition-all" data-cursor-hover>
                  <RiSaveLine size={16} /> Save as draft
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}