import { useEffect, useRef } from 'react'
import { useDispatch } from 'react-redux'
import { socketService } from '../services/socketService'
import { addLiveComment, removeLiveComment } from '../store/slices/commentSlice'
import { updateReactions } from '../store/slices/postSlice'

export function useSocket(postId) {
  const dispatch = useDispatch()
  const connected = useRef(false)

  useEffect(() => {
    if (!postId) return

    const socket = socketService.connect()
    socketService.joinPost(postId)
    connected.current = true

    socketService.onNewComment((comment) => {
      dispatch(addLiveComment(comment))
    })

    socketService.onDeleteComment(({ commentId }) => {
      dispatch(removeLiveComment(commentId))
    })

    socketService.onReactionUpdate(({ reactions }) => {
      dispatch(updateReactions(reactions))
    })

    return () => {
      socketService.leavePost(postId)
      socketService.off('newComment')
      socketService.off('deleteComment')
      socketService.off('reactionUpdate')
    }
  }, [postId, dispatch])
}