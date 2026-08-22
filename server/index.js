const path = require('path')
require('dotenv').config({ path: path.join(__dirname, '.env') })

const express = require('express')
const cors = require('cors')
const connectDB = require('./config/db')

const app = express()
const port = process.env.PORT || 6000

connectDB()
app.use(cors())
app.use(express.json())

app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'TeamForge API' }))
app.use('/api/v1/auth', require('./routes/authRoutes'))
app.use('/api/v1/profile', require('./routes/profileRoutes'))
app.use('/api/v1/projects', require('./routes/projectRoutes'))
app.use('/api/v1/teams', require('./routes/teamRoutes'))

app.use((error, _req, res, _next) => {
  console.error(error)
  const status = error.name === 'ValidationError' ? 400 : error.name === 'CastError' ? 404 : 500
  res.status(status).json({ success: false, error: { code: status === 400 ? 'VALIDATION_ERROR' : status === 404 ? 'NOT_FOUND' : 'INTERNAL_ERROR', message: status === 500 ? 'Something went wrong.' : error.message } })
})

const server = app.listen(port, () => console.log(`API listening on http://localhost:${port}`))

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Port ${port} is already in use. Stop the other API process or set PORT to an available port in server/.env.`)
  } else {
    console.error(`Unable to start API: ${error.message}`)
  }
  process.exit(1)
})

