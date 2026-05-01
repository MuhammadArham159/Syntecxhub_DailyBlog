export function calculateReadingTime(content = '') {
  const text = content.replace(/<[^>]*>/g, '')
  const words = text.trim().split(/\s+/).filter(Boolean).length
  const minutes = Math.max(1, Math.ceil(words / 200))
  return minutes
}

export function getWordCount(content = '') {
  const text = content.replace(/<[^>]*>/g, '')
  return text.trim().split(/\s+/).filter(Boolean).length
}