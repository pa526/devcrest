const mongoose = require('mongoose')

async function connectDB() {
  if (!process.env.MONGODB_URI) {
    console.warn('MONGODB_URI is not set. API is running without database access.')
    return
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/test')
    console.log('MongoDB connected')
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`)
  }
}

module.exports = connectDB

