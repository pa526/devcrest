const teams = [
  {
    teamId: 'team_001',
    teamName: 'Team Alpha',
    project: 'AI Resume Analyzer',
    overallFit: 92,
    scoreBreakdown: [
      ['Role Coverage', 100],
      ['Skill Coverage', 94],
      ['Availability Overlap', 87],
      ['Goal Alignment', 92],
      ['Working Style', 90],
    ],
    members: [
      { name: 'Hitesh Chandwani', role: 'Backend / AI', skills: ['Node.js', 'MongoDB', 'AI Agents'], match: 95 },
      { name: 'Parth Sharma', role: 'Frontend', skills: ['React', 'Tailwind', 'JavaScript'], match: 90 },
      { name: 'Rahul Verma', role: 'AI / LLM', skills: ['Python', 'LLM', 'TensorFlow'], match: 92 },
      { name: 'Priya Singh', role: 'UI/UX', skills: ['Figma', 'UI/UX', 'Prototyping'], match: 86 },
    ],
    lookingFor: ['DevOps', 'Deployment'],
    requiredSkills: ['React', 'Node.js', 'MongoDB', 'LLM'],
    availability: '6 PM – 11 PM',
    skillGaps: ['DevOps / Deployment'],
    explanation: 'This team has complete role coverage, strong technical complementarity, and a strong availability overlap for an AI product build.',
    highlights: [
      'Complete coverage of all required roles',
      'Strong technical complementarity',
      'High availability overlap (6 PM – 11 PM)',
      'Shared interest in AI powered products',
    ],
  },
  {
    teamId: 'team_004',
    teamName: 'Team Orbit',
    project: 'AI Resume Analyzer',
    overallFit: 88,
    scoreBreakdown: [
      ['Role Coverage', 92],
      ['Skill Coverage', 91],
      ['Availability Overlap', 84],
      ['Goal Alignment', 89],
      ['Working Style', 86],
    ],
    members: [
      { name: 'Riya Patel', role: 'Backend Developer', skills: ['Node.js', 'PostgreSQL', 'REST APIs'], match: 91 },
      { name: 'Kunal Mehta', role: 'ML Engineer', skills: ['Python', 'LLM', 'LangChain'], match: 89 },
      { name: 'Sana Khan', role: 'Frontend Developer', skills: ['React', 'TypeScript', 'CSS'], match: 87 },
      { name: 'Arjun Nair', role: 'Product Designer', skills: ['Figma', 'Research', 'Prototyping'], match: 83 },
    ],
    lookingFor: ['Cloud Deployment'],
    requiredSkills: ['React', 'Node.js', 'PostgreSQL', 'LLM'],
    availability: '5 PM – 10 PM',
    skillGaps: ['Cloud Deployment'],
    explanation: 'Team Orbit balances product design with strong application and LLM engineering coverage for the same project direction.',
    highlights: [
      'Strong backend and LLM coverage',
      'Dedicated product design support',
      'Consistent evening collaboration window',
      'Clear ownership across roles',
    ],
  },
  {
    teamId: 'team_005',
    teamName: 'Team Nimbus',
    project: 'AI Resume Analyzer',
    overallFit: 84,
    scoreBreakdown: [
      ['Role Coverage', 87],
      ['Skill Coverage', 86],
      ['Availability Overlap', 82],
      ['Goal Alignment', 85],
      ['Working Style', 81],
    ],
    members: [
      { name: 'Dev Shah', role: 'Full Stack Developer', skills: ['React', 'Node.js', 'MongoDB'], match: 88 },
      { name: 'Meera Iyer', role: 'Data Engineer', skills: ['Python', 'Pandas', 'APIs'], match: 85 },
      { name: 'Kabir Singh', role: 'UI/UX Designer', skills: ['Figma', 'UI/UX', 'Design Systems'], match: 82 },
    ],
    lookingFor: ['LLM Integration'],
    requiredSkills: ['React', 'Node.js', 'MongoDB', 'LLM'],
    availability: '7 PM – 11 PM',
    skillGaps: ['LLM Integration'],
    explanation: 'Team Nimbus is a balanced alternative with solid full-stack coverage and room for an LLM specialist.',
    highlights: [
      'Well-rounded full-stack skills',
      'Strong user experience ownership',
      'Late-evening availability overlap',
      'Clear LLM integration opportunity',
    ],
  },
  {
    teamId: 'team_002',
    teamName: 'Vision Crafters',
    project: 'Smart Campus Assistant',
    overallFit: 89,
    scoreBreakdown: [
      ['Role Coverage', 95],
      ['Skill Coverage', 90],
      ['Availability Overlap', 88],
      ['Goal Alignment', 87],
      ['Working Style', 86],
    ],
    members: [
      { name: 'Ishita Rao', role: 'Product Lead', skills: ['Product Strategy', 'Research', 'Planning'], match: 90 },
      { name: 'Aditya Kulkarni', role: 'Frontend Developer', skills: ['React', 'TypeScript', 'Tailwind'], match: 88 },
      { name: 'Nikhil Jain', role: 'AI Engineer', skills: ['Python', 'LLM', 'Vector Search'], match: 91 },
    ],
    lookingFor: ['Backend', 'Node.js'],
    requiredSkills: ['Node.js', 'MongoDB', 'React', 'LLM'],
    availability: '6 PM – 10 PM',
    skillGaps: ['Backend API Development'],
    explanation: 'Vision Crafters needs backend ownership to complete a campus assistant with an established frontend and AI foundation.',
    highlights: [
      'Existing frontend and AI coverage',
      'Clear backend ownership opportunity',
      'Strong evening availability overlap',
      'Aligned interest in practical AI products',
    ],
  },
  {
    teamId: 'team_003',
    teamName: 'Data Driven',
    project: 'Personal Finance Coach',
    overallFit: 85,
    scoreBreakdown: [
      ['Role Coverage', 89],
      ['Skill Coverage', 86],
      ['Availability Overlap', 82],
      ['Goal Alignment', 84],
      ['Working Style', 83],
    ],
    members: [
      { name: 'Ayesha Malik', role: 'Data Analyst', skills: ['Python', 'Pandas', 'Visualization'], match: 87 },
      { name: 'Rohan Desai', role: 'Mobile Developer', skills: ['React Native', 'JavaScript', 'UX'], match: 84 },
      { name: 'Tanvi Kapoor', role: 'Product Designer', skills: ['Figma', 'Prototyping', 'User Flows'], match: 82 },
    ],
    lookingFor: ['Backend', 'MongoDB'],
    requiredSkills: ['Node.js', 'MongoDB', 'Python', 'React Native'],
    availability: '7 PM – 11 PM',
    skillGaps: ['Secure Backend Services'],
    explanation: 'Data Driven needs backend and database skills to turn financial insights into a reliable coaching experience.',
    highlights: [
      'Strong data and mobile coverage',
      'Clear database ownership opportunity',
      'Late-evening collaboration window',
      'Shared focus on useful consumer tools',
    ],
  },
]

const createTeamIds = ['team_001', 'team_004', 'team_005']
const joinTeamIds = ['team_002', 'team_003', 'team_005']

const byId = (teamId) => teams.find((team) => team.teamId === teamId)

const normaliseSkills = (skills) => skills
  .split(',')
  .map((skill) => skill.trim())
  .filter(Boolean)

const titleCase = (value) => value
  .replace(/[-_]/g, ' ')
  .replace(/\b\w/g, (character) => character.toUpperCase())

export async function analyzeProject({ projectName, projectDescription, teamSize, goal }) {
  await new Promise((resolve) => setTimeout(resolve, 650))

  const includesAi = /ai|resume|model|llm|machine learning/i.test(`${projectName} ${projectDescription}`)

  return {
    projectName,
    requiredRoles: includesAi ? ['Backend', 'Frontend', 'AI / LLM', 'UI/UX'] : ['Backend', 'Frontend', 'UI/UX'],
    requiredSkills: includesAi ? ['React', 'Node.js', 'MongoDB', 'LLM'] : ['React', 'Node.js', 'MongoDB'],
    projectGoals: [
      goal === 'Social Impact' ? 'Create meaningful user impact' : 'Build an innovative solution',
      'Deliver a user-friendly interface',
    ],
    suggestedTeamSize: Number.parseInt(teamSize, 10),
  }
}

export async function findMatchingTeams({ preferredRole, skills, availability, interests }) {
  await new Promise((resolve) => setTimeout(resolve, 350))

  const submittedSkills = normaliseSkills(skills)

  return joinTeamIds.map((teamId, index) => {
    const team = byId(teamId)
    const matchingSkills = submittedSkills.filter((skill) => team.requiredSkills.some((requiredSkill) => requiredSkill.toLowerCase() === skill.toLowerCase()))
    const skillMatch = matchingSkills.length
      ? `${Math.max(76, 80 + matchingSkills.length * 6)}%`
      : `${82 - index * 3}%`

    return {
      ...team,
      match: `${Math.max(80, team.overallFit - index * 2)}%`,
      potentialRole: preferredRole || team.lookingFor[0],
      availabilityMatch: availability === 'Evening' ? '91%' : availability === 'Flexible' ? '88%' : '82%',
      skillMatch,
      interest: titleCase(interests),
    }
  })
}

export const getCreateTeamRecommendations = () => createTeamIds.map(byId)
export const getTeamById = (teamId) => byId(teamId)
