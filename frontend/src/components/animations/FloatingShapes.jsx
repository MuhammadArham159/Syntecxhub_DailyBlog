import { motion } from 'framer-motion'

const SHAPES = [
  { type: 'circle', size: 120, x: '10%', y: '15%', color: '#C9933A', opacity: 0.06, delay: 0, duration: 8 },
  { type: 'circle', size: 60, x: '85%', y: '25%', color: '#4A7C59', opacity: 0.08, delay: 1, duration: 6 },
  { type: 'ring', size: 180, x: '75%', y: '70%', color: '#7B6FA0', opacity: 0.07, delay: 2, duration: 10 },
  { type: 'ring', size: 80, x: '20%', y: '75%', color: '#E85D4A', opacity: 0.08, delay: 0.5, duration: 7 },
  { type: 'dot', size: 12, x: '50%', y: '10%', color: '#C9933A', opacity: 0.15, delay: 1.5, duration: 5 },
  { type: 'dot', size: 8, x: '90%', y: '50%', color: '#4A7C59', opacity: 0.12, delay: 3, duration: 6 },
  { type: 'circle', size: 40, x: '5%', y: '50%', color: '#0D0D0D', opacity: 0.05, delay: 2, duration: 9 },
]

export default function FloatingShapes({ count = 7 }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {SHAPES.slice(0, count).map((shape, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: shape.x, top: shape.y }}
          animate={{
            y: [0, -25, 0],
            x: [0, 10, 0],
            rotate: [0, 10, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: shape.duration,
            delay: shape.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {shape.type === 'circle' && (
            <div
              style={{
                width: shape.size,
                height: shape.size,
                borderRadius: '50%',
                background: shape.color,
                opacity: shape.opacity,
              }}
            />
          )}
          {shape.type === 'ring' && (
            <div
              style={{
                width: shape.size,
                height: shape.size,
                borderRadius: '50%',
                border: `2px solid ${shape.color}`,
                opacity: shape.opacity,
              }}
            />
          )}
          {shape.type === 'dot' && (
            <div
              style={{
                width: shape.size,
                height: shape.size,
                borderRadius: '50%',
                background: shape.color,
                opacity: shape.opacity,
              }}
            />
          )}
        </motion.div>
      ))}
    </div>
  )
}