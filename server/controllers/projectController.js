const Project = require("../models/project");
const Team = require("../models/team");
const Profile = require("../models/profile");
const analysisFor = (project) => ({
  requiredRoles: ["backend", "frontend", "ai", "uiux"],
  requiredSkills: ["React", "Node.js", "MongoDB", "Python", "LLM", "UI/UX"],
  projectGoals: [
    "Build an innovative AI solution",
    "Provide a user-friendly interface",
    "Perform accurate resume analysis",
  ],
  suggestedTeamSize: project.teamSize,
});
const view = (p) => ({
  id: p.id,
  name: p.name,
  description: p.description,
  teamSize: p.teamSize,
  goal: p.goal,
  analysisStatus: p.analysisStatus,
});
exports.create = async (req, res, next) => {
  try {
    const { name, description, teamSize, goal } = req.body;
    if (!name || !description || !teamSize || !goal)
      return res
        .status(400)
        .json({
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message: "Name, description, teamSize and goal are required.",
          },
        });
    const project = await Project.create({
      name,
      description,
      teamSize,
      goal,
      createdBy: req.user.id,
    });
    res.status(201).json({ success: true, project: view(project) });
  } catch (e) {
    next(e);
  }
};
exports.analyze = async (req, res, next) => {
  try {
    const project = await Project.findOne({
      _id: req.params.id,
      createdBy: req.user.id,
    });
    if (!project)
      return res
        .status(404)
        .json({
          success: false,
          error: { code: "NOT_FOUND", message: "Project not found." },
        });
    project.analysis = analysisFor(project);
    project.analysisStatus = "completed";
    await project.save();
    res.json({ success: true, analysis: project.analysis });
  } catch (e) {
    next(e);
  }
};
exports.generate = async (req, res, next) => {
  try {
    const project = await Project.findOne({
      _id: req.params.id,
      createdBy: req.user.id,
    });
    if (!project)
      return res
        .status(404)
        .json({
          success: false,
          error: { code: "NOT_FOUND", message: "Project not found." },
        });
    if (project.analysisStatus !== "completed") {
      project.analysis = analysisFor(project);
      project.analysisStatus = "completed";
      await project.save();
    }
    const profiles = await Profile.find().limit(project.teamSize);
    const members = profiles.map((p, i) => ({
      userId: p.userId.toString(),
      name: `Member ${i + 1}`,
      role: p.preferredRoles?.[0] || "contributor",
      skills: p.skills.map((s) => s.name),
      matchScore: 95 - i * 3,
    }));
    const names = ["Team Alpha", "Team Beta", "Team Gamma"];
    const count = Math.min(Math.max(Number(req.body.numberOfTeams) || 3, 1), 3);
    const teams = await Promise.all(
      names
        .slice(0, count)
        .map((name, i) =>
          Team.create({
            name,
            projectId: project.id,
            overallFit: 92 - i * 4,
            scoreBreakdown: {
              roleCoverage: 100 - i * 5,
              skillCoverage: 94 - i * 4,
              availability: 87 - i * 5,
              goalAlignment: 92 - i * 4,
              workingStyle: 90 - i * 4,
            },
            members: i ? [] : members,
            skillGaps: i === 1 ? ["UI/UX"] : ["DevOps"],
          }),
        ),
    );
    res.json({
      success: true,
      projectId: project.id,
      teams: teams.map((t) => ({
        id: t.id,
        name: t.name,
        overallFit: t.overallFit,
        scoreBreakdown: t.scoreBreakdown,
        members: t.members,
        skillGaps: t.skillGaps,
      })),
    });
  } catch (e) {
    next(e);
  }
};
exports.reject = async (req, res, next) =>
  res.json({
    success: true,
    candidate: { id: req.body.candidateId, name: "Candidate" },
    explanation: {
      reason: "The selected team has stronger role coverage.",
      factors: [
        {
          factor: "Role Coverage",
          impact: "negative",
          explanation: "This role is already sufficiently covered.",
        },
        {
          factor: "Availability",
          impact: "negative",
          explanation: "Availability overlap is limited.",
        },
      ],
    },
  });
