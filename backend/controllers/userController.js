const asyncHandler = require('express-async-handler')
const User = require('../models/User')
const Post = require('../models/Post')
const cloudinary = require('../config/cloudinary')

// @desc  Get user profile by ID
const getUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id)
    .select('-password -verificationToken -resetPasswordToken -resetPasswordExpire')
  if (!user) { res.status(404); throw new Error('User not found') }

  const postCount = await Post.countDocuments({ author: user._id, status: 'published' })
  res.json({ success: true, user, postCount })
})

// @desc  Update profile
const updateProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id)
  const { name, bio, socialLinks } = req.body

  if (name) user.name = name.trim()
  if (bio  !== undefined) user.bio = bio
  if (socialLinks) {
    const links = typeof socialLinks === 'string' ? JSON.parse(socialLinks) : socialLinks
    user.socialLinks = { ...user.socialLinks.toObject?.() || user.socialLinks, ...links }
  }

  if (req.file) {
    if (user.avatarPublicId) {
      await cloudinary.uploader.destroy(user.avatarPublicId).catch(() => {})
    }
    user.avatar         = req.file.path
    user.avatarPublicId = req.file.filename
  }

  await user.save()
  res.json({ success: true, user })
})

// @desc  Change password
const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body
  if (!currentPassword || !newPassword) {
    res.status(400); throw new Error('Both current and new password required')
  }

  const user = await User.findById(req.user._id).select('+password')
  if (!(await user.matchPassword(currentPassword))) {
    res.status(401); throw new Error('Current password is incorrect')
  }

  user.password = newPassword
  await user.save()
  res.json({ success: true, message: 'Password changed successfully' })
})

// @desc  Follow / Unfollow
const toggleFollow = asyncHandler(async (req, res) => {
  if (req.params.id === req.user._id.toString()) {
    res.status(400); throw new Error('You cannot follow yourself')
  }

  const [target, me] = await Promise.all([
    User.findById(req.params.id),
    User.findById(req.user._id),
  ])
  if (!target) { res.status(404); throw new Error('User not found') }

  const isFollowing = me.following.some(id => id.toString() === req.params.id)

  if (isFollowing) {
    me.following     = me.following.filter(id => id.toString() !== req.params.id)
    target.followers = target.followers.filter(id => id.toString() !== req.user._id.toString())
  } else {
    me.following.push(req.params.id)
    target.followers.push(req.user._id)
  }

  await Promise.all([me.save(), target.save()])
  res.json({ success: true, following: !isFollowing, followerCount: target.followers.length })
})

// @desc  Save / Unsave post
const toggleSavePost = asyncHandler(async (req, res) => {
  const user  = await User.findById(req.user._id)
  const { postId } = req.params
  const saved = user.savedPosts.some(id => id.toString() === postId)

  if (saved) {
    user.savedPosts = user.savedPosts.filter(id => id.toString() !== postId)
  } else {
    user.savedPosts.push(postId)
  }

  await user.save()
  res.json({ success: true, saved: !saved })
})

// @desc  Get saved posts
const getSavedPosts = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate({
    path:    'savedPosts',
    populate: { path: 'author', select: 'name avatar' },
  })
  res.json({ success: true, posts: user.savedPosts })
})

// @desc  Get a user's published posts
const getUserPosts = asyncHandler(async (req, res) => {
  const posts = await Post.find({ author: req.params.id, status: 'published' })
    .populate('author', 'name avatar')
    .sort({ publishedAt: -1 })
    .select('-content')
  res.json({ success: true, posts })
})

module.exports = {
  getUserProfile, updateProfile, changePassword,
  toggleFollow, toggleSavePost, getSavedPosts, getUserPosts,
}