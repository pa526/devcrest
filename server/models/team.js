const mongoose = require("mongoose");
const memberSchema = new mongoose.Schema(
  {
    userId: String,
    name: String,
    role: String,
    skills: [String],
    matchScore: Number,
  },
  { _id: false },
);
const teamSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    projectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },
    overallFit: Number,
    scoreBreakdown: {
      roleCoverage: Number,
      skillCoverage: Number,
      availability: Number,
      goalAlignment: Number,
      workingStyle: Number,
    },
    members: [memberSchema],
    skillGaps: [String],
    explanation: mongoose.Schema.Types.Mixed,
    joinRequests: [
      { userId: String, status: { type: String, default: "pending" }, compatibility: { matchScore: Number, recommendation: String, rationale: String } },
    ],
  },
  { timestamps: true },
);
module.exports = mongoose.model("Team", teamSchema);
