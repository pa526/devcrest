const mongoose = require("mongoose");
const { Schema } = mongoose;

const projectSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    teamSize: { type: Number, required: true, min: 1 },
    goal: { type: String },
    requiredRoles: [{ type: String, required: true }],
    requiredSkills: [{ type: String, required: true }],
    projectGoals: [{ type: String }],
    createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Project", projectSchema);
