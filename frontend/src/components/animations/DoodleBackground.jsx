import { motion } from 'framer-motion'

export default function DoodleBackground({ variant = 'auth' }) {
  if (variant === 'auth') {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <svg className="absolute inset-0 w-full h-full opacity-[0.07]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="doodle" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="8" fill="none" stroke="#0D0D0D" strokeWidth="1.5"/>
              <path d="M60 10 Q80 0 90 20 Q100 40 80 50 Q60 60 50 40 Q40 20 60 10Z" fill="none" stroke="#0D0D0D" strokeWidth="1.5"/>
              <path d="M10 70 L30 60 L25 80Z" fill="none" stroke="#0D0D0D" strokeWidth="1.5"/>
              <circle cx="100" cy="80" r="5" fill="none" stroke="#0D0D0D" strokeWidth="1.5"/>
              <path d="M70 90 Q90 85 95 100 Q100 115 80 110 Q60 105 70 90Z" fill="none" stroke="#0D0D0D" strokeWidth="1.5"/>
              <line x1="40" y1="95" x2="55" y2="115" stroke="#0D0D0D" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="55" y1="95" x2="40" y2="115" stroke="#0D0D0D" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M100 30 Q108 20 116 30 Q108 40 100 30Z" fill="none" stroke="#0D0D0D" strokeWidth="1.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#doodle)"/>
        </svg>

        <motion.div
          animate={{ x: [0, 20, 0], y: [0, -15, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-16 right-20 opacity-10"
        >
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M40 10 C55 10 70 20 70 40 C70 60 55 70 40 70 C25 70 10 60 10 40 C10 20 25 10 40 10Z" stroke="#C9933A" strokeWidth="2" fill="none"/>
            <path d="M40 20 C50 20 60 28 60 40 C60 52 50 60 40 60" stroke="#C9933A" strokeWidth="1.5" fill="none"/>
            <circle cx="40" cy="40" r="5" fill="#C9933A" opacity="0.5"/>
          </svg>
        </motion.div>

        <motion.div
          animate={{ x: [0, -15, 0], y: [0, 20, 0], rotate: [0, -8, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute bottom-24 left-16 opacity-10"
        >
          <svg width="100" height="60" viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 50 L30 20 L50 35 L70 10 L90 30" stroke="#4A7C59" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
            <circle cx="10" cy="50" r="4" fill="#4A7C59" opacity="0.5"/>
            <circle cx="90" cy="30" r="4" fill="#4A7C59" opacity="0.5"/>
          </svg>
        </motion.div>

        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/2 right-8 opacity-[0.06]"
        >
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
            <polygon points="30,5 55,20 55,40 30,55 5,40 5,20" stroke="#0D0D0D" strokeWidth="1.5" fill="none"/>
            <polygon points="30,15 45,23 45,37 30,45 15,37 15,23" stroke="#0D0D0D" strokeWidth="1" fill="none"/>
          </svg>
        </motion.div>

        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.12, 0.05] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute top-1/3 left-8"
        >
          <svg width="50" height="50" viewBox="0 0 50 50" fill="none">
            <path d="M25 5 L25 45 M5 25 L45 25 M10 10 L40 40 M40 10 L10 40" stroke="#E85D4A" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="20" cy="20" r="1.5" fill="#0D0D0D"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots)"/>
      </svg>
    </div>
  )
}