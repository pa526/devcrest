const Team = require("../models/team");
const Profile = require("../models/profile");
const shape = (t) => ({
  id: t.id,
  name: t.name,
  overallFit: t.overallFit,
  scoreBreakdown: t.scoreBreakdown,
  members: t.members,
  skillGaps: t.skillGaps,
});
exports.details = async (req, res, next) => {
  try {
    const team = await Team.findById(req.params.id).populate(
      "projectId",
      "name",
    );
    if (!team)
      return res
        .status(404)
        .json({
          success: false,
          error: { code: "NOT_FOUND", message: "Team not found." },
        });
    res.json({
      success: true,
      team: {
        ...shape(team),
        project: team.projectId
          ? { id: team.projectId.id, name: team.projectId.name }
          : null,
      },
    });
  } catch (e) {
    next(e);
  }
};
exports.explanation = async (req, res, next) => {
  try {
    const team = await Team.findById(req.params.id);
    if (!team)
      return res
        .status(404)
        .json({
          success: false,
          error: { code: "NOT_FOUND", message: "Team not found." },
        });
    res.json({
      success: true,
      explanation: team.explanation || {
        summary:
          "This team provides strong coverage across the core technical and design requirements.",
        strengths: [
          "All major project roles are covered.",
          "Backend and AI capabilities complement each other.",
          "Members have relevant availability overlap.",
        ],
        skillGapExplanation: `The team does not have a dedicated ${team.skillGaps?.[0] || "DevOps"} member.`,
      },
    });
  } catch (e) {
    next(e);
  }
};
exports.recommended = async (req, res, next) => {
  try {
    const profile = await Profile.findOne({ userId: req.user.id });
    const teams = await Team.find()
      .populate("projectId", "name description")
      .limit(Math.min(Number(req.query.limit) || 3, 10));
    res.json({
      success: true,
      teams: teams.map((t) => ({
        id: t.id,
        name: t.name,
        matchScore: t.overallFit || 80,
        project: {
          name: t.projectId?.name,
          description: t.projectId?.description,
        },
        lookingFor: t.skillGaps?.length ? t.skillGaps : ["backend", "ai"],
        yourPotentialRole: profile?.preferredRoles?.[0] || "backend",
        availabilityMatch: t.scoreBreakdown?.availability || 80,
        skillMatch: t.scoreBreakdown?.skillCoverage || 80,
      })),
    });
  } catch (e) {
    next(e);
  }
};
exports.join = async (req, res, next) => {
  try {
    const team = await Team.findById(req.params.id);
    if (!team)
      return res
        .status(404)
        .json({
          success: false,
          error: { code: "NOT_FOUND", message: "Team not found." },
        });
    if (!team.joinRequests.some((x) => x.userId === req.user.id)) {
      team.joinRequests.push({ userId: req.user.id });
      await team.save();
    }
    res.json({ success: true, message: "Join request sent successfully." });
  } catch (e) {
    next(e);
  }
};
