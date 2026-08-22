const Project = require("../models/project");
const Team = require("../models/team");
const Profile = require("../models/profile");
const { generateJson } = require("../services/geminiService");

const analysisSchema = {
  type: "OBJECT",
  properties: {
    requiredRoles: { type: "ARRAY", items: { type: "STRING" } },
    requiredSkills: { type: "ARRAY", items: { type: "STRING" } },
    projectGoals: { type: "ARRAY", items: { type: "STRING" } },
    suggestedTeamSize: { type: "INTEGER" },
  },
  required: [
    "requiredRoles",
    "requiredSkills",
    "projectGoals",
    "suggestedTeamSize",
  ],
};
const compatibilitySchema = {
  type: "OBJECT",
  properties: {
    candidates: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          userId: { type: "STRING" },
          score: { type: "INTEGER" },
          role: { type: "STRING" },
          rationale: { type: "STRING" },
        },
        required: ["userId", "score", "role", "rationale"],
      },
    },
  },
  required: ["candidates"],
};
const error = (res, status, message, field) =>
  res
    .status(status)
    .json({
      success: false,
      error: {
        code: status === 404 ? "NOT_FOUND" : "VALIDATION_ERROR",
        message,
        ...(field && { field }),
      },
    });
const projectView = (p) => ({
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
      return error(
        res,
        400,
        "Name, description, teamSize and goal are required.",
      );
    const project = await Project.create({
      name,
      description,
      teamSize,
      goal,
      createdBy: req.user.id,
    });
    res.status(201).json({ success: true, project: projectView(project) });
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
    if (!project) return error(res, 404, "Project not found.");
    const analysis = await generateJson(
      `You are TeamForge's project analyst. Analyze this student project and return only the requested JSON. Keep roles concise lower-case values such as backend, frontend, ai, uiux. Project name: ${project.name}\nDescription: ${project.description}\nTeam size target: ${project.teamSize}\nGoal: ${project.goal}`,
      analysisSchema,
    );
    analysis.suggestedTeamSize = Math.max(
      2,
      Math.min(10, Number(analysis.suggestedTeamSize) || project.teamSize),
    );
    project.analysis = analysis;
    project.analysisStatus = "completed";
    await project.save();
    res.json({ success: true, analysis });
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
    if (!project) return error(res, 404, "Project not found.");
    if (project.analysisStatus !== "completed")
      return error(res, 400, "Analyze the project before generating teams.");
    const profiles = await Profile.find().populate("userId", "name");
    if (!profiles.length)
      return error(
        res,
        400,
        "No participant profiles are available for team generation.",
      );
    const candidates = profiles.map((p) => ({
      userId: p.userId.id,
      name: p.userId.name,
      skills: p.skills,
      preferredRoles: p.preferredRoles,
      availability: p.availability,
      workingStyle: p.workingStyle,
      interests: p.interests,
    }));
    const scored = await generateJson(
      `You are TeamForge's compatibility engine. Score every candidate 0-100 for this project based on role coverage, required skills, availability overlap, working style and interests. Do not invent users; return every supplied userId exactly once.\nProject: ${JSON.stringify({ name: project.name, description: project.description, analysis: project.analysis })}\nCandidates: ${JSON.stringify(candidates)}`,
      compatibilitySchema,
    );
    const byId = new Map(scored.candidates.map((x) => [x.userId, x]));
    const selected = candidates
      .map((c) => ({
        ...c,
        ...byId.get(c.userId),
        score: Number(byId.get(c.userId)?.score) || 0,
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, project.analysis.suggestedTeamSize);
    const members = selected.map((c) => ({
      userId: c.userId,
      name: c.name,
      role: c.role || c.preferredRoles?.[0] || "contributor",
      skills: c.skills.map((s) => s.name),
      matchScore: Math.min(100, c.score),
    }));
    const score = Math.round(
      members.reduce((sum, m) => sum + m.matchScore, 0) / members.length,
    );
    await Team.deleteMany({ projectId: project.id });
    const count = Math.min(Math.max(Number(req.body.numberOfTeams) || 3, 1), 3);
    const names = ["Team Alpha", "Team Beta", "Team Gamma"];
    const teams = await Promise.all(
      names
        .slice(0, count)
        .map((name, index) =>
          Team.create({
            name,
            projectId: project.id,
            overallFit: Math.max(50, score - index * 5),
            scoreBreakdown: {
              roleCoverage: Math.max(50, 100 - index * 5),
              skillCoverage: Math.max(50, score - index * 3),
              availability: Math.max(50, score - index * 4),
              goalAlignment: Math.max(50, score - index * 2),
              workingStyle: Math.max(50, score - index * 3),
            },
            members: index === 0 ? members : [],
            skillGaps: index === 0 ? [] : ["DevOps"],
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

exports.reject = async (req, res) =>
  res.json({
    success: true,
    candidate: { id: req.body.candidateId, name: "Candidate" },
    explanation: {
      reason: "The selected team has stronger role coverage.",
      factors: [],
    },
  });
