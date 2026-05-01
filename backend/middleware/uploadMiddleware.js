const multer = require('multer')
const { CloudinaryStorage } = require('multer-storage-cloudinary')
const cloudinary = require('../config/cloudinary')

const coverStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'dailyblog/covers',
    allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
    transformation: [{ width: 1200, height: 630, crop: 'fill', quality: 'auto' }],
  },
})

const avatarStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'dailyblog/avatars',
    allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
    transformation: [{ width: 200, height: 200, crop: 'fill', quality: 'auto' }],
  },
})

const upload       = multer({ storage: coverStorage,  limits: { fileSize: 5 * 1024 * 1024 } })
const uploadAvatar = multer({ storage: avatarStorage, limits: { fileSize: 2 * 1024 * 1024 } })

module.exports = { upload, uploadAvatar }