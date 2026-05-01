import { useEffect, useRef } from 'react'

// ─── Config ────────────────────────────────────────────────────────────────
const PARTICLE_COUNT = 160
const REPEL_RADIUS   = 120   // how close cursor must be to push dots
const REPEL_FORCE    = 5.5   // how hard dots get pushed
const FRICTION       = 0.88  // velocity decay (lower = more floaty)
const RETURN_FORCE   = 0.032 // spring back to origin
const MAX_SPEED      = 6     // velocity clamp

function createParticles(w, h) {
  return Array.from({ length: PARTICLE_COUNT }, () => {
    const x = Math.random() * w
    const y = Math.random() * h
    return {
      x, y,
      ox: x, oy: y,       // home position
      vx: 0, vy: 0,
      r: Math.random() * 1.8 + 0.6,
      baseAlpha: Math.random() * 0.28 + 0.08,
      isGold: Math.random() < 0.25,
    }
  })
}

export default function CursorDoodle() {
  const canvasRef = useRef(null)
  const state     = useRef({ particles: [], mouse: { x: -9999, y: -9999 }, raf: null })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    // ── Resize: fill the viewport ──────────────────────────────────────
    const resize = () => {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
      state.current.particles = createParticles(canvas.width, canvas.height)
    }

    // ── Mouse tracking (global so it works across whole page) ──────────
    const onMove = (e) => {
      state.current.mouse = { x: e.clientX, y: e.clientY }
    }
    const onLeave = () => {
      state.current.mouse = { x: -9999, y: -9999 }
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseleave', onLeave)

    // ── Animation loop ─────────────────────────────────────────────────
    const tick = () => {
      const { particles, mouse } = state.current
      const { width: W, height: H } = canvas

      ctx.clearRect(0, 0, W, H)

      particles.forEach(p => {
        const dx   = p.x - mouse.x
        const dy   = p.y - mouse.y
        const dist = Math.sqrt(dx * dx + dy * dy)

        // ── Antigravity push (repulsion) ────────────────────────────
        if (dist < REPEL_RADIUS && dist > 0) {
          const force   = (1 - dist / REPEL_RADIUS) * REPEL_FORCE
          const normX   = dx / dist
          const normY   = dy / dist
          p.vx += normX * force
          p.vy += normY * force
        }

        // ── Spring back to home ─────────────────────────────────────
        p.vx += (p.ox - p.x) * RETURN_FORCE
        p.vy += (p.oy - p.y) * RETURN_FORCE

        // ── Friction ────────────────────────────────────────────────
        p.vx *= FRICTION
        p.vy *= FRICTION

        // ── Speed clamp ─────────────────────────────────────────────
        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy)
        if (speed > MAX_SPEED) {
          p.vx = (p.vx / speed) * MAX_SPEED
          p.vy = (p.vy / speed) * MAX_SPEED
        }

        p.x += p.vx
        p.y += p.vy

        // ── Draw dot — elongate based on velocity (motion blur feel) ─
        const vel    = Math.sqrt(p.vx * p.vx + p.vy * p.vy)
        const stretch = 1 + vel * 0.35
        const angle   = Math.atan2(p.vy, p.vx)

        // Brightness boost when near cursor
        const nearness = dist < REPEL_RADIUS * 1.5
          ? (1 - dist / (REPEL_RADIUS * 1.5)) * 0.4
          : 0
        const alpha = Math.min(0.85, p.baseAlpha + nearness)

        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(angle)

        ctx.beginPath()
        ctx.ellipse(0, 0, p.r * stretch, p.r, 0, 0, Math.PI * 2)

        ctx.fillStyle = p.isGold
          ? `rgba(201,147,58,${alpha})`
          : `rgba(13,13,13,${alpha})`
        ctx.fill()
        ctx.restore()

        // ── Web lines between nearby dots when scattered ─────────────
        if (vel > 0.4) {
          particles.forEach(p2 => {
            if (p2 === p) return
            const lx = p.x - p2.x
            const ly = p.y - p2.y
            const ld = Math.sqrt(lx * lx + ly * ly)
            if (ld < 60) {
              const la = (1 - ld / 60) * 0.07 * (vel / MAX_SPEED)
              ctx.beginPath()
              ctx.moveTo(p.x, p.y)
              ctx.lineTo(p2.x, p2.y)
              ctx.strokeStyle = p.isGold
                ? `rgba(201,147,58,${la})`
                : `rgba(13,13,13,${la})`
              ctx.lineWidth = 0.5
              ctx.stroke()
            }
          })
        }
      })

      state.current.raf = requestAnimationFrame(tick)
    }

    state.current.raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(state.current.raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position:      'fixed',
        inset:         0,
        width:         '100vw',
        height:        '100vh',
        pointerEvents: 'none',   // NEVER blocks clicks
        zIndex:        0,        // sits behind everything
      }}
    />
  )
}