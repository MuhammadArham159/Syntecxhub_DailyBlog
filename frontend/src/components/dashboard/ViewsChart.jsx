import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

export default function ViewsChart({ posts = [] }) {
  const canvasRef = useRef(null)

  const last30Days = Array.from({ length: 30 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (29 - i))
    return d.toISOString().split('T')[0]
  })

  const viewsByDay = last30Days.map((date) => {
    let total = 0
    posts.forEach((post) => {
      const entry = post.dailyViews?.find((dv) => dv.date === date)
      if (entry) total += entry.count
    })
    return { date, count: total }
  })

  const maxViews = Math.max(...viewsByDay.map((d) => d.count), 1)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const W = canvas.width = canvas.offsetWidth * window.devicePixelRatio
    const H = canvas.height = canvas.offsetHeight * window.devicePixelRatio
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    const w = canvas.offsetWidth
    const h = canvas.offsetHeight
    const pad = { top: 20, right: 20, bottom: 30, left: 40 }
    const chartW = w - pad.left - pad.right
    const chartH = h - pad.top - pad.bottom
    const step = chartW / (viewsByDay.length - 1)

    ctx.clearRect(0, 0, w, h)

    const grad = ctx.createLinearGradient(0, pad.top, 0, h - pad.bottom)
    grad.addColorStop(0, 'rgba(201,147,58,0.3)')
    grad.addColorStop(1, 'rgba(201,147,58,0)')

    ctx.beginPath()
    viewsByDay.forEach((d, i) => {
      const x = pad.left + i * step
      const y = pad.top + chartH - (d.count / maxViews) * chartH
      if (i === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    })
    ctx.lineTo(pad.left + (viewsByDay.length - 1) * step, h - pad.bottom)
    ctx.lineTo(pad.left, h - pad.bottom)
    ctx.closePath()
    ctx.fillStyle = grad
    ctx.fill()

    ctx.beginPath()
    ctx.strokeStyle = '#C9933A'
    ctx.lineWidth = 2
    ctx.lineJoin = 'round'
    viewsByDay.forEach((d, i) => {
      const x = pad.left + i * step
      const y = pad.top + chartH - (d.count / maxViews) * chartH
      if (i === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    })
    ctx.stroke()

    ctx.fillStyle = '#9A9A9A'
    ctx.font = '10px DM Sans'
    ctx.textAlign = 'center'
    ;[0, 6, 13, 20, 27, 29].forEach((i) => {
      const x = pad.left + i * step
      const label = viewsByDay[i]?.date.slice(5)
      ctx.fillText(label, x, h - 8)
    })
  }, [viewsByDay])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 rounded-2xl bg-white border border-cream-border"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-editorial font-semibold text-ink">Views — Last 30 Days</h3>
        <span className="font-ui text-sm text-ink-light">
          Total: {viewsByDay.reduce((a, b) => a + b.count, 0)}
        </span>
      </div>
      <canvas ref={canvasRef} className="w-full h-48" />
    </motion.div>
  )
}