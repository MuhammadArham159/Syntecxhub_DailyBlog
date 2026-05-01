import { useState, useEffect } from 'react'
import { format } from 'date-fns'

export default function LiveClock() {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="hidden lg:flex flex-col items-end leading-none select-none">
      <span className="font-mono text-xs font-medium text-ink tracking-widest tabular-nums">
        {format(time, 'HH:mm:ss')}
      </span>
      <span className="font-ui text-[10px] text-ink-light tracking-wide mt-0.5">
        {format(time, 'EEE, MMM d')}
      </span>
    </div>
  )
}