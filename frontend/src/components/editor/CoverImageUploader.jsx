import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiImageAddLine, RiDeleteBinLine, RiUploadCloud2Line } from 'react-icons/ri'

export default function CoverImageUploader({ value, onChange, preview }) {
  const [drag, setDrag] = useState(false)
  const inputRef = useRef(null)

  const handleFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return
    onChange(file)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDrag(false)
    const file = e.dataTransfer.files[0]
    handleFile(file)
  }

  const previewUrl = preview || (value instanceof File ? URL.createObjectURL(value) : value)

  return (
    <div className="space-y-3">
      <label className="font-ui text-sm font-medium text-ink-muted">Cover Image</label>
      <AnimatePresence mode="wait">
        {previewUrl ? (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            className="relative rounded-2xl overflow-hidden group"
          >
            <img src={previewUrl} alt="Cover" className="w-full h-60 object-cover" />
            <div className="absolute inset-0 bg-ink/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="flex items-center gap-2 px-4 py-2 bg-white text-ink rounded-full font-ui text-sm font-medium hover:bg-cream transition-colors"
                data-cursor-hover
              >
                <RiUploadCloud2Line size={16} /> Change
              </button>
              <button
                type="button"
                onClick={() => onChange(null)}
                className="flex items-center gap-2 px-4 py-2 bg-coral text-cream rounded-full font-ui text-sm font-medium"
                data-cursor-hover
              >
                <RiDeleteBinLine size={16} /> Remove
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="upload"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onDragOver={(e) => { e.preventDefault(); setDrag(true) }}
            onDragLeave={() => setDrag(false)}
            onDrop={handleDrop}
            onClick={() => inputRef.current?.click()}
            data-cursor-hover
            className={`h-48 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-3 cursor-pointer transition-all duration-300 ${
              drag ? 'border-gold bg-gold-pale' : 'border-cream-border bg-cream-warm hover:border-gold hover:bg-gold-pale'
            }`}
          >
            <motion.div
              animate={drag ? { scale: 1.2, rotate: 10 } : { scale: 1, rotate: 0 }}
              className="w-12 h-12 rounded-full bg-cream flex items-center justify-center"
            >
              <RiImageAddLine size={24} className="text-ink-light" />
            </motion.div>
            <p className="font-ui text-sm text-ink-muted">
              {drag ? 'Drop your image here' : 'Drag & drop or click to upload'}
            </p>
            <p className="font-ui text-xs text-ink-faint">JPG, PNG, WebP — max 10MB</p>
          </motion.div>
        )}
      </AnimatePresence>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFile(e.target.files[0])}
      />
    </div>
  )
}