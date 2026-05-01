const express = require('express');
const router = express.Router();
const {
  getPosts, getFeaturedPosts, getPostBySlug, createPost,
  updatePost, deletePost, getMyPosts, reactToPost, searchPosts,
} = require('../controllers/postController');
const { protect, optionalAuth } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/', getPosts);
router.get('/featured', getFeaturedPosts);
router.get('/search', searchPosts);
router.get('/my-posts', protect, getMyPosts);
router.get('/:slug', optionalAuth, getPostBySlug);
router.post('/', protect, upload.single('coverImage'), createPost);
router.put('/:id', protect, upload.single('coverImage'), updatePost);
router.delete('/:id', protect, deletePost);
router.post('/:id/react', optionalAuth, reactToPost);

module.exports = router;