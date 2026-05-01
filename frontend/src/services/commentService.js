import api from './api'

export const commentService = {
  async getComments(postId) {
    const res = await api.get(`/posts/${postId}/comments`)
    return res.data
  },

  async createComment(postId, data) {
    const res = await api.post(`/posts/${postId}/comments`, data)
    return res.data
  },

  async updateComment(postId, commentId, data) {
    const res = await api.put(`/posts/${postId}/comments/${commentId}`, data)
    return res.data
  },

  async deleteComment(postId, commentId) {
    const res = await api.delete(`/posts/${postId}/comments/${commentId}`)
    return res.data
  },
}