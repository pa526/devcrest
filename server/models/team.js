const mongoose = require("mongoose");
const { Schema } = mongoose;

const teamSchema = new Schema(
  {
    projectId: { type: Schema.Types.ObjectId, ref: "Project", required: true },
    members: [{ type: Schema.Types.ObjectId, ref: "User", required: true }],
    score: { type: Number, required: true, min: 0, max: 100 },
    scoreBreakdown: {
      skillMatch: { type: Number, default: 0 },
      roleCoverage: { type: Number, default: 0 },
      availabilityMatch: { type: Number, default: 0 },
    },
    skillGaps: [{ type: String }],
    explanation: { type: String }, // AI or algorithmic breakdown of why this team was assembled
  },
  { timestamps: true },
);

module.exports = mongoose.model('Team', teamSchema);