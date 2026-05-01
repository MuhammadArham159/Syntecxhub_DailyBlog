export function getInitials(name = '') {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .substring(0, 2)
}

export function getAvatarColor(name = '') {
  const colors = [
    '#C9933A', '#E85D4A', '#4A7C59', '#7B6FA0',
    '#0ea5e9', '#ec4899', '#10b981', '#f59e0b',
  ]
  const index = name.charCodeAt(0) % colors.length
  return colors[index]
}

export function truncate(str = '', length = 100) {
  return str.length > length ? str.substring(0, length) + '...' : str
}

export function stripHTML(html = '') {
  return html.replace(/<[^>]*>/g, '')
}

export function slugToTitle(slug = '') {
  return slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

export function generateExcerpt(content = '', length = 200) {
  const text = stripHTML(content)
  return truncate(text, length)
}

export function getReadingProgress(position, height) {
  return Math.min(100, Math.max(0, (position / height) * 100))
}

export function debounce(fn, delay = 300) {
  let timer
  return function (...args) {
    clearTimeout(timer)
    timer = setTimeout(() => fn.apply(this, args), delay)
  }
}

export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function scrollToElement(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}