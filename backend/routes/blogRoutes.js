const express = require('express')
const router  = express.Router()
const {
  getPosts, getFeaturedPosts, getCategories, getMyPosts,
  getPostBySlug, getPostById, createPost, updatePost, deletePost,
  togglePublish, toggleLike, getComments, addComment, deleteComment,
} = require('../controllers/blogController')
const { protect, optionalAuth } = require('../middleware/authMiddleware')
const { upload } = require('../middleware/uploadMiddleware')

// Public
router.get('/',           getPosts)
router.get('/featured',   getFeaturedPosts)
router.get('/categories', getCategories)

// Protected — specific paths BEFORE /:id
router.get('/my-posts',   protect, getMyPosts)

// Slug route
router.get('/slug/:slug', optionalAuth, getPostBySlug)

// Single post by ID
router.get('/:id',        protect, getPostById)

// Mutations
router.post  ('/',              protect, upload.single('coverImage'), createPost)
router.put   ('/:id',          protect, upload.single('coverImage'), updatePost)
router.delete('/:id',          protect, deletePost)
router.patch ('/:id/publish',  protect, togglePublish)
router.patch ('/:id/like',     protect, toggleLike)

// Comments
router.get   ('/:id/comments',             getComments)
router.post  ('/:id/comments',   protect,  addComment)
router.delete('/:id/comments/:commentId', protect, deleteComment)

module.exports = router