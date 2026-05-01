import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { commentService } from '../../services/commentService'
import toast from 'react-hot-toast'

export const fetchComments = createAsyncThunk('comments/fetch', async (postId, { rejectWithValue }) => {
  try {
    return await commentService.getComments(postId)
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const addComment = createAsyncThunk('comments/add', async ({ postId, data }, { rejectWithValue }) => {
  try {
    return await commentService.createComment(postId, data)
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const editComment = createAsyncThunk('comments/edit', async ({ postId, commentId, data }, { rejectWithValue }) => {
  try {
    return await commentService.updateComment(postId, commentId, data)
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const removeComment = createAsyncThunk('comments/remove', async ({ postId, commentId }, { rejectWithValue }) => {
  try {
    await commentService.deleteComment(postId, commentId)
    return commentId
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

const commentSlice = createSlice({
  name: 'comments',
  initialState: {
    comments: [],
    loading: false,
    submitting: false,
    error: null,
  },
  reducers: {
    addLiveComment(state, action) {
      const exists = state.comments.find((c) => c._id === action.payload._id)
      if (!exists) state.comments.unshift(action.payload)
    },
    removeLiveComment(state, action) {
      state.comments = state.comments.filter((c) => c._id !== action.payload)
    },
    clearComments(state) {
      state.comments = []
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchComments.pending, (state) => { state.loading = true })
      .addCase(fetchComments.fulfilled, (state, action) => {
        state.loading = false
        state.comments = action.payload.comments
      })
      .addCase(fetchComments.rejected, (state) => { state.loading = false })
      .addCase(addComment.pending, (state) => { state.submitting = true })
      .addCase(addComment.fulfilled, (state, action) => {
        state.submitting = false
        if (!action.payload.comment.parentComment) {
          const exists = state.comments.find((c) => c._id === action.payload.comment._id)
          if (!exists) state.comments.unshift(action.payload.comment)
        }
        toast.success('Comment posted!')
      })
      .addCase(addComment.rejected, (state, action) => {
        state.submitting = false
        toast.error(action.payload || 'Failed to post comment')
      })
      .addCase(editComment.fulfilled, (state, action) => {
        const idx = state.comments.findIndex((c) => c._id === action.payload.comment._id)
        if (idx !== -1) state.comments[idx] = action.payload.comment
        toast.success('Comment updated!')
      })
      .addCase(removeComment.fulfilled, (state, action) => {
        state.comments = state.comments.filter((c) => c._id !== action.payload)
        toast.success('Comment deleted')
      })
  },
})

export const { addLiveComment, removeLiveComment, clearComments } = commentSlice.actions
export default commentSlice.reducer