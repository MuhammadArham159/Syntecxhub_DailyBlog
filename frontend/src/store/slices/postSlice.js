import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { postService } from '../../services/postService'
import toast from 'react-hot-toast'

export const fetchPosts = createAsyncThunk('posts/fetchAll', async (params, { rejectWithValue }) => {
  try {
    return await postService.getPosts(params)
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const fetchFeaturedPosts = createAsyncThunk('posts/featured', async (_, { rejectWithValue }) => {
  try {
    return await postService.getFeaturedPosts()
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const fetchPostBySlug = createAsyncThunk('posts/fetchOne', async (slug, { rejectWithValue }) => {
  try {
    return await postService.getPostBySlug(slug)
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const createPost = createAsyncThunk('posts/create', async (data, { rejectWithValue }) => {
  try {
    const res = await postService.createPost(data)
    toast.success('Post created successfully! ✨')
    return res
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const updatePost = createAsyncThunk('posts/update', async ({ id, data }, { rejectWithValue }) => {
  try {
    const res = await postService.updatePost(id, data)
    toast.success('Post updated!')
    return res
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const deletePost = createAsyncThunk('posts/delete', async (id, { rejectWithValue }) => {
  try {
    await postService.deletePost(id)
    toast.success('Post deleted')
    return id
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const fetchMyPosts = createAsyncThunk('posts/myPosts', async (params, { rejectWithValue }) => {
  try {
    return await postService.getMyPosts(params)
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

const postSlice = createSlice({
  name: 'posts',
  initialState: {
    posts: [],
    featuredPosts: [],
    currentPost: null,
    myPosts: [],
    loading: false,
    creating: false,
    total: 0,
    totalPages: 1,
    currentPage: 1,
    error: null,
  },
  reducers: {
    clearCurrentPost(state) { state.currentPost = null },
    updateReactions(state, action) {
      if (state.currentPost) {
        state.currentPost.reactions = action.payload
      }
    },
    clearError(state) { state.error = null },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => { state.loading = true })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false
        state.posts = action.payload.posts
        state.total = action.payload.total
        state.totalPages = action.payload.totalPages
        state.currentPage = action.payload.currentPage
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(fetchFeaturedPosts.fulfilled, (state, action) => {
        state.featuredPosts = action.payload.posts
      })
      .addCase(fetchPostBySlug.pending, (state) => { state.loading = true; state.currentPost = null })
      .addCase(fetchPostBySlug.fulfilled, (state, action) => {
        state.loading = false
        state.currentPost = action.payload.post
      })
      .addCase(fetchPostBySlug.rejected, (state) => { state.loading = false })
      .addCase(createPost.pending, (state) => { state.creating = true })
      .addCase(createPost.fulfilled, (state, action) => {
        state.creating = false
        state.myPosts.unshift(action.payload.post)
      })
      .addCase(createPost.rejected, (state, action) => {
        state.creating = false
        if (action.payload) toast.error(action.payload)
      })
      .addCase(updatePost.fulfilled, (state, action) => {
        const idx = state.myPosts.findIndex((p) => p._id === action.payload.post._id)
        if (idx !== -1) state.myPosts[idx] = action.payload.post
        if (state.currentPost?._id === action.payload.post._id) {
          state.currentPost = action.payload.post
        }
      })
      .addCase(deletePost.fulfilled, (state, action) => {
        state.myPosts = state.myPosts.filter((p) => p._id !== action.payload)
        state.posts = state.posts.filter((p) => p._id !== action.payload)
      })
      .addCase(fetchMyPosts.pending, (state) => { state.loading = true })
      .addCase(fetchMyPosts.fulfilled, (state, action) => {
        state.loading = false
        state.myPosts = action.payload.posts
      })
      .addCase(fetchMyPosts.rejected, (state) => { state.loading = false })
  },
})

export const { clearCurrentPost, updateReactions, clearError } = postSlice.actions
export default postSlice.reducer