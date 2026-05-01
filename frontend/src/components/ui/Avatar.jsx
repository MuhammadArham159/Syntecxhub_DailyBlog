import { getInitials, getAvatarColor } from '../../utils/helpers'

export default function Avatar({ src, name = '', size = 'md', className = '', ring = false }) {
  const sizes = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-14 h-14 text-lg',
    xl: 'w-20 h-20 text-2xl',
    '2xl': 'w-28 h-28 text-3xl',
  }

  const ringClass = ring ? 'ring-2 ring-white ring-offset-2' : ''

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={`${sizes[size]} ${ringClass} rounded-full object-cover shrink-0 ${className}`}
      />
    )
  }

  return (
    <div
      className={`${sizes[size]} ${ringClass} rounded-full flex items-center justify-center shrink-0 font-ui font-semibold text-white ${className}`}
      style={{ backgroundColor: getAvatarColor(name) }}
    >
      {getInitials(name)}
    </div>
  )
}