import { useSelector, useDispatch } from 'react-redux'
import { fetchPosts, fetchFeaturedPosts, fetchMyPosts } from '../store/slices/postSlice'

export function usePosts() {
  const dispatch = useDispatch()
  const { posts, featuredPosts, myPosts, loading, total, totalPages, currentPage, creating } = useSelector((s) => s.posts)

  const loadPosts = (params) => dispatch(fetchPosts(params))
  const loadFeatured = () => dispatch(fetchFeaturedPosts())
  const loadMyPosts = (params) => dispatch(fetchMyPosts(params))

  return {
    posts, featuredPosts, myPosts, loading, total,
    totalPages, currentPage, creating,
    loadPosts, loadFeatured, loadMyPosts,
  }
}