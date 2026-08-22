const Team = require("../models/team");
const Profile = require("../models/profile");
const { generateJson } = require("../services/geminiService");

const explanationSchema = {
  type: "OBJECT",
  properties: {
    summary: { type: "STRING" },
    strengths: { type: "ARRAY", items: { type: "STRING" } },
    skillGapExplanation: { type: "STRING" },
  },
  required: ["summary", "strengths", "skillGapExplanation"],
};
const recommendationSchema = {
  type: "OBJECT",
  properties: {
    recommendations: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          teamId: { type: "STRING" },
          matchScore: { type: "INTEGER" },
          yourPotentialRole: { type: "STRING" },
          availabilityMatch: { type: "INTEGER" },
          skillMatch: { type: "INTEGER" },
          rationale: { type: "STRING" },
        },
        required: [
          "teamId",
          "matchScore",
          "yourPotentialRole",
          "availabilityMatch",
          "skillMatch",
          "rationale",
        ],
      },
    },
  },
  required: ["recommendations"],
};
const joinAssessmentSchema = {
  type: "OBJECT",
  properties: {
    matchScore: { type: "INTEGER" },
    recommendation: { type: "STRING" },
    rationale: { type: "STRING" },
  },
  required: ["matchScore", "recommendation", "rationale"],
};
const notFound = (res, message) =>
  res
    .status(404)
    .json({ success: false, error: { code: "NOT_FOUND", message } });
const profileData = (profile) => ({
  userId: profile.userId?.id || profile.userId?.toString(),
  name: profile.userId?.name,
  skills: profile.skills,
  preferredRoles: profile.preferredRoles,
  availability: profile.availability,
  workingStyle: profile.workingStyle,
  interests: profile.interests,
  experience: profile.experience,
});
const teamData = (team) => ({
  teamId: team.id,
  name: team.name,
  project: {
    name: team.projectId?.name,
    description: team.projectId?.description,
    analysis: team.projectId?.analysis,
  },
  members: team.members,
  skillGaps: team.skillGaps,
  scoreBreakdown: team.scoreBreakdown,
});

exports.details = async (req, res, next) => {
  try {
    const team = await Team.findById(req.params.id).populate(
      "projectId",
      "name",
    );
    if (!team) return notFound(res, "Team not found.");
    res.json({
      success: true,
      team: {
        id: team.id,
        name: team.name,
        project: team.projectId
          ? { id: team.projectId.id, name: team.projectId.name }
          : null,
        overallFit: team.overallFit,
        scoreBreakdown: team.scoreBreakdown,
        members: team.members,
        skillGaps: team.skillGaps,
      },
    });
  } catch (e) {
    next(e);
  }
};

exports.explanation = async (req, res, next) => {
  try {
    const team = await Team.findById(req.params.id).populate(
      "projectId",
      "name description analysis",
    );
    if (!team) return notFound(res, "Team not found.");
    const explanation = await generateJson(
      `You are TeamForge's explainability assistant. Explain why this team suits its project using only the supplied team data. Be concise, factual and do not invent qualifications.\nTeam: ${JSON.stringify(teamData(team))}`,
      explanationSchema,
    );
    team.explanation = explanation;
    await team.save();
    res.json({ success: true, explanation });
  } catch (e) {
    next(e);
  }
};

exports.recommended = async (req, res, next) => {
  try {
    const profile = await Profile.findOne({ userId: req.user.id }).populate(
      "userId",
      "name",
    );
    if (!profile)
      return notFound(
        res,
        "Profile not found. Save your profile before requesting team recommendations.",
      );
    const limit = Math.min(Math.max(Number(req.query.limit) || 3, 1), 10);
    const teams = await Team.find()
      .populate("projectId", "name description analysis")
      .limit(20);
    if (!teams.length) return res.json({ success: true, teams: [] });
    const ai = await generateJson(
      `You are TeamForge's matching engine. Rank every candidate team for this user based on needed roles, skills, availability overlap, working style and interests. Return every supplied teamId exactly once, use scores 0-100, and do not invent data.\nUser profile: ${JSON.stringify(profileData(profile))}\nTeams: ${JSON.stringify(teams.map(teamData))}`,
      recommendationSchema,
    );
    const scored = new Map(
      ai.recommendations.map((item) => [item.teamId, item]),
    );
    const ranked = teams
      .map((team) => ({
        team,
        ai: scored.get(team.id) || {
          matchScore: 0,
          yourPotentialRole: profile.preferredRoles?.[0] || "contributor",
          availabilityMatch: 0,
          skillMatch: 0,
          rationale: "No compatibility score was returned.",
        },
      }))
      .sort((a, b) => b.ai.matchScore - a.ai.matchScore)
      .slice(0, limit);
    res.json({
      success: true,
      teams: ranked.map(({ team, ai }) => ({
        id: team.id,
        name: team.name,
        matchScore: Math.max(0, Math.min(100, Number(ai.matchScore))),
        project: {
          name: team.projectId?.name,
          description: team.projectId?.description,
        },
        lookingFor: team.skillGaps?.length
          ? team.skillGaps
          : team.projectId?.analysis?.requiredRoles || [],
        yourPotentialRole: ai.yourPotentialRole,
        availabilityMatch: Math.max(
          0,
          Math.min(100, Number(ai.availabilityMatch)),
        ),
        skillMatch: Math.max(0, Math.min(100, Number(ai.skillMatch))),
        rationale: ai.rationale,
      })),
    });
  } catch (e) {
    next(e);
  }
};

exports.join = async (req, res, next) => {
  try {
    const [team, profile] = await Promise.all([
      Team.findById(req.params.id).populate(
        "projectId",
        "name description analysis",
      ),
      Profile.findOne({ userId: req.user.id }).populate("userId", "name"),
    ]);
    if (!team) return notFound(res, "Team not found.");
    if (!profile)
      return notFound(
        res,
        "Profile not found. Save your profile before sending a join request.",
      );
    const assessment = await generateJson(
      `You are TeamForge's join-request evaluator. Assess the applicant's compatibility with this existing team based on skills, role coverage, availability, working style and interests. Do not reject the request; only provide an internal recommendation.\nApplicant: ${JSON.stringify(profileData(profile))}\nTeam: ${JSON.stringify(teamData(team))}`,
      joinAssessmentSchema,
    );
    const existing = team.joinRequests.find(
      (request) => request.userId === req.user.id,
    );
    if (existing) {
      existing.compatibility = assessment;
    } else {
      team.joinRequests.push({
        userId: req.user.id,
        compatibility: assessment,
      });
    }
    await team.save();
    res.json({
      success: true,
      message: "Join request sent successfully.",
      compatibility: assessment,
    });
  } catch (e) {
    next(e);
  }
};
