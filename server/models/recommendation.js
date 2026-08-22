const mongoose = require("mongoose");
const { Schema } = mongoose;

// Note: Team schema import here if referencing or using team schema definition
const teamSchema = require("./team").schema;

const recommendationSchema = new Schema(
  {
    projectId: { type: Schema.Types.ObjectId, ref: "Project", required: true },
    teams: [teamSchema], // Snapshot of recommended teams at a given point
    generatedAt: { type: Date, default: Date.now },
  },
  { timestamps: true },
);

// Index for retrieving recommendations by project
recommendationSchema.index({ projectId: 1 });

module.exports = mongoose.model("Recommendation", recommendationSchema);
