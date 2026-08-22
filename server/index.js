require('dotenv').config()

const express = require('express')
const cors = require('cors')
const connectDB = require('./config/db')
const profileRoutes = require('./routes/profileRoutes')
const teamRoutes = require('./routes/teamRoutes')

const app = express()
const port = process.env.PORT || 5000

connectDB()
app.use(cors())
app.use(express.json())

app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'TeamForge API' }))
app.use('/api/profiles', profileRoutes)
app.use('/api/teams', teamRoutes)

app.use((error, _req, res, _next) => {
  console.error(error)
  res.status(error.name === 'ValidationError' ? 400 : 500).json({ message: error.message || 'Something went wrong.' })
})

app.listen(port, () => console.log(`API listening on http://localhost:${port}`))

