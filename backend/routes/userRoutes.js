const express = require('express')
const router  = express.Router()
const {
  getUserProfile, updateProfile, changePassword,
  toggleFollow, toggleSavePost, getSavedPosts, getUserPosts,
} = require('../controllers/userController')
const { protect } = require('../middleware/authMiddleware')
const { uploadAvatar } = require('../middleware/uploadMiddleware')

// Specific paths before /:id
router.get('/saved',                        protect, getSavedPosts)
router.put('/profile',                      protect, uploadAvatar.single('avatar'), updateProfile)
router.put('/change-password',              protect, changePassword)
router.post('/saved/:postId',               protect, toggleSavePost)

// Dynamic
router.get ('/:id',        getUserProfile)
router.get ('/:id/posts',  getUserPosts)
router.post('/:id/follow', protect, toggleFollow)

module.exports = router