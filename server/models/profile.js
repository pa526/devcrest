const mongoose = require("mongoose");
const profileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    college: { type: String, required: true },
    year: { type: Number, required: true },
    branch: { type: String, required: true },
    skills: [{ name: String, level: String }],
    preferredRoles: [String],
    availability: { days: [String], startTime: String, endTime: String },
    workingStyle: String,
    interests: [String],
    experience: String,
  },
  { timestamps: true },
);
module.exports = mongoose.model("Profile", profileSchema);
