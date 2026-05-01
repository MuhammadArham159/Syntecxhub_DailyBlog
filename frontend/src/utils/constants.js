export const CATEGORIES = {
  TECHNOLOGY: 'technology',
  WEB_DEV: 'web-development',
  AI_ML: 'ai-ml',
  DESIGN: 'design',
  CAREER: 'career',
  PRODUCTIVITY: 'productivity',
  OPEN_SOURCE: 'open-source',
  TUTORIALS: 'tutorials',
}

export const POST_STATUS = {
  DRAFT: 'draft',
  PUBLISHED: 'published',
  ARCHIVED: 'archived',
}

export const REACTIONS = [
  { key: 'like', emoji: '👍', label: 'Helpful' },
  { key: 'love', emoji: '❤️', label: 'Love it' },
  { key: 'fire', emoji: '🔥', label: 'Fire' },
  { key: 'insight', emoji: '💡', label: 'Insightful' },
  { key: 'mindblown', emoji: '🤯', label: 'Mind blown' },
]

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Most Recent' },
  { value: 'popular', label: 'Most Viewed' },
  { value: 'oldest', label: 'Oldest First' },
]

export const CATEGORY_META = {
  technology: { color: '#6366f1', bg: '#EEF2FF', icon: '💻' },
  'web-development': { color: '#0ea5e9', bg: '#F0F9FF', icon: '🌐' },
  'ai-ml': { color: '#8b5cf6', bg: '#F5F3FF', icon: '🤖' },
  design: { color: '#ec4899', bg: '#FDF2F8', icon: '🎨' },
  career: { color: '#f59e0b', bg: '#FFFBEB', icon: '🚀' },
  productivity: { color: '#10b981', bg: '#ECFDF5', icon: '⚡' },
  'open-source': { color: '#3b82f6', bg: '#EFF6FF', icon: '🔓' },
  tutorials: { color: '#ef4444', bg: '#FEF2F2', icon: '📚' },
}

export const MARQUEE_WORDS = [
  'Stories', '✦', 'Ideas', '✦', 'Insights', '✦', 'Knowledge',
  '✦', 'Perspectives', '✦', 'Discoveries', '✦', 'Wisdom', '✦', 'Vision',
]

export const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
export const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000'