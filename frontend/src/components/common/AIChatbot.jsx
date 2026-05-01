import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiCloseLine, RiSendPlaneLine, RiDeleteBinLine, RiSparklingLine, RiRobot2Line } from 'react-icons/ri'
import api from '../../services/api'

const SUGGESTIONS = [
  'Help me write a compelling intro',
  'Suggest 5 catchy blog titles',
  'How do I structure a tutorial?',
  'What makes a great blog post?',
  'Give me content ideas for tech',
]

function TypingDots() {
  return (
    <div className="flex items-center gap-1 px-4 py-3">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="w-2 h-2 rounded-full bg-gold"
          animate={{ y: [0, -5, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.13 }}
        />
      ))}
    </div>
  )
}

function Msg({ m }) {
  const isUser = m.role === 'user'
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className={`flex gap-2.5 ${isUser ? 'flex-row-reverse' : ''}`}
    >
      {!isUser && (
        <div className="w-7 h-7 rounded-full bg-gold flex items-center justify-center shrink-0 mt-0.5">
          <RiSparklingLine size={13} className="text-ink" />
        </div>
      )}
      <div className={`max-w-[82%] ${isUser ? 'ml-auto' : ''}`}>
        <div className={`px-3.5 py-2.5 text-sm leading-relaxed font-ui ${
          isUser
            ? 'bg-ink text-cream rounded-2xl rounded-tr-sm'
            : 'bg-cream-warm text-ink border border-cream-border rounded-2xl rounded-tl-sm'
        }`}>
          {m.content}
        </div>
        <p className={`text-[10px] text-ink-faint mt-1 font-ui ${isUser ? 'text-right' : ''}`}>{m.time}</p>
      </div>
    </motion.div>
  )
}

const now = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

export default function AIChatbot() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [notified, setNotified] = useState(true)
  const [msgs, setMsgs] = useState([{
    role: 'assistant',
    content: "Hi! I'm your writing companion. Ask me anything about crafting great stories, improving your writing, or brainstorming ideas. ✨",
    time: now(),
  }])
  const endRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [msgs, loading])
  useEffect(() => { if (open) { setNotified(true); setTimeout(() => inputRef.current?.focus(), 280) } }, [open])

  const send = async (text) => {
    const txt = (text || input).trim()
    if (!txt || loading) return
    setInput('')
    const userMsg = { role: 'user', content: txt, time: now() }
    const next = [...msgs, userMsg]
    setMsgs(next)
    setLoading(true)
    try {
      const apiMsgs = next.map((m) => ({ role: m.role, content: m.content }))
      const res = await api.post('/ai/chat', { messages: apiMsgs })
      setMsgs((prev) => [...prev, { role: 'assistant', content: res.data.reply, time: now() }])
    } catch (err) {
      const errMsg = err.response?.data?.message || 'Something went wrong. Please try again.'
      setMsgs((prev) => [...prev, { role: 'assistant', content: errMsg, time: now() }])
    } finally {
      setLoading(false)
    }
  }

  const clearChat = () => {
    setMsgs([{ role: 'assistant', content: 'Chat cleared! Ready to help. What are you working on? ✨', time: now() }])
  }

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 16, originX: 1, originY: 1 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 16 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="absolute bottom-[72px] right-0 w-[340px] rounded-[1.6rem] overflow-hidden shadow-[0_24px_72px_rgba(13,13,13,0.22)] border border-cream-border bg-white"
          >
            <div className="relative bg-ink overflow-hidden">
              <motion.div
                className="absolute top-0 right-0 w-32 h-32 rounded-full bg-gold/10 blur-2xl"
                animate={{ scale: [1, 1.4, 1] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              />
              <div className="relative z-10 flex items-center gap-3 px-4 py-3.5">
                <motion.div
                  className="w-9 h-9 rounded-xl bg-gold flex items-center justify-center shrink-0"
                  animate={{ rotate: [0, 6, -4, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <RiSparklingLine size={18} className="text-ink" />
                </motion.div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-editorial font-semibold text-cream text-sm">Writing Companion</span>
                    <motion.span
                      className="w-1.5 h-1.5 rounded-full bg-sage shrink-0"
                      animate={{ opacity: [1, 0.3, 1] }}
                      transition={{ duration: 1.8, repeat: Infinity }}
                    />
                  </div>
                  <p className="font-ui text-xs text-cream/40 leading-none mt-0.5">Powered by Gemini AI</p>
                </div>
                <button onClick={clearChat} data-cursor-hover className="p-1.5 rounded-full hover:bg-white/10 text-cream/35 hover:text-cream transition-all">
                  <RiDeleteBinLine size={14} />
                </button>
                <button onClick={() => setOpen(false)} data-cursor-hover className="p-1.5 rounded-full hover:bg-white/10 text-cream/35 hover:text-cream transition-all">
                  <RiCloseLine size={17} />
                </button>
              </div>
            </div>

            <div className="h-72 overflow-y-auto px-4 py-4 space-y-3.5 bg-cream-paper">
              {msgs.map((m, i) => <Msg key={i} m={m} />)}
              {loading && (
                <div className="flex gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-gold flex items-center justify-center shrink-0 mt-0.5">
                    <RiSparklingLine size={13} className="text-ink" />
                  </div>
                  <div className="bg-cream-warm border border-cream-border rounded-2xl rounded-tl-sm">
                    <TypingDots />
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {msgs.length <= 2 && (
              <div className="px-4 pb-2 bg-cream-paper border-t border-cream-border">
                <p className="font-ui text-[10px] text-ink-faint uppercase tracking-widest pt-3 mb-2">Try asking</p>
                <div className="flex flex-col gap-1">
                  {SUGGESTIONS.slice(0, 3).map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      data-cursor-hover
                      className="text-left px-3 py-2 rounded-xl bg-white border border-cream-border font-ui text-xs text-ink-muted hover:border-gold hover:text-gold hover:bg-gold-pale transition-all duration-200"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="px-4 pb-4 pt-3 bg-cream-paper border-t border-cream-border">
              <div className="flex items-end gap-2 bg-white border border-cream-border rounded-2xl px-3.5 py-2.5 focus-within:border-gold focus-within:shadow-[0_0_0_3px_rgba(201,147,58,0.1)] transition-all">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKey}
                  placeholder="Ask about writing, ideas..."
                  rows={1}
                  className="flex-1 bg-transparent font-ui text-sm text-ink placeholder:text-ink-faint outline-none resize-none leading-relaxed"
                  style={{ maxHeight: 72 }}
                />
                <motion.button
                  onClick={() => send()}
                  disabled={!input.trim() || loading}
                  whileTap={{ scale: 0.9 }}
                  data-cursor-hover
                  className="w-7 h-7 rounded-lg bg-gold flex items-center justify-center shrink-0 disabled:opacity-35 transition-opacity"
                >
                  <RiSendPlaneLine size={13} className="text-ink" />
                </motion.button>
              </div>
              <p className="font-ui text-[10px] text-ink-faint text-center mt-1.5">Enter to send · Shift+Enter new line</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setOpen(!open)}
        data-cursor-hover
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.93 }}
        className="relative w-13 h-13 w-[52px] h-[52px] rounded-full bg-ink flex items-center justify-center shadow-ink hover:bg-gold transition-colors duration-300"
      >
        <AnimatePresence mode="wait">
          {open
            ? <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.18 }}><RiCloseLine size={20} className="text-cream" /></motion.div>
            : <motion.div key="ai" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.18 }}><RiSparklingLine size={20} className="text-gold" /></motion.div>
          }
        </AnimatePresence>
        {notified && !open && (
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-gold"
            animate={{ scale: [1, 1.6], opacity: [0.5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}
      </motion.button>
    </div>
  )
}