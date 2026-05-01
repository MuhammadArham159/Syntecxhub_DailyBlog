const asyncHandler = require('express-async-handler')
const Post = require('../models/Post')
const Comment = require('../models/Comment')
const cloudinary = require('../config/cloudinary')

// @desc  Get all published posts (paginated + filtered)
const getPosts = asyncHandler(async (req, res) => {
  const page  = parseInt(req.query.page)  || 1
  const limit = parseInt(req.query.limit) || 10
  const skip  = (page - 1) * limit

  const query = { status: 'published' }
  if (req.query.category) query.category = req.query.category
  if (req.query.tag)      query.tags = req.query.tag
  if (req.query.author)   query.author = req.query.author
  if (req.query.search) {
    query.$or = [
      { title:   { $regex: req.query.search, $options: 'i' } },
      { excerpt: { $regex: req.query.search, $options: 'i' } },
    ]
  }

  const [posts, total] = await Promise.all([
    Post.find(query)
      .populate('author', 'name avatar bio')
      .sort({ publishedAt: -1 })
      .skip(skip)
      .limit(limit)
      .select('-content'),
    Post.countDocuments(query),
  ])

  res.json({ success: true, posts, pagination: { page, limit, total, pages: Math.ceil(total / limit) } })
})

// @desc  Get featured/trending posts
const getFeaturedPosts = asyncHandler(async (req, res) => {
  const posts = await Post.find({ status: 'published' })
    .populate('author', 'name avatar')
    .sort({ views: -1 })
    .limit(6)
    .select('-content')
  res.json({ success: true, posts })
})

// @desc  Get categories with counts
const getCategories = asyncHandler(async (req, res) => {
  const categories = await Post.aggregate([
    { $match: { status: 'published' } },
    { $group: { _id: '$category', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
  ])
  res.json({ success: true, categories })
})

// @desc  Get current user's posts (all statuses)
const getMyPosts = asyncHandler(async (req, res) => {
  const page  = parseInt(req.query.page)  || 1
  const limit = parseInt(req.query.limit) || 10

  const query = { author: req.user._id }
  if (req.query.status) query.status = req.query.status

  const [posts, total] = await Promise.all([
    Post.find(query)
      .sort({ updatedAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .select('-content'),
    Post.countDocuments(query),
  ])

  res.json({ success: true, posts, pagination: { page, limit, total, pages: Math.ceil(total / limit) } })
})

// @desc  Get post by slug (public)
const getPostBySlug = asyncHandler(async (req, res) => {
  const post = await Post.findOne({ slug: req.params.slug, status: 'published' })
    .populate('author', 'name avatar bio socialLinks followers')
  if (!post) { res.status(404); throw new Error('Post not found') }

  await Post.findByIdAndUpdate(post._id, { $inc: { views: 1 } })
  res.json({ success: true, post })
})

// @desc  Get post by ID (for editing — protected)
const getPostById = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id).populate('author', 'name avatar')
  if (!post) { res.status(404); throw new Error('Post not found') }

  const isOwner = post.author._id.toString() === req.user._id.toString()
  const isAdmin = req.user.role === 'admin'
  if (post.status === 'draft' && !isOwner && !isAdmin) {
    res.status(403); throw new Error('Access denied')
  }

  res.json({ success: true, post })
})

// Helper — parse tags from body (handles both array and comma-string)
const parseTags = (tags) => {
  if (!tags) return []
  if (Array.isArray(tags)) return tags.map(t => t.trim()).filter(Boolean)
  return tags.split(',').map(t => t.trim()).filter(Boolean)
}

// @desc  Create post
const createPost = asyncHandler(async (req, res) => {
  const { title, content, excerpt, category, tags, status, seo } = req.body

  if (!title?.trim())   { res.status(400); throw new Error('Title is required') }
  if (!content?.trim()) { res.status(400); throw new Error('Content is required') }

  const isPublishing = status === 'published'

  const postData = {
    title:    title.trim(),
    content,
    excerpt:  excerpt?.trim() || '',
    category: category?.trim() || 'General',
    tags:     parseTags(tags),
    author:   req.user._id,
    status:   isPublishing ? 'published' : 'draft',
    seo:      seo ? (typeof seo === 'string' ? JSON.parse(seo) : seo) : {},
  }

  if (isPublishing) postData.publishedAt = new Date()

  if (req.file) {
    postData.coverImage         = req.file.path
    postData.coverImagePublicId = req.file.filename
  }

  const post = await Post.create(postData)
  await post.populate('author', 'name avatar')

  res.status(201).json({ success: true, post })
})

// @desc  Update post
const updatePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id)
  if (!post) { res.status(404); throw new Error('Post not found') }

  const isOwner = post.author.toString() === req.user._id.toString()
  if (!isOwner && req.user.role !== 'admin') {
    res.status(403); throw new Error('Not authorized to edit this post')
  }

  const { title, content, excerpt, category, tags, status, seo } = req.body

  if (title   !== undefined) post.title   = title.trim()
  if (content !== undefined) post.content = content
  if (excerpt !== undefined) post.excerpt = excerpt.trim()
  if (category) post.category = category.trim()
  if (tags !== undefined) post.tags = parseTags(tags)
  if (seo) {
    const parsedSEO = typeof seo === 'string' ? JSON.parse(seo) : seo
    post.seo = { ...post.seo.toObject?.() || post.seo, ...parsedSEO }
  }

  // Publish / unpublish
  if (status === 'published' && post.status !== 'published') {
    post.status      = 'published'
    post.publishedAt = post.publishedAt || new Date()
  } else if (status === 'draft') {
    post.status = 'draft'
  }

  // Replace cover image
  if (req.file) {
    if (post.coverImagePublicId) {
      await cloudinary.uploader.destroy(post.coverImagePublicId).catch(() => {})
    }
    post.coverImage         = req.file.path
    post.coverImagePublicId = req.file.filename
  }

  const updated = await post.save()
  await updated.populate('author', 'name avatar')

  res.json({ success: true, post: updated })
})

// @desc  Delete post
const deletePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id)
  if (!post) { res.status(404); throw new Error('Post not found') }

  const isOwner = post.author.toString() === req.user._id.toString()
  if (!isOwner && req.user.role !== 'admin') {
    res.status(403); throw new Error('Not authorized')
  }

  if (post.coverImagePublicId) {
    await cloudinary.uploader.destroy(post.coverImagePublicId).catch(() => {})
  }
  await Comment.deleteMany({ post: post._id })
  await post.deleteOne()

  res.json({ success: true, message: 'Post deleted successfully' })
})

// @desc  Toggle publish status (quick endpoint)
const togglePublish = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id)
  if (!post) { res.status(404); throw new Error('Post not found') }

  const isOwner = post.author.toString() === req.user._id.toString()
  if (!isOwner && req.user.role !== 'admin') {
    res.status(403); throw new Error('Not authorized')
  }

  if (post.status === 'published') {
    post.status = 'draft'
  } else {
    post.status      = 'published'
    post.publishedAt = post.publishedAt || new Date()
  }

  await post.save()
  res.json({ success: true, status: post.status, post })
})

// @desc  Like / Unlike post
const toggleLike = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id)
  if (!post) { res.status(404); throw new Error('Post not found') }

  const uid    = req.user._id.toString()
  const liked  = post.likes.some(id => id.toString() === uid)

  if (liked) {
    post.likes = post.likes.filter(id => id.toString() !== uid)
  } else {
    post.likes.push(req.user._id)
  }

  await post.save()
  res.json({ success: true, likes: post.likes.length, liked: !liked })
})

// @desc  Get comments for a post
const getComments = asyncHandler(async (req, res) => {
  const comments = await Comment.find({ post: req.params.id, parentComment: null })
    .populate('author', 'name avatar')
    .sort({ createdAt: -1 })
  res.json({ success: true, comments })
})

// @desc  Add comment
const addComment = asyncHandler(async (req, res) => {
  const { content, parentComment } = req.body
  if (!content?.trim()) { res.status(400); throw new Error('Comment cannot be empty') }

  const post = await Post.findById(req.params.id)
  if (!post) { res.status(404); throw new Error('Post not found') }

  const comment = await Comment.create({
    post:          req.params.id,
    author:        req.user._id,
    content:       content.trim(),
    parentComment: parentComment || null,
  })
  await comment.populate('author', 'name avatar')

  res.status(201).json({ success: true, comment })
})

// @desc  Delete comment
const deleteComment = asyncHandler(async (req, res) => {
  const comment = await Comment.findById(req.params.commentId)
  if (!comment) { res.status(404); throw new Error('Comment not found') }

  const isOwner = comment.author.toString() === req.user._id.toString()
  if (!isOwner && req.user.role !== 'admin') {
    res.status(403); throw new Error('Not authorized')
  }

  await comment.deleteOne()
  res.json({ success: true, message: 'Comment deleted' })
})

module.exports = {
  getPosts, getFeaturedPosts, getCategories, getMyPosts,
  getPostBySlug, getPostById, createPost, updatePost, deletePost,
  togglePublish, toggleLike, getComments, addComment, deleteComment,
}