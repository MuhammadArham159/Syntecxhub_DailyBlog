import { formatDistanceToNow, format, isThisYear } from 'date-fns'

export function formatDate(dateStr) {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  if (isThisYear(date)) return format(date, 'MMM d')
  return format(date, 'MMM d, yyyy')
}

export function formatDateFull(dateStr) {
  if (!dateStr) return ''
  return format(new Date(dateStr), 'MMMM d, yyyy')
}

export function formatRelative(dateStr) {
  if (!dateStr) return ''
  return formatDistanceToNow(new Date(dateStr), { addSuffix: true })
}

export function formatViews(count = 0) {
  if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`
  if (count >= 1000) return `${(count / 1000).toFixed(1)}K`
  return count.toString()
}

export function formatReadTime(minutes = 1) {
  if (minutes < 1) return '< 1 min read'
  return `${minutes} min read`
}

export function formatNumber(n = 0) {
  return new Intl.NumberFormat('en-US').format(n)
}