const asyncHandler = require('express-async-handler')
const slugify = require('slugify')
const Post = require('../models/Post')
const Category = require('../models/Category')
const Comment = require('../models/Comment')
const { getIO } = require('../config/socket')

const sanitizeContent = (html) => {
  if (!html) return ''
  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/on\w+\s*=\s*"[^"]*"/gi, '')
    .replace(/on\w+\s*=\s*'[^']*'/gi, '')
    .replace(/javascript:/gi, '')
    .trim()
}

const calcReadTime = (content) => {
  const text = content.replace(/<[^>]*>/g, '')
  const words = text.trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(words / 200))
}

const generateUniqueSlug = async (title) => {
  let slug = slugify(title, { lower: true, strict: true, trim: true })
  if (!slug) slug = 'post-' + Date.now()
  let exists = await Post.findOne({ slug })
  let counter = 1
  while (exists) {
    slug = `${slugify(title, { lower: true, strict: true })}-${counter}`
    exists = await Post.findOne({ slug })
    counter++
  }
  return slug
}

const getPosts = asyncHandler(async (req, res) => {
  const filter = { status: 'published' }
  if (req.query.category) filter.category = req.query.category
  if (req.query.author) filter.author = req.query.author
  if (req.query.tag) filter.tags = req.query.tag

  const sortMap = { newest: '-createdAt', oldest: 'createdAt', popular: '-views' }
  const sortBy = sortMap[req.query.sort] || '-createdAt'

  const page = parseInt(req.query.page) || 1
  const limit = parseInt(req.query.limit) || 10
  const skip = (page - 1) * limit

  if (req.query.keyword) {
    filter.$text = { $search: req.query.keyword }
  }

  const [posts, total] = await Promise.all([
    Post.find(filter)
      .populate('author', 'name avatar bio')
      .populate('category', 'name slug color icon')
      .sort(sortBy)
      .skip(skip)
      .limit(limit),
    Post.countDocuments(filter),
  ])

  res.json({
    success: true,
    count: posts.length,
    total,
    totalPages: Math.ceil(total / limit),
    currentPage: page,
    posts,
  })
})

const getFeaturedPosts = asyncHandler(async (req, res) => {
  const posts = await Post.find({ status: 'published', isFeatured: true })
    .populate('author', 'name avatar')
    .populate('category', 'name slug color icon')
    .sort('-createdAt')
    .limit(5)
  res.json({ success: true, posts })
})

const getPostBySlug = asyncHandler(async (req, res) => {
  const post = await Post.findOne({ slug: req.params.slug, status: 'published' })
    .populate('author', 'name avatar bio socialLinks followers')
    .populate('category', 'name slug color icon')

  if (!post) { res.status(404); throw new Error('Post not found') }

  const sessionKey = req.ip + '_' + post._id
  if (!post.viewedBy.includes(sessionKey)) {
    post.viewedBy.push(sessionKey)
    post.views += 1
    const today = new Date().toISOString().split('T')[0]
    const dayEntry = post.dailyViews.find((d) => d.date === today)
    if (dayEntry) dayEntry.count += 1
    else post.dailyViews.push({ date: today, count: 1 })
    await post.save()
  }

  res.json({ success: true, post })
})

const createPost = asyncHandler(async (req, res) => {
  const { title, content, category, tags, status, excerpt, metaTitle, metaDescription } = req.body

  if (!title?.trim()) { res.status(400); throw new Error('Title is required') }
  if (!content?.trim() || content === '<p><br></p>') { res.status(400); throw new Error('Content is required') }
  if (!category) { res.status(400); throw new Error('Category is required') }

  const categoryExists = await Category.findById(category)
  if (!categoryExists) { res.status(400); throw new Error('Invalid category') }

  const sanitized = sanitizeContent(content)
  const slug = await generateUniqueSlug(title.trim())
  const readTime = calcReadTime(content)

  let parsedTags = []
  if (tags) {
    try {
      parsedTags = typeof tags === 'string' ? JSON.parse(tags) : tags
    } catch {
      parsedTags = tags.split(',').map((t) => t.trim()).filter(Boolean)
    }
  }

  const postData = {
    title: title.trim(),
    slug,
    content: sanitized,
    excerpt: excerpt?.trim() || sanitized.replace(/<[^>]*>/g, '').substring(0, 200),
    author: req.user._id,
    category,
    tags: Array.isArray(parsedTags) ? parsedTags.slice(0, 5) : [],
    status: status || 'draft',
    readTime,
    metaTitle: metaTitle?.trim() || title.trim(),
    metaDescription: metaDescription?.trim() || '',
  }

  if (req.file) {
    postData.coverImage = req.file.path
    postData.coverImagePublicId = req.file.filename
  }

  const post = await Post.create(postData)
  await Category.findByIdAndUpdate(category, { $inc: { postCount: 1 } })
  
  const populatedPost = await Post.findById(post._id)
    .populate('author', 'name avatar')
    .populate('category', 'name slug color icon')

  res.status(201).json({ success: true, post: populatedPost })
})

const updatePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id)
  if (!post) { res.status(404); throw new Error('Post not found') }
  if (post.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403); throw new Error('Not authorized')
  }

  const { title, content, category, tags, status, excerpt, metaTitle, metaDescription, isFeatured } = req.body

  if (title?.trim()) {
    post.title = title.trim()
    post.slug = await generateUniqueSlug(title.trim())
  }
  if (content?.trim()) {
    post.content = sanitizeContent(content)
    post.readTime = calcReadTime(content)
  }
  if (category) {
    const catExists = await Category.findById(category)
    if (catExists) post.category = category
  }
  if (tags) {
    try { 
      post.tags = typeof tags === 'string' ? JSON.parse(tags).slice(0, 5) : tags.slice(0, 5)
    } catch { 
      post.tags = tags.split(',').map((t) => t.trim()).filter(Boolean).slice(0, 5) 
    }
  }
  if (status) post.status = status
  if (excerpt?.trim()) post.excerpt = excerpt.trim()
  if (metaTitle?.trim()) post.metaTitle = metaTitle.trim()
  if (metaDescription?.trim()) post.metaDescription = metaDescription.trim()
  if (isFeatured !== undefined) post.isFeatured = isFeatured === 'true' || isFeatured === true
  if (req.file) {
    post.coverImage = req.file.path
    post.coverImagePublicId = req.file.filename
  }

  await post.save()
  await post.populate('author', 'name avatar')
  await post.populate('category', 'name slug color icon')
  res.json({ success: true, post })
})

const deletePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id)
  if (!post) { res.status(404); throw new Error('Post not found') }
  if (post.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403); throw new Error('Not authorized')
  }
  await Category.findByIdAndUpdate(post.category, { $inc: { postCount: -1 } })
  await Comment.deleteMany({ post: post._id })
  await Post.findByIdAndDelete(req.params.id)
  res.json({ success: true, message: 'Post deleted' })
})

const getMyPosts = asyncHandler(async (req, res) => {
  const filter = { author: req.user._id }
  if (req.query.status) filter.status = req.query.status
  const posts = await Post.find(filter)
    .populate('category', 'name slug color icon')
    .sort('-createdAt')
  res.json({ success: true, count: posts.length, posts })
})

const reactToPost = asyncHandler(async (req, res) => {
  const { reaction } = req.body
  const valid = ['like', 'love', 'fire', 'insight', 'mindblown']
  if (!valid.includes(reaction)) { res.status(400); throw new Error('Invalid reaction') }
  const post = await Post.findById(req.params.id)
  if (!post) { res.status(404); throw new Error('Post not found') }
  const userId = req.user ? req.user._id.toString() : req.ip
  const existing = post.reactedBy.find((r) => r.userId === userId)
  if (existing) {
    if (existing.reaction === reaction) {
      post.reactions[reaction] = Math.max(0, post.reactions[reaction] - 1)
      post.reactedBy = post.reactedBy.filter((r) => r.userId !== userId)
    } else {
      post.reactions[existing.reaction] = Math.max(0, post.reactions[existing.reaction] - 1)
      post.reactions[reaction] += 1
      existing.reaction = reaction
    }
  } else {
    post.reactions[reaction] += 1
    post.reactedBy.push({ userId, reaction })
  }
  await post.save()
  try { getIO().to(post._id.toString()).emit('reactionUpdate', { reactions: post.reactions }) } catch {}
  res.json({ success: true, reactions: post.reactions })
})

const searchPosts = asyncHandler(async (req, res) => {
  const { q } = req.query
  if (!q?.trim()) { res.status(400); throw new Error('Search query required') }
  const posts = await Post.find({
    $text: { $search: q },
    status: 'published',
  })
    .populate('author', 'name avatar')
    .populate('category', 'name slug color icon')
    .limit(20)
  res.json({ success: true, count: posts.length, posts })
})

module.exports = {
  getPosts, getFeaturedPosts, getPostBySlug, createPost,
  updatePost, deletePost, getMyPosts, reactToPost, searchPosts,
}