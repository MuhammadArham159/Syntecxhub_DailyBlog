const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const morgan = require('morgan')
const connectDB = require('./config/db')
const { notFound, errorHandler } = require('./middleware/errorMiddleware')

dotenv.config()
connectDB()

const app = express()

if (process.env.NODE_ENV === 'development') app.use(morgan('dev'))

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }))
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

// ─── Routes ────────────────────────────────────────────────────────────────
app.use('/api/auth',   require('./routes/authRoutes'))
app.use('/api/posts',  require('./routes/blogRoutes'))   // was /api/blogs — frontend expects /api/posts
app.use('/api/users',  require('./routes/userRoutes'))
app.use('/api/ai',     require('./routes/aiRoutes'))

// Standalone /api/categories shortcut — frontend calls this directly
app.get('/api/categories', require('./controllers/blogController').getCategories)

app.get('/api/health', (req, res) => res.json({ status: 'OK', timestamp: new Date().toISOString() }))

app.use(notFound)
app.use(errorHandler)

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT} [${process.env.NODE_ENV}]`))