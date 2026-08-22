const path = require('path')
require('dotenv').config({ path: path.join(__dirname, '.env') })

const express = require('express')
const cors = require('cors')
const connectDB = require('./config/db')

const app = express()
const port = process.env.PORT || 6000

app.use(cors())
app.use(express.json())

app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'TeamForge API' }))
app.use('/api/v1/auth', require('./routes/authRoutes'))
app.use('/api/v1/profile', require('./routes/profileRoutes'))
app.use('/api/v1/projects', require('./routes/projectRoutes'))
app.use('/api/v1/teams', require('./routes/teamRoutes'))
app.use('/api/v1', (req, res) => res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: `API route not found: ${req.method} ${req.originalUrl}` } }))

app.use((error, _req, res, _next) => {
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ success: false, error: { code: 'INVALID_JSON', message: 'Request body must be valid JSON. Send an empty body or {} for this endpoint.' } })
  }
  console.error(error)
  const status = error.statusCode || (error.name === 'ValidationError' ? 400 : error.name === 'CastError' ? 404 : 500)
  const code = error.code || (status === 400 ? 'VALIDATION_ERROR' : status === 404 ? 'NOT_FOUND' : 'INTERNAL_ERROR')
  const message = error.statusCode || status < 500 ? error.message : 'Something went wrong.'
  res.status(status).json({ success: false, error: { code, message } })
})

async function start() {
  try {
    await connectDB()
    const server = app.listen(port, () => console.log(`API listening on http://localhost:${port}`))
    server.on('error', (error) => {
      if (error.code === 'EADDRINUSE') {
        console.error(`Port ${port} is already in use. Stop the other API process or set PORT to an available port in server/.env.`)
      } else {
        console.error(`Unable to start API: ${error.message}`)
      }
      process.exit(1)
    })
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`)
    console.error('Profile data cannot be saved until MongoDB is connected. For MongoDB Atlas, confirm your connection string, database user, and Network Access IP allowlist.')
    process.exit(1)
  }
}

start()

