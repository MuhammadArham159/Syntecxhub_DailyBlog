import api from './api'

export const userService = {
  async getProfile(id) {
    const res = await api.get(`/users/${id}`)
    return res.data
  },
  async followUser(id) {
    const res = await api.post(`/users/${id}/follow`)
    return res.data
  },
  async savePost(postId) {
    const res = await api.post(`/users/save/${postId}`)
    return res.data
  },
  async getSavedPosts() {
    const res = await api.get('/users/saved')
    return res.data
  },
}