import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  RiRobot2Line, RiSparklingLine, RiEditLine, RiFileTextLine,
  RiSeoLine, RiCloseLine, RiArrowLeftLine, RiCheckLine
} from 'react-icons/ri'
import { aiService } from '../../services/aiService'
import toast from 'react-hot-toast'

const AI_ACTIONS = [
  { key: 'outline', label: 'Generate Outline', icon: <RiFileTextLine size={16} />, desc: 'Build a structured outline from your title', needsTitle: true },
  { key: 'improve', label: 'Improve Writing', icon: <RiEditLine size={16} />, desc: 'Enhance the text you paste below', needsInput: true },
  { key: 'summarize', label: 'Summarize Post', icon: <RiSparklingLine size={16} />, desc: 'Generate a TL;DR for your content', needsContent: true },
  { key: 'seo', label: 'Generate SEO', icon: <RiSeoLine size={16} />, desc: 'Auto-create meta title & description', needsTitle: true, needsContent: true },
]

export default function AIAssistant({ title, content, onInsert, onSEO }) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(null)
  const [result, setResult] = useState(null)
  const [inputText, setInputText] = useState('')
  const [step, setStep] = useState('menu')

  const close = () => { setOpen(false); setResult(null); setInputText(''); setStep('menu'); setLoading(null) }

  const handle = async (action) => {
    if (action.needsTitle && !title?.trim()) { toast.error('Add a title to your post first'); return }
    if (action.needsContent && !content?.trim()) { toast.error('Write some content first'); return }
    if (action.needsInput && !inputText.trim()) { toast.error('Paste the text you want to improve below'); return }

    setLoading(action.key)
    setResult(null)

    try {
      let res
      switch (action.key) {
        case 'outline': res = await aiService.generateOutline(title); setResult({ type: 'html', content: res.outline, action: action.key }); break
        case 'improve': res = await aiService.improveWriting(inputText); setResult({ type: 'text', content: res.improved, action: action.key }); break
        case 'summarize': res = await aiService.summarizePost(content); setResult({ type: 'text', content: res.summary, action: action.key }); break
        case 'seo':
          res = await aiService.generateSEO(title, content)
          onSEO?.(res.seo)
          toast.success('SEO metadata applied!')
          close()
          return
      }
      setStep('result')
    } catch (err) {
      toast.error(err.response?.data?.message || 'AI request failed. Check your connection.')
    } finally {
      setLoading(null)
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        data-cursor-hover
        className="flex items-center gap-2 px-4 py-2 bg-ink text-cream rounded-full font-ui text-sm font-medium hover:bg-gold transition-all duration-300"
      >
        <RiRobot2Line size={15} />
        <span className="hidden sm:block">AI Write</span>
      </button>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[60] flex items-start justify-center" style={{ paddingTop: 86, paddingLeft: 16, paddingRight: 16 }}>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-ink/55 backdrop-blur-sm"
              onClick={close}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -12 }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              className="relative w-full max-w-md bg-white rounded-3xl shadow-[0_24px_72px_rgba(13,13,13,0.25)] border border-cream-border overflow-hidden"
              style={{ maxHeight: 'calc(100vh - 100px)', overflowY: 'auto' }}
            >
              <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-gradient-to-r from-ink to-ink-soft border-b border-white/10">
                <div className="flex items-center gap-3">
                  {step === 'result' && (
                    <button
                      onClick={() => { setStep('menu'); setResult(null) }}
                      className="p-1.5 rounded-full hover:bg-white/10 text-cream/50 hover:text-cream transition-all"
                      data-cursor-hover
                    >
                      <RiArrowLeftLine size={16} />
                    </button>
                  )}
                  <div className="w-8 h-8 rounded-xl bg-gold flex items-center justify-center">
                    <RiRobot2Line size={16} className="text-ink" />
                  </div>
                  <div>
                    <h3 className="font-editorial font-semibold text-cream text-sm">AI Writing Partner</h3>
                    <p className="font-ui text-[10px] text-cream/40 leading-none">Powered by Gemini</p>
                  </div>
                </div>
                <button
                  onClick={close}
                  data-cursor-hover
                  className="p-2 rounded-full hover:bg-white/10 text-cream/40 hover:text-cream transition-all"
                >
                  <RiCloseLine size={18} />
                </button>
              </div>

              <div className="p-5 space-y-3">
                {step === 'menu' && (
                  <>
                    {AI_ACTIONS.map((action) => (
                      <motion.button
                        key={action.key}
                        type="button"
                        onClick={() => handle(action)}
                        disabled={!!loading}
                        whileHover={{ x: 3 }}
                        data-cursor-hover
                        className="w-full flex items-center gap-4 p-4 rounded-2xl bg-cream-warm border border-cream-border hover:border-gold hover:bg-gold-pale transition-all text-left disabled:opacity-60"
                      >
                        <div className="w-10 h-10 rounded-xl bg-white border border-cream-border flex items-center justify-center text-ink-muted shrink-0 shadow-sm">
                          {loading === action.key
                            ? <span className="w-4 h-4 border-2 border-gold border-t-transparent rounded-full animate-spin" />
                            : action.icon
                          }
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-ui text-sm font-semibold text-ink">{action.label}</p>
                          <p className="font-ui text-xs text-ink-faint mt-0.5">{action.desc}</p>
                        </div>
                      </motion.button>
                    ))}

                    <div className="pt-1">
                      <label className="font-ui text-xs font-semibold text-ink-muted uppercase tracking-widest block mb-2">Text to improve</label>
                      <textarea
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        placeholder="Paste any text here, then click 'Improve Writing' above..."
                        rows={3}
                        className="input-field resize-none text-sm w-full"
                      />
                    </div>
                  </>
                )}

                {step === 'result' && result && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                  >
                    <div className="p-4 rounded-2xl bg-cream-warm border border-cream-border">
                      <p className="font-ui text-xs font-semibold text-ink-muted uppercase tracking-widest mb-3">AI Result</p>
                      <div
                        className="font-reading text-sm text-ink-muted leading-relaxed max-h-60 overflow-y-auto"
                        dangerouslySetInnerHTML={{
                          __html: result.type === 'html'
                            ? result.content
                            : `<p>${result.content.replace(/\n/g, '</p><p>')}</p>`
                        }}
                      />
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => { onInsert?.(result.type === 'html' ? result.content : `<p>${result.content}</p>`); close() }}
                        className="flex-1 flex items-center justify-center gap-2 py-3 bg-ink text-cream rounded-xl font-ui text-sm font-semibold hover:bg-gold transition-all"
                        data-cursor-hover
                      >
                        <RiCheckLine size={16} /> Insert into post
                      </button>
                      <button
                        type="button"
                        onClick={() => { setStep('menu'); setResult(null) }}
                        className="px-4 py-3 border border-cream-border rounded-xl font-ui text-sm text-ink-muted hover:border-ink hover:text-ink transition-all"
                        data-cursor-hover
                      >
                        Back
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}