const asyncHandler = require('express-async-handler')
const { GoogleGenerativeAI } = require('@google/generative-ai')

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)

const SYSTEM_PROMPT = `You are the DailyBlog writing companion — a creative assistant inside a blogging platform. Help writers craft compelling posts, improve writing, brainstorm ideas, suggest titles, and give structural feedback. Keep responses under 180 words. Be encouraging and editorial. Never mention AI models or technical details.`

const rateLimiter = new Map()

function checkRateLimit(userId) {
  const key  = userId.toString()
  const now  = Date.now()
  const hour = 3600000
  const timestamps = (rateLimiter.get(key) || []).filter(t => t > now - hour)
  if (timestamps.length >= 20) return false
  timestamps.push(now)
  rateLimiter.set(key, timestamps)
  return true
}

// FIX: gemini-1.5-flash was renamed — use gemini-2.0-flash
function getModel(useSystem = false) {
  const options = { model: 'gemini-2.0-flash' }
  if (useSystem) options.systemInstruction = SYSTEM_PROMPT
  return genAI.getGenerativeModel(options)
}

async function generate(prompt) {
  const result = await getModel().generateContent(prompt)
  return result.response.text()
}

function extractJSON(text) {
  const cleaned = text.replace(/```json|```/gi, '').trim()
  const match = cleaned.match(/\{[\s\S]*\}/)
  if (!match) throw new Error('No valid JSON found in AI response')
  return JSON.parse(match[0])
}

function extractArray(text) {
  const cleaned = text.replace(/```json|```/gi, '').trim()
  const match = cleaned.match(/\[[\s\S]*\]/)
  if (!match) throw new Error('No valid JSON array in AI response')
  return JSON.parse(match[0])
}

const chatWithAI = asyncHandler(async (req, res) => {
  const { messages } = req.body
  if (!Array.isArray(messages) || messages.length === 0) {
    res.status(400); throw new Error('Messages array required')
  }

  const lastMsg = messages[messages.length - 1]
  if (lastMsg.role !== 'user') {
    res.status(400); throw new Error('Last message must be from user')
  }

  const prior = messages.slice(0, -1)
  const firstUserIdx = prior.findIndex(m => m.role === 'user')
  const history = firstUserIdx >= 0
    ? prior.slice(firstUserIdx).map(m => ({
        role:  m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }],
      }))
    : []

  const model  = getModel(true)
  const chat   = model.startChat({ history })
  const result = await chat.sendMessage(lastMsg.content)

  res.json({ success: true, reply: result.response.text() })
})

const generateOutline = asyncHandler(async (req, res) => {
  if (!checkRateLimit(req.user._id)) { res.status(429); throw new Error('Rate limit: max 20 AI requests per hour') }
  const { title } = req.body
  if (!title?.trim()) { res.status(400); throw new Error('Title required') }

  const prompt = `Create a detailed blog post outline for: "${title}".
Return ONLY clean HTML using only <h2> and <ul>/<li> tags.
No markdown, no code fences, no preamble — just the HTML.`

  const outline = await generate(prompt)
  res.json({ success: true, outline })
})

const improveWriting = asyncHandler(async (req, res) => {
  if (!checkRateLimit(req.user._id)) { res.status(429); throw new Error('Rate limit reached') }
  const { text } = req.body
  if (!text?.trim()) { res.status(400); throw new Error('Text required') }
  if (text.length > 5000) { res.status(400); throw new Error('Text too long (max 5000 chars)') }

  const improved = await generate(
    `Improve this text to be more engaging and professional. Return ONLY the improved text:\n\n${text}`
  )
  res.json({ success: true, improved })
})

const summarizePost = asyncHandler(async (req, res) => {
  if (!checkRateLimit(req.user._id)) { res.status(429); throw new Error('Rate limit reached') }
  const { content } = req.body
  if (!content?.trim()) { res.status(400); throw new Error('Content required') }

  const plain   = content.replace(/<[^>]*>/g, '').substring(0, 3000)
  const summary = await generate(
    `Write a TL;DR summary in 3–4 sentences. Return ONLY the summary:\n\n${plain}`
  )
  res.json({ success: true, summary })
})

const generateSEO = asyncHandler(async (req, res) => {
  if (!checkRateLimit(req.user._id)) { res.status(429); throw new Error('Rate limit reached') }
  const { title, content } = req.body
  if (!title?.trim()) { res.status(400); throw new Error('Title required') }

  const plain  = (content || '').replace(/<[^>]*>/g, '').substring(0, 800)
  const prompt = `Generate SEO metadata for a blog post.
Title: "${title}"
Content preview: "${plain}"
Respond with ONLY a raw JSON object (no markdown):
{"metaTitle":"under 60 chars","metaDescription":"under 160 chars"}`

  const text = await generate(prompt)
  const seo  = extractJSON(text)
  res.json({ success: true, seo })
})

const generateTitles = asyncHandler(async (req, res) => {
  if (!checkRateLimit(req.user._id)) { res.status(429); throw new Error('Rate limit reached') }
  const { topic, count = 5 } = req.body
  if (!topic?.trim()) { res.status(400); throw new Error('Topic required') }

  const text   = await generate(
    `Generate ${count} compelling blog post titles for: "${topic}".
Return ONLY a raw JSON array of strings (no markdown):
["Title one","Title two",...]`
  )
  const titles = extractArray(text)
  res.json({ success: true, titles })
})

module.exports = { chatWithAI, generateOutline, improveWriting, summarizePost, generateSEO, generateTitles }