const express = require('express')
const router  = express.Router()
const { chatWithAI, generateOutline, improveWriting, summarizePost, generateSEO, generateTitles } = require('../controllers/aiController')
const { protect } = require('../middleware/authMiddleware')

router.post('/chat',      protect, chatWithAI)
router.post('/outline',   protect, generateOutline)
router.post('/improve',   protect, improveWriting)
router.post('/summarize', protect, summarizePost)
router.post('/seo',       protect, generateSEO)
router.post('/titles',    protect, generateTitles)

module.exports = router