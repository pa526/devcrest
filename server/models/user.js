const mongoose = require("mongoose");
const { Schema } = mongoose;

// ==========================================
// 1. USER SCHEMA
// ==========================================
const skillSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    level: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced", "Expert"],
      required: true,
    },
  },
  { _id: false },
);

const userSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    college: { type: String, required: true },
    year: { type: String, required: true }, // e.g., "Freshman", "Senior", or "2026"
    skills: [skillSchema],
    preferredRoles: [{ type: String, trim: true }],
    availability: { type: String }, // e.g., "10 hrs/week", "Part-time"
    workingStyle: { type: String }, // e.g., "Remote", "Async", "Collaborative"
    interests: [{ type: String, trim: true }],
    experience: { type: String }, // Brief summary or bio
  },
  { timestamps: true },
);

// Index for skill searches and recommendations
userSchema.index({ "skills.name": 1 });

module.exports = mongoose.model('User', userSchema);
