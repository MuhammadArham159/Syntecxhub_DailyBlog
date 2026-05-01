import { useRef, useEffect, useCallback, useState } from 'react'
import {
  RiBold, RiItalic, RiUnderline, RiStrikethrough,
  RiH1, RiH2, RiH3, RiListOrdered, RiListUnordered,
  RiDoubleQuotesL, RiCodeLine, RiCodeBoxLine, RiLinkM,
  RiFormatClear, RiSeparator
} from 'react-icons/ri'

function ToolbarButton({ onClick, active, title, children, separator }) {
  if (separator) return <div className="w-px h-5 bg-cream-border mx-1" />
  return (
    <button
      type="button"
      onMouseDown={(e) => { e.preventDefault(); onClick() }}
      title={title}
      className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm transition-all duration-150 ${
        active
          ? 'bg-ink text-cream'
          : 'text-ink-muted hover:bg-cream-warm hover:text-ink'
      }`}
    >
      {children}
    </button>
  )
}

export default function RichTextEditor({ value, onChange, placeholder = 'Tell your story...' }) {
  const editorRef = useRef(null)
  const isComposing = useRef(false)
  const [activeFormats, setActiveFormats] = useState({})

  useEffect(() => {
    const el = editorRef.current
    if (!el) return
    if (el.innerHTML !== value && document.activeElement !== el) {
      el.innerHTML = value || ''
    }
  }, [value])

  const updateActiveFormats = useCallback(() => {
    setActiveFormats({
      bold: document.queryCommandState('bold'),
      italic: document.queryCommandState('italic'),
      underline: document.queryCommandState('underline'),
      strikethrough: document.queryCommandState('strikeThrough'),
      insertUnorderedList: document.queryCommandState('insertUnorderedList'),
      insertOrderedList: document.queryCommandState('insertOrderedList'),
    })
  }, [])

  const exec = useCallback((command, value = null) => {
    editorRef.current?.focus()
    document.execCommand(command, false, value)
    setTimeout(() => {
      onChange(editorRef.current?.innerHTML || '')
      updateActiveFormats()
    }, 10)
  }, [onChange, updateActiveFormats])

  const handleHeading = useCallback((level) => {
    const sel = window.getSelection()
    if (!sel.rangeCount) return
    const range = sel.getRangeAt(0)
    let block = range.startContainer
    while (block && block.nodeType !== 1) block = block.parentNode
    while (block && block.parentNode !== editorRef.current) block = block.parentNode
    if (!block || block === editorRef.current) {
      document.execCommand('formatBlock', false, `h${level}`)
    } else {
      const tag = block.tagName?.toLowerCase()
      if (tag === `h${level}`) {
        document.execCommand('formatBlock', false, 'p')
      } else {
        document.execCommand('formatBlock', false, `h${level}`)
      }
    }
    setTimeout(() => { onChange(editorRef.current?.innerHTML || ''); updateActiveFormats() }, 10)
  }, [onChange, updateActiveFormats])

  const handleBlockquote = useCallback(() => {
    const sel = window.getSelection()
    if (!sel.rangeCount) return
    const range = sel.getRangeAt(0)
    let block = range.startContainer
    while (block && block.nodeType !== 1) block = block.parentNode
    while (block && block.parentNode !== editorRef.current) block = block.parentNode
    if (block?.tagName?.toLowerCase() === 'blockquote') {
      document.execCommand('formatBlock', false, 'p')
    } else {
      document.execCommand('formatBlock', false, 'blockquote')
    }
    setTimeout(() => { onChange(editorRef.current?.innerHTML || ''); updateActiveFormats() }, 10)
  }, [onChange, updateActiveFormats])

  const handleCode = useCallback(() => {
    const sel = window.getSelection()
    if (!sel || sel.isCollapsed) return
    const range = sel.getRangeAt(0)
    const text = range.toString()
    const code = document.createElement('code')
    code.textContent = text
    range.deleteContents()
    range.insertNode(code)
    sel.removeAllRanges()
    setTimeout(() => { onChange(editorRef.current?.innerHTML || '') }, 10)
  }, [onChange])

  const handleCodeBlock = useCallback(() => {
    const sel = window.getSelection()
    const text = sel && !sel.isCollapsed ? sel.getRangeAt(0).toString() : '// your code here'
    const pre = document.createElement('pre')
    const code = document.createElement('code')
    code.textContent = text
    pre.appendChild(code)
    if (sel && !sel.isCollapsed) sel.getRangeAt(0).deleteContents()
    const range = sel?.getRangeAt(0) || document.createRange()
    range.insertNode(pre)
    setTimeout(() => { onChange(editorRef.current?.innerHTML || '') }, 10)
  }, [onChange])

  const handleLink = useCallback(() => {
    const url = window.prompt('Enter URL:', 'https://')
    if (url) exec('createLink', url)
  }, [exec])

  const handleInput = useCallback(() => {
    if (!isComposing.current) {
      onChange(editorRef.current?.innerHTML || '')
      updateActiveFormats()
    }
  }, [onChange, updateActiveFormats])

  const handlePaste = useCallback((e) => {
    e.preventDefault()
    const text = e.clipboardData.getData('text/plain')
    document.execCommand('insertText', false, text)
  }, [])

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      const sel = window.getSelection()
      if (!sel.rangeCount) return
      let block = sel.getRangeAt(0).startContainer
      while (block && block.nodeType !== 1) block = block.parentNode
      while (block && block.parentNode !== editorRef.current) block = block.parentNode
      if (block?.tagName?.match(/^H[1-6]$/)) {
        e.preventDefault()
        document.execCommand('insertParagraph')
        document.execCommand('formatBlock', false, 'p')
      }
    }
    if (e.key === 'b' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); exec('bold') }
    if (e.key === 'i' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); exec('italic') }
    if (e.key === 'u' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); exec('underline') }
  }, [exec])

  const toolbarGroups = [
    [
      { cmd: 'h1', label: 'H1', icon: <RiH1 size={15} />, action: () => handleHeading(1) },
      { cmd: 'h2', label: 'H2', icon: <RiH2 size={15} />, action: () => handleHeading(2) },
      { cmd: 'h3', label: 'H3', icon: <RiH3 size={15} />, action: () => handleHeading(3) },
    ],
    [
      { cmd: 'bold', icon: <RiBold size={15} />, action: () => exec('bold') },
      { cmd: 'italic', icon: <RiItalic size={15} />, action: () => exec('italic') },
      { cmd: 'underline', icon: <RiUnderline size={15} />, action: () => exec('underline') },
      { cmd: 'strikethrough', icon: <RiStrikethrough size={15} />, action: () => exec('strikeThrough') },
    ],
    [
      { cmd: 'insertUnorderedList', icon: <RiListUnordered size={15} />, action: () => exec('insertUnorderedList') },
      { cmd: 'insertOrderedList', icon: <RiListOrdered size={15} />, action: () => exec('insertOrderedList') },
    ],
    [
      { cmd: 'blockquote', icon: <RiDoubleQuotesL size={15} />, action: handleBlockquote },
      { cmd: 'code', icon: <RiCodeLine size={15} />, action: handleCode },
      { cmd: 'codeblock', icon: <RiCodeBoxLine size={15} />, action: handleCodeBlock },
      { cmd: 'link', icon: <RiLinkM size={15} />, action: handleLink },
    ],
    [
      { cmd: 'clear', icon: <RiFormatClear size={15} />, action: () => exec('removeFormat') },
    ],
  ]

  return (
    <div className="rich-editor-wrapper rounded-2xl border border-cream-border overflow-hidden bg-white focus-within:border-gold focus-within:shadow-[0_0_0_3px_rgba(201,147,58,0.12)] transition-all duration-200">
      <div className="flex items-center flex-wrap gap-0.5 px-3 py-2.5 bg-cream-paper border-b border-cream-border">
        {toolbarGroups.map((group, gi) => (
          <div key={gi} className="flex items-center gap-0.5">
            {gi > 0 && <div className="w-px h-5 bg-cream-border mx-1.5" />}
            {group.map((item) => (
              <ToolbarButton
                key={item.cmd}
                onClick={item.action}
                active={activeFormats[item.cmd]}
                title={item.cmd}
              >
                {item.icon}
              </ToolbarButton>
            ))}
          </div>
        ))}
      </div>

      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        onInput={handleInput}
        onKeyDown={handleKeyDown}
        onKeyUp={updateActiveFormats}
        onMouseUp={updateActiveFormats}
        onPaste={handlePaste}
        onCompositionStart={() => { isComposing.current = true }}
        onCompositionEnd={() => { isComposing.current = false; handleInput() }}
        data-placeholder={placeholder}
        className="editor-content min-h-[420px] px-6 py-5 font-reading text-lg text-ink-soft leading-relaxed outline-none"
      />

      <style>{`
        .editor-content:empty:before {
          content: attr(data-placeholder);
          color: #9A9A9A;
          pointer-events: none;
          font-style: italic;
        }
        .editor-content h1 { font-family: 'Playfair Display', serif; font-size: 2rem; font-weight: 700; color: #0D0D0D; margin: 1.8rem 0 0.6rem; line-height: 1.2; }
        .editor-content h2 { font-family: 'Playfair Display', serif; font-size: 1.55rem; font-weight: 700; color: #0D0D0D; margin: 1.5rem 0 0.5rem; line-height: 1.2; }
        .editor-content h3 { font-family: 'Playfair Display', serif; font-size: 1.25rem; font-weight: 600; color: #0D0D0D; margin: 1.2rem 0 0.4rem; }
        .editor-content p { margin-bottom: 1rem; color: #3D3D3D; }
        .editor-content blockquote { border-left: 4px solid #C9933A; padding: 0.5rem 1.5rem; margin: 1.5rem 0; color: #6B6B6B; font-style: italic; font-size: 1.15rem; background: #FDF3E3; border-radius: 0 12px 12px 0; }
        .editor-content pre { background: #0D0D0D; color: #FAFAF8; border-radius: 12px; padding: 1.2rem 1.5rem; margin: 1.5rem 0; font-family: 'JetBrains Mono', monospace; font-size: 0.875rem; overflow-x: auto; }
        .editor-content code { font-family: 'JetBrains Mono', monospace; font-size: 0.85em; background: #F5F0E8; color: #E85D4A; padding: 2px 6px; border-radius: 5px; }
        .editor-content pre code { background: transparent; color: #FAFAF8; padding: 0; }
        .editor-content ul { list-style: disc; padding-left: 1.5rem; margin: 0.8rem 0; }
        .editor-content ol { list-style: decimal; padding-left: 1.5rem; margin: 0.8rem 0; }
        .editor-content li { margin-bottom: 0.3rem; color: #3D3D3D; }
        .editor-content a { color: #C9933A; text-decoration: underline; text-underline-offset: 3px; }
        .editor-content strong { font-weight: 700; }
        .editor-content em { font-style: italic; }
        .editor-content u { text-decoration: underline; }
        .editor-content s { text-decoration: line-through; }
      `}</style>
    </div>
  )
}