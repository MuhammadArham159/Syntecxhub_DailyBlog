import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useDispatch, useSelector } from 'react-redux'
import { createPost } from '../store/slices/postSlice'
import { setCategories } from '../store/slices/uiSlice'
import { categoryService } from '../services/categoryService'
import RichTextEditor from '../components/editor/RichTextEditor'
import AIAssistant from '../components/editor/AIAssistant'
import CoverImageUploader from '../components/editor/CoverImageUploader'
import {
  RiSaveLine, RiSendPlaneLine, RiArrowLeftLine,
  RiFileTextLine, RiPriceTagLine, RiSeoLine, RiImageLine, RiInformationLine
} from 'react-icons/ri'
import toast from 'react-hot-toast'

export default function CreatePostPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const categories = useSelector((s) => s.ui.categories)
  const { creating } = useSelector((s) => s.posts)

  const [form, setForm] = useState({
    title: '', content: '', category: '', tags: '',
    excerpt: '', metaTitle: '', metaDescription: '',
  })
  const [coverImage, setCoverImage] = useState(null)
  const [activeTab, setActiveTab] = useState('content')

  const wordCount = form.content.replace(/<[^>]*>/g, '').trim().split(/\s+/).filter(Boolean).length
  const readTime = Math.max(1, Math.ceil(wordCount / 200))

  useEffect(() => {
    window.scrollTo(0, 0)
    if (!categories.length) {
      categoryService.getCategories()
        .then((res) => dispatch(setCategories(res.categories)))
        .catch(() => toast.error('Could not load categories'))
    }
  }, [])

  const handleSEO = (seo) => setForm((f) => ({ ...f, ...seo }))
  const handleInsert = (html) => setForm((f) => ({ ...f, content: f.content + html }))

  const handleSubmit = async (status) => {
    if (!form.title.trim()) { toast.error('Your story needs a title'); return }
    if (!form.content?.trim() || form.content === '<p><br></p>') { toast.error('Write some content first'); return }
    if (!form.category) { toast.error('Choose a category'); return }

    const fd = new FormData()
    fd.append('title', form.title.trim())
    fd.append('content', form.content)
    fd.append('category', form.category)
    fd.append('excerpt', form.excerpt.trim())
    fd.append('metaTitle', form.metaTitle.trim() || form.title.trim())
    fd.append('metaDescription', form.metaDescription.trim())
    fd.append('status', status)
    const tagsArr = form.tags.split(',').map((t) => t.trim()).filter(Boolean).slice(0, 5)
    fd.append('tags', JSON.stringify(tagsArr))
    if (coverImage instanceof File) fd.append('coverImage', coverImage)

    const res = await dispatch(createPost(fd))
    if (createPost.fulfilled.match(res)) {
      toast.success(status === 'published' ? 'Story published!' : 'Saved as draft!')
      navigate(`/post/${res.payload.post.slug}`)
    }
  }

  const TABS = [
    { key: 'content', label: 'Category', icon: <RiFileTextLine size={14} /> },
    { key: 'cover', label: 'Cover', icon: <RiImageLine size={14} /> },
    { key: 'tags', label: 'Tags', icon: <RiPriceTagLine size={14} /> },
    { key: 'meta', label: 'SEO', icon: <RiSeoLine size={14} /> },
  ]

  return (
    <div className="min-h-screen bg-cream" style={{ paddingTop: 72 }}>
      <div
        className="fixed left-0 right-0 z-30 bg-cream/96 backdrop-blur-sm border-b border-cream-border"
        style={{ top: 72 }}
      >
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 font-ui text-sm text-ink-light hover:text-ink transition-colors"
            data-cursor-hover
          >
            <RiArrowLeftLine size={16} /> Back
          </button>
          <div className="flex items-center gap-2">
            {wordCount > 0 && (
              <span className="font-mono text-xs text-ink-faint hidden md:block">
                {wordCount} words · {readTime} min
              </span>
            )}
            <AIAssistant title={form.title} content={form.content} onInsert={handleInsert} onSEO={handleSEO} />
            <button
              onClick={() => handleSubmit('draft')}
              disabled={creating}
              className="flex items-center gap-2 px-4 py-2 border border-cream-border rounded-full font-ui text-sm font-medium text-ink-muted hover:border-ink hover:text-ink transition-all"
              data-cursor-hover
            >
              <RiSaveLine size={14} /> <span className="hidden sm:block">Draft</span>
            </button>
            <button
              onClick={() => handleSubmit('published')}
              disabled={creating}
              className="flex items-center gap-2 px-5 py-2 bg-gold text-cream rounded-full font-ui text-sm font-semibold hover:bg-gold-dark transition-all disabled:opacity-60"
              data-cursor-hover
            >
              {creating
                ? <span className="w-4 h-4 border-2 border-cream border-t-transparent rounded-full animate-spin" />
                : <><RiSendPlaneLine size={14} /> Publish</>
              }
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-24" style={{ paddingTop: 72 }}>
        <div className="grid grid-cols-1 xl:grid-cols-5 gap-10">

          <div className="xl:col-span-3 space-y-6">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
              <textarea
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Your story begins with a title..."
                rows={2}
                className="w-full bg-transparent font-editorial font-bold text-ink placeholder:text-ink/20 outline-none resize-none leading-tight"
                style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
              />
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 }}>
              <textarea
                value={form.excerpt}
                onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                placeholder="Add a subtitle or brief description..."
                rows={2}
                maxLength={300}
                className="w-full bg-transparent font-reading text-xl text-ink-muted placeholder:text-ink-faint outline-none resize-none italic border-b border-cream-border pb-4 focus:border-gold transition-colors"
              />
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <RichTextEditor
                value={form.content}
                onChange={(v) => setForm({ ...form, content: v })}
                placeholder="Tell your story here... (Ctrl+B bold, Ctrl+I italic, Ctrl+U underline)"
              />
            </motion.div>
          </div>

          <div className="xl:col-span-2">
            <div className="space-y-4" style={{ position: 'sticky', top: 160 }}>
              <div className="flex items-center gap-1 p-1 bg-cream-warm rounded-2xl border border-cream-border">
                {TABS.map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    data-cursor-hover
                    className={`flex-1 flex items-center justify-center gap-1.5 px-2 py-2 rounded-xl font-ui text-xs font-medium transition-all ${
                      activeTab === tab.key ? 'bg-white text-ink shadow-card' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {tab.icon}
                    <span className="hidden sm:block">{tab.label}</span>
                  </button>
                ))}
              </div>

              <div className="p-6 rounded-3xl bg-white border border-cream-border shadow-card min-h-[240px]">
                <AnimatePresence mode="wait">
                  {activeTab === 'content' && (
                    <motion.div key="content" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-5">
                      <div>
                        <label className="font-ui text-xs font-semibold text-ink-muted uppercase tracking-widest mb-2 block">
                          Category <span className="text-coral">*</span>
                        </label>
                        <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input-field">
                          <option value="">Choose a category...</option>
                          {categories.map((cat) => <option key={cat._id} value={cat._id}>{cat.icon} {cat.name}</option>)}
                        </select>
                        {!categories.length && (
                          <div className="flex items-start gap-2 mt-2 p-3 rounded-xl" style={{ background: '#FFF0EE', border: '1px solid rgba(232,93,74,0.2)' }}>
                            <RiInformationLine size={14} className="text-coral shrink-0 mt-0.5" />
                            <p className="font-ui text-xs text-coral">Run <code className="font-mono bg-coral/10 px-1 rounded">npm run seed</code> in backend folder</p>
                          </div>
                        )}
                      </div>
                      <div className="p-4 rounded-2xl bg-cream-warm border border-cream-border">
                        <p className="font-ui text-xs font-semibold text-ink-muted uppercase tracking-widest mb-3">Stats</p>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <p className="font-display text-3xl font-semibold" style={{ color: '#43766C' }}>{wordCount}</p>
                            <p className="font-ui text-xs text-ink-faint mt-0.5">words</p>
                          </div>
                          <div>
                            <p className="font-display text-3xl font-semibold" style={{ color: '#B19470' }}>{readTime}</p>
                            <p className="font-ui text-xs text-ink-faint mt-0.5">min read</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'cover' && (
                    <motion.div key="cover" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                      <label className="font-ui text-xs font-semibold text-ink-muted uppercase tracking-widest mb-3 block">Cover Image</label>
                      <CoverImageUploader value={coverImage} onChange={setCoverImage} />
                      <p className="font-ui text-xs text-ink-faint mt-3">Recommended: 1200×630px · Max 10MB</p>
                    </motion.div>
                  )}

                  {activeTab === 'tags' && (
                    <motion.div key="tags" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
                      <div>
                        <label className="font-ui text-xs font-semibold text-ink-muted uppercase tracking-widest mb-2 block">Tags</label>
                        <input
                          type="text"
                          value={form.tags}
                          onChange={(e) => setForm({ ...form, tags: e.target.value })}
                          placeholder="react, design, tutorial"
                          className="input-field"
                        />
                        <p className="font-ui text-xs text-ink-faint mt-1.5">Comma-separated · max 5</p>
                      </div>
                      {form.tags && (
                        <div className="flex flex-wrap gap-2">
                          {form.tags.split(',').map((t) => t.trim()).filter(Boolean).slice(0, 5).map((tag) => (
                            <span key={tag} className="tag-pill">#{tag}</span>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  )}

                  {activeTab === 'meta' && (
                    <motion.div key="meta" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
                      <div className="space-y-2">
                        <label className="font-ui text-xs font-semibold text-ink-muted uppercase tracking-widest block">SEO Title</label>
                        <input type="text" value={form.metaTitle} onChange={(e) => setForm({ ...form, metaTitle: e.target.value })} placeholder="Custom search title..." className="input-field text-sm" maxLength={60} />
                        <p className={`font-mono text-xs text-right ${form.metaTitle.length > 55 ? 'text-coral' : 'text-ink-faint'}`}>{form.metaTitle.length}/60</p>
                      </div>
                      <div className="space-y-2">
                        <label className="font-ui text-xs font-semibold text-ink-muted uppercase tracking-widest block">Meta Description</label>
                        <textarea value={form.metaDescription} onChange={(e) => setForm({ ...form, metaDescription: e.target.value })} placeholder="Brief description for search engines..." rows={4} className="input-field text-sm resize-none" maxLength={160} />
                        <p className={`font-mono text-xs text-right ${form.metaDescription.length > 150 ? 'text-coral' : 'text-ink-faint'}`}>{form.metaDescription.length}/160</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                onClick={() => handleSubmit('published')}
                disabled={creating}
                className="w-full flex items-center justify-center gap-2 py-4 text-cream rounded-2xl font-ui font-semibold text-base transition-all disabled:opacity-60 hover:-translate-y-0.5"
                style={{ background: '#43766C' }}
                data-cursor-hover
              >
                {creating
                  ? <span className="w-5 h-5 border-2 border-cream border-t-transparent rounded-full animate-spin" />
                  : <><RiSendPlaneLine size={18} /> Publish story</>
                }
              </button>
              <button
                onClick={() => handleSubmit('draft')}
                disabled={creating}
                className="w-full flex items-center justify-center gap-2 py-3 border border-cream-border rounded-2xl font-ui text-sm font-medium text-ink-muted hover:border-ink hover:text-ink transition-all"
                data-cursor-hover
              >
                <RiSaveLine size={16} /> Save as draft
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}