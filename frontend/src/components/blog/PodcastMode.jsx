import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiVoiceprintLine, RiStopLine, RiPauseLine, RiPlayLine } from 'react-icons/ri'
import { stripHTML } from '../../utils/helpers'
import toast from 'react-hot-toast'

export default function PodcastMode({ content = '', title = '' }) {
  const [active, setActive] = useState(false)
  const [paused, setPaused] = useState(false)
  const [progress, setProgress] = useState(0)
  const utteranceRef = useRef(null)
  const intervalRef = useRef(null)

  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window

  const start = () => {
    if (!supported) { toast.error('Podcast mode not supported in this browser'); return }
    const text = `${title}. ${stripHTML(content)}`
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = 0.9
    utterance.pitch = 1
    utterance.volume = 1

    const voices = window.speechSynthesis.getVoices()
    const preferred = voices.find((v) => v.name.includes('Google') || v.lang === 'en-US')
    if (preferred) utterance.voice = preferred

    utterance.onend = () => { setActive(false); setPaused(false); setProgress(0) }
    utteranceRef.current = utterance
    window.speechSynthesis.speak(utterance)
    setActive(true)
    setPaused(false)
  }

  const stop = () => {
    window.speechSynthesis.cancel()
    setActive(false)
    setPaused(false)
    setProgress(0)
    clearInterval(intervalRef.current)
  }

  const togglePause = () => {
    if (paused) {
      window.speechSynthesis.resume()
      setPaused(false)
    } else {
      window.speechSynthesis.pause()
      setPaused(true)
    }
  }

  useEffect(() => () => { window.speechSynthesis?.cancel(); clearInterval(intervalRef.current) }, [])

  if (!supported) return null

  return (
    <div className="flex items-center gap-4 p-4 rounded-2xl bg-ink text-cream">
      <div className="flex items-center gap-2">
        <motion.div
          animate={active && !paused ? { scale: [1, 1.2, 1] } : {}}
          transition={{ duration: 1, repeat: Infinity }}
          className="w-8 h-8 rounded-full bg-gold flex items-center justify-center shrink-0"
        >
          <RiVoiceprintLine size={16} className="text-ink" />
        </motion.div>
        <span className="font-ui text-sm font-medium">
          {active ? (paused ? 'Paused' : 'Reading aloud...') : 'Podcast Mode'}
        </span>
      </div>

      <div className="flex items-center gap-2 ml-auto">
        {active && (
          <button
            onClick={togglePause}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            data-cursor-hover
          >
            {paused ? <RiPlayLine size={14} /> : <RiPauseLine size={14} />}
          </button>
        )}
        <button
          onClick={active ? stop : start}
          data-cursor-hover
          className={`px-4 py-2 rounded-full font-ui text-xs font-medium transition-all ${
            active ? 'bg-coral text-cream hover:bg-coral-dark' : 'bg-gold text-ink hover:bg-gold-dark'
          }`}
        >
          {active ? 'Stop' : 'Listen'}
        </button>
      </div>
    </div>
  )
}