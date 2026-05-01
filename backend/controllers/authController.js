const asyncHandler = require('express-async-handler')
const jwt = require('jsonwebtoken')
const crypto = require('crypto')
const User = require('../models/User')
const sendEmail = require('../utils/sendEmail')

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE || '7d' })

const safeUser = (user) => ({
  _id:        user._id,
  name:       user.name,
  email:      user.email,
  role:       user.role,
  avatar:     user.avatar,
  bio:        user.bio,
  isVerified: user.isVerified,
})

const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body

  if (!name || !email || !password) {
    res.status(400)
    throw new Error('All fields are required')
  }

  if (await User.findOne({ email })) {
    res.status(400)
    throw new Error('Email already registered')
  }

  const verificationToken = crypto.randomBytes(32).toString('hex')
  const user = await User.create({ name, email, password, verificationToken })

  try {
    const url = `${process.env.CLIENT_URL}/verify-email?token=${verificationToken}`
    await sendEmail({
      to:      email,
      subject: 'Verify your DailyBlog account',
      html:    `<p>Hi ${name}! <a href="${url}">Click here</a> to verify your email.</p>`,
    })
  } catch (_) {
    // non-blocking — registration still succeeds if email fails
  }

  res.status(201).json({
    success: true,
    message: 'Account created! Check your email to verify.',
    token:   generateToken(user._id),
    user:    safeUser(user),
  })
})

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    res.status(400)
    throw new Error('Email and password required')
  }

  const user = await User.findOne({ email }).select('+password')

  if (!user || !(await user.matchPassword(password))) {
    res.status(401)
    throw new Error('Invalid email or password')
  }

  res.json({
    success: true,
    token:   generateToken(user._id),
    user:    safeUser(user),
  })
})

const getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id)
  res.json({ success: true, user })
})

const verifyEmail = asyncHandler(async (req, res) => {
  const { token } = req.query

  const user = await User.findOne({ verificationToken: token })
  if (!user) {
    res.status(400)
    throw new Error('Invalid or expired verification token')
  }

  user.isVerified = true
  user.verificationToken = undefined
  await user.save()

  res.json({ success: true, message: 'Email verified! You can now log in.' })
})

const forgotPassword = asyncHandler(async (req, res) => {
  const user = await User.findOne({ email: req.body.email })
  if (!user) {
    res.status(404)
    throw new Error('No account found with that email')
  }

  const resetToken = crypto.randomBytes(32).toString('hex')
  user.resetPasswordToken  = crypto.createHash('sha256').update(resetToken).digest('hex')
  user.resetPasswordExpire = Date.now() + 3600000
  await user.save()

  try {
    const url = `${process.env.CLIENT_URL}/reset-password?token=${resetToken}`
    await sendEmail({
      to:      user.email,
      subject: 'DailyBlog — Reset Your Password',
      html:    `<p><a href="${url}">Click here</a> to reset your password. Expires in 1 hour.</p>`,
    })
    res.json({ success: true, message: 'Password reset email sent' })
  } catch (_) {
    user.resetPasswordToken  = undefined
    user.resetPasswordExpire = undefined
    await user.save()
    res.status(500)
    throw new Error('Failed to send email. Try again later.')
  }
})

const resetPassword = asyncHandler(async (req, res) => {
  const { token, password } = req.body

  if (!token || !password) {
    res.status(400)
    throw new Error('Token and new password required')
  }

  const hashed = crypto.createHash('sha256').update(token).digest('hex')
  const user = await User.findOne({
    resetPasswordToken:  hashed,
    resetPasswordExpire: { $gt: Date.now() },
  })

  if (!user) {
    res.status(400)
    throw new Error('Invalid or expired token')
  }

  user.password            = password
  user.resetPasswordToken  = undefined
  user.resetPasswordExpire = undefined
  await user.save()

  res.json({
    success: true,
    message: 'Password reset successful',
    token:   generateToken(user._id),
  })
})

module.exports = {
  register,
  login,
  getMe,
  verifyEmail,
  forgotPassword,
  resetPassword,
}