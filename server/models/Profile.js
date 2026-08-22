const mongoose = require('mongoose')

const profileSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    role: {
      type: String,
      enum: ['frontend', 'backend', 'ai_ml', 'design', 'product', 'research', 'other'],
      required: true
    },
    skills: [{ type: String, trim: true }],
    interests: [{ type: String, trim: true }],
    availability: { type: String, default: 'Flexible' },
    preferredTeamSize: { type: Number, min: 2, max: 10, default: 4 },
    projectPreferences: [{ type: String, trim: true }]
  },
  { timestamps: true }
)

module.exports = mongoose.model('Profile', profileSchema)

