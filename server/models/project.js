const mongoose = require("mongoose");
const analysisSchema = new mongoose.Schema(
  {
    requiredRoles: [String],
    requiredSkills: [String],
    projectGoals: [String],
    suggestedTeamSize: Number,
  },
  { _id: false },
);
const projectSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    teamSize: { type: Number, required: true, min: 2, max: 10 },
    goal: { type: String, required: true },
    analysisStatus: {
      type: String,
      enum: ["pending", "completed"],
      default: "pending",
    },
    analysis: analysisSchema,
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);
module.exports = mongoose.model("Project", projectSchema);
