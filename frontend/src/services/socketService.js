import { io } from 'socket.io-client'
import { SOCKET_URL } from '../utils/constants'

let socket = null

export const socketService = {
  connect() {
    if (!socket) {
      socket = io(SOCKET_URL, {
        transports: ['websocket', 'polling'],
        reconnectionAttempts: 5,
        reconnectionDelay: 1000,
      })

      socket.on('connect', () => console.log('🔌 Socket connected'))
      socket.on('disconnect', () => console.log('🔌 Socket disconnected'))
      socket.on('connect_error', (err) => console.error('Socket error:', err.message))
    }
    return socket
  },

  disconnect() {
    if (socket) {
      socket.disconnect()
      socket = null
    }
  },

  joinPost(postId) {
    if (socket) socket.emit('joinPost', postId)
  },

  leavePost(postId) {
    if (socket) socket.emit('leavePost', postId)
  },

  onNewComment(cb) {
    if (socket) socket.on('newComment', cb)
  },

  onDeleteComment(cb) {
    if (socket) socket.on('deleteComment', cb)
  },

  onReactionUpdate(cb) {
    if (socket) socket.on('reactionUpdate', cb)
  },

  off(event) {
    if (socket) socket.off(event)
  },

  getSocket() {
    return socket
  },
}