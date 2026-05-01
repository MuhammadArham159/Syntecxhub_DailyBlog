const asyncHandler = require('express-async-handler');
const Comment = require('../models/Comment');
const Post = require('../models/Post');
const { getIO } = require('../config/socket');

const getComments = asyncHandler(async (req, res) => {
  const comments = await Comment.find({
    post: req.params.postId,
    parentComment: null,
  })
    .populate('author', 'name avatar')
    .populate({ path: 'replies', populate: { path: 'author', select: 'name avatar' } })
    .sort('-createdAt');

  res.json({ success: true, count: comments.length, comments });
});

const createComment = asyncHandler(async (req, res) => {
  const { content, parentComment } = req.body;
  const { postId } = req.params;

  const post = await Post.findById(postId);
  if (!post) {
    res.status(404);
    throw new Error('Post not found');
  }

  const comment = await Comment.create({
    post: postId,
    author: req.user._id,
    content,
    parentComment: parentComment || null,
  });

  if (parentComment) {
    await Comment.findByIdAndUpdate(parentComment, {
      $push: { replies: comment._id },
    });
  }

  await comment.populate('author', 'name avatar');

  try {
    getIO().to(postId).emit('newComment', comment);
  } catch {}

  res.status(201).json({ success: true, comment });
});

const updateComment = asyncHandler(async (req, res) => {
  const comment = await Comment.findById(req.params.id);

  if (!comment) {
    res.status(404);
    throw new Error('Comment not found');
  }

  if (comment.author.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized');
  }

  comment.content = req.body.content;
  comment.isEdited = true;
  await comment.save();
  await comment.populate('author', 'name avatar');

  res.json({ success: true, comment });
});

const deleteComment = asyncHandler(async (req, res) => {
  const comment = await Comment.findById(req.params.id);

  if (!comment) {
    res.status(404);
    throw new Error('Comment not found');
  }

  if (comment.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized');
  }

  if (comment.parentComment) {
    await Comment.findByIdAndUpdate(comment.parentComment, {
      $pull: { replies: comment._id },
    });
  }

  await Comment.deleteMany({ parentComment: comment._id });
  await Comment.findByIdAndDelete(req.params.id);

  try {
    getIO().to(comment.post.toString()).emit('deleteComment', { commentId: req.params.id });
  } catch {}

  res.json({ success: true, message: 'Comment deleted' });
});

module.exports = { getComments, createComment, updateComment, deleteComment };