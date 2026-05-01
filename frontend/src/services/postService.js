import api from './api'

export const postService = {
  async getPosts(params = {}) {
    const res = await api.get('/posts', { params })
    return res.data
  },

  async getFeaturedPosts() {
    const res = await api.get('/posts/featured')
    return res.data
  },

  async getPostBySlug(slug) {
    const res = await api.get(`/posts/${slug}`)
    return res.data
  },

  async createPost(data) {
    const res = await api.post('/posts', data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return res.data
  },

  async updatePost(id, data) {
    const res = await api.put(`/posts/${id}`, data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return res.data
  },

  async deletePost(id) {
    const res = await api.delete(`/posts/${id}`)
    return res.data
  },

  async getMyPosts(params = {}) {
    const res = await api.get('/posts/my-posts', { params })
    return res.data
  },

  async reactToPost(id, reaction) {
    const res = await api.post(`/posts/${id}/react`, { reaction })
    return res.data
  },

  async searchPosts(q) {
    const res = await api.get('/posts/search', { params: { q } })
    return res.data
  },
}