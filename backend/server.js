const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const { GoogleGenerativeAI } = require('@google/generative-ai')
const authRoutes = require('./routes/auth')

const app = express()

app.use(cors({
  origin: ['http://localhost:5173', 'https://ai-website-builder-v476.vercel.app'],
  credentials: true
}))

process.env.JWT_SECRET = process.env.JWT_SECRET || 'buildrai_super_secret_key_2026'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_KEY)

app.use('/api/auth', authRoutes)

app.post('/api/generate', async (req, res) => {
  try {
    const { prompt } = req.body
    const model = genAI.getGenerativeModel({ model: 'gemini-3.5-flash' })
    const result = await model.generateContent(
      `Create a complete, beautiful, modern website for: ${prompt}. Return ONLY pure HTML code with inline CSS. No explanations, no markdown, just HTML code starting with <!DOCTYPE html>`
    )
    const html = result.response.text()
    res.json({ html })
  } catch (err) {
    res.status(500).json({ message: 'AI Error', error: err.message })
  }
})

app.get('/', (req, res) => {
  res.json({ message: 'BuilderAI Backend Running! ⚡' })
})

const MONGO_URI = process.env.MONGO_URI || 'mongodb://muhammadahmadfarooq261_db_user:G976976@ac-ycsysbf-shard-00-00.gfmqhrl.mongodb.net:27017,ac-ycsysbf-shard-00-01.gfmqhrl.mongodb.net:27017,ac-ycsysbf-shard-00-02.gfmqhrl.mongodb.net:27017/?ssl=true&replicaSet=atlas-oxivkn-shard-0&authSource=admin&appName=AIWebsitebuilder&compressors=zlib'

mongoose.connect(MONGO_URI, {
  serverSelectionTimeoutMS: 10000,
  family: 4
})
.then(() => {
  console.log('✅ MongoDB Connected!')
  app.listen(process.env.PORT || 5000, () => {
    console.log(`⚡ Server running on port ${process.env.PORT || 5000}`)
  })
})
.catch(err => console.log('❌ Error:', err.message))