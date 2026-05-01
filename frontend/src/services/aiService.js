import api from './api'

export const aiService = {
  async generateOutline(title) {
    const res = await api.post('/ai/outline', { title })
    return res.data
  },

  async improveWriting(text) {
    const res = await api.post('/ai/improve', { text })
    return res.data
  },

  async summarizePost(content) {
    const res = await api.post('/ai/summarize', { content })
    return res.data
  },

  async generateSEO(title, content) {
    const res = await api.post('/ai/seo', { title, content })
    return res.data
  },
}