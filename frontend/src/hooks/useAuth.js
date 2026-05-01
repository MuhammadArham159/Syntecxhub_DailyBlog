import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../store/slices/authSlice'
import { useNavigate } from 'react-router-dom'

export function useAuth() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user, isAuthenticated, loading, initializing, token } = useSelector((s) => s.auth)

  const handleLogout = () => {
    dispatch(logout())
    navigate('/')
  }

  const isOwner = (resourceUserId) => {
    return user && resourceUserId && user._id === resourceUserId?.toString()
  }

  const isAdmin = user?.role === 'admin'
  const isAuthor = user?.role === 'author' || isAdmin

  return {
    user,
    isAuthenticated,
    loading,
    initializing,
    token,
    logout: handleLogout,
    isOwner,
    isAdmin,
    isAuthor,
  }
}