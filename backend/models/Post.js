const mongoose = require('mongoose')
const slugify = require('slugify')

const postSchema = new mongoose.Schema(
  {
    title:              { type: String, required: true, trim: true, maxlength: 200 },
    slug:               { type: String, unique: true },
    content:            { type: String, required: true },
    excerpt:            { type: String, maxlength: 500, default: '' },
    author:             { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    category:           { type: String, default: 'General', trim: true },
    tags:               [{ type: String, trim: true, lowercase: true }],
    coverImage:         { type: String, default: '' },
    coverImagePublicId: { type: String, default: '' },
    status:             { type: String, enum: ['draft', 'published'], default: 'draft' },
    publishedAt:        { type: Date },
    likes:              [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    views:              { type: Number, default: 0 },
    readTime:           { type: Number, default: 1 },
    seo: {
      metaTitle:       { type: String, default: '' },
      metaDescription: { type: String, default: '' },
    },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
)

// Auto slug + readTime
postSchema.pre('save', async function (next) {
  if (this.isModified('title')) {
    let base = slugify(this.title, { lower: true, strict: true })
    const conflict = await this.constructor.findOne({ slug: base, _id: { $ne: this._id } })
    this.slug = conflict ? `${base}-${Date.now()}` : base
  }

  if (this.isModified('content')) {
    const words = this.content.replace(/<[^>]*>/g, '').split(/\s+/).length
    this.readTime = Math.max(1, Math.ceil(words / 200))
  }

  next()
})

module.exports = mongoose.model('Post', postSchema)