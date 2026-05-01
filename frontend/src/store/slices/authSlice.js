import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { authService } from '../../services/authService'
import toast from 'react-hot-toast'

export const register = createAsyncThunk('auth/register', async (data, { rejectWithValue }) => {
  try {
    const res = await authService.register(data)
    localStorage.setItem('dailyblog_token', res.token)
    localStorage.setItem('dailyblog_user', JSON.stringify(res.user))
    return res
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Registration failed')
  }
})

export const login = createAsyncThunk('auth/login', async (data, { rejectWithValue }) => {
  try {
    const res = await authService.login(data)
    localStorage.setItem('dailyblog_token', res.token)
    localStorage.setItem('dailyblog_user', JSON.stringify(res.user))
    return res
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Login failed')
  }
})

export const loadUser = createAsyncThunk('auth/loadUser', async (_, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem('dailyblog_token')
    if (!token) return rejectWithValue('No token')
    const res = await authService.getMe()
    return res
  } catch (err) {
    localStorage.removeItem('dailyblog_token')
    localStorage.removeItem('dailyblog_user')
    return rejectWithValue('Session expired')
  }
})

export const updateProfile = createAsyncThunk('auth/updateProfile', async (data, { rejectWithValue }) => {
  try {
    const res = await authService.updateProfile(data)
    localStorage.setItem('dailyblog_user', JSON.stringify(res.user))
    return res
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Update failed')
  }
})

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: localStorage.getItem('dailyblog_token'),
    isAuthenticated: false,
    loading: false,
    initializing: true,
    error: null,
  },
  reducers: {
    logout(state) {
      state.user = null
      state.token = null
      state.isAuthenticated = false
      localStorage.removeItem('dailyblog_token')
      localStorage.removeItem('dailyblog_user')
      toast.success('Signed out successfully')
    },
    clearError(state) {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(register.pending, (state) => { state.loading = true; state.error = null })
      .addCase(register.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload.user
        state.token = action.payload.token
        state.isAuthenticated = true
        toast.success(`Welcome to DailyBlog, ${action.payload.user.name}! ✨`)
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
        toast.error(action.payload)
      })
      .addCase(login.pending, (state) => { state.loading = true; state.error = null })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload.user
        state.token = action.payload.token
        state.isAuthenticated = true
        toast.success(`Welcome back, ${action.payload.user.name}! 👋`)
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
        toast.error(action.payload)
      })
      .addCase(loadUser.pending, (state) => { state.initializing = true })
      .addCase(loadUser.fulfilled, (state, action) => {
        state.initializing = false
        state.user = action.payload.user
        state.isAuthenticated = true
      })
      .addCase(loadUser.rejected, (state) => {
        state.initializing = false
        state.isAuthenticated = false
        state.user = null
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.user = action.payload.user
        toast.success('Profile updated!')
      })
      .addCase(updateProfile.rejected, (state, action) => {
        toast.error(action.payload)
      })
  },
})

export const { logout, clearError } = authSlice.actions
export default authSlice.reducer