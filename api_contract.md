Yes. **API contract first is the right move.** Before you or Parth write more backend/frontend code, we should freeze the JSON shapes so both of you can work independently.

Since you're doing **MERN**, I'll assume:

* Frontend: React
* Backend: Node.js + Express
* Database: MongoDB
* Auth: JWT
* AI: LLM API
* REST API

And we'll keep the contract **MVP-focused**, not build a giant API for features we aren't implementing.

---

# TeamForge API Contract — v1

## 1. Overall API structure

Base URL:

```text
/api/v1
```

Main resources:

```text
/api/v1/auth
/api/v1/profile
/api/v1/projects
/api/v1/teams
```

Our core flow:

```text
Profile
   ↓
Create Project
   ↓
Analyze Project
   ↓
Generate Teams
   ↓
View Team
   ↓
Why This Team?
```

Join flow:

```text
Profile
   ↓
Find Teams
   ↓
Recommended Teams
   ↓
View Team
```

---

# 2. Authentication

We don't need complicated authentication for the MVP.

## POST `/auth/register`

### Request

```json
{
  "name": "Hitesh Chandwani",
  "email": "hitesh@example.com",
  "password": "password123"
}
```

### Response `201`

```json
{
  "user": {
    "id": "user_001",
    "name": "Hitesh Chandwani",
    "email": "hitesh@example.com"
  },
  "token": "jwt_token_here"
}
```

---

## POST `/auth/login`

### Request

```json
{
  "email": "hitesh@example.com",
  "password": "password123"
}
```

### Response

```json
{
  "user": {
    "id": "user_001",
    "name": "Hitesh Chandwani",
    "email": "hitesh@example.com"
  },
  "token": "jwt_token_here"
}
```

For the hackathon, if auth starts consuming time, you can simplify it.

---

# 3. Profile API

This corresponds to **Page 2 — Profile Setup**.

## POST `/profile`

Creates or updates the user's profile.

### Request

```json
{
  "college": "G.H. Raisoni Institute of Engineering",
  "year": 3,
  "branch": "Computer Science",

  "skills": [
    {
      "name": "Node.js",
      "level": "advanced"
    },
    {
      "name": "React",
      "level": "intermediate"
    },
    {
      "name": "MongoDB",
      "level": "advanced"
    },
    {
      "name": "AI Agents",
      "level": "intermediate"
    }
  ],

  "preferredRoles": [
    "backend",
    "ai"
  ],

  "availability": {
    "days": [
      "monday",
      "tuesday",
      "wednesday",
      "thursday",
      "friday"
    ],
    "startTime": "18:00",
    "endTime": "23:00"
  },

  "workingStyle": "fast-paced",

  "interests": [
    "AI",
    "SaaS",
    "Automation"
  ],

  "experience": "Built multiple MERN applications and AI agent projects."
}
```

### Response

```json
{
  "success": true,
  "profile": {
    "userId": "user_001",
    "college": "G.H. Raisoni Institute of Engineering",
    "year": 3,
    "branch": "Computer Science",
    "skills": [
      {
        "name": "Node.js",
        "level": "advanced"
      },
      {
        "name": "React",
        "level": "intermediate"
      }
    ],
    "preferredRoles": [
      "backend",
      "ai"
    ],
    "availability": {
      "days": [
        "monday",
        "tuesday",
        "wednesday"
      ],
      "startTime": "18:00",
      "endTime": "23:00"
    },
    "workingStyle": "fast-paced",
    "interests": [
      "AI",
      "SaaS"
    ]
  }
}
```

---

## GET `/profile/me`

Used by frontend when loading the user's profile.

### Response

Same profile structure.

---

# 4. Project API

This is **Page 4A — Create Project**.

## POST `/projects`

Creates the project.

### Request

```json
{
  "name": "AI Resume Analyzer",

  "description": "We want to build an AI-powered resume analyzer that evaluates resumes, extracts key information and provides personalized improvement suggestions.",

  "teamSize": 4,

  "goal": "competitive"
}
```

### Response `201`

```json
{
  "success": true,
  "project": {
    "id": "project_001",
    "name": "AI Resume Analyzer",
    "description": "We want to build an AI-powered resume analyzer...",
    "teamSize": 4,
    "goal": "competitive",
    "analysisStatus": "pending"
  }
}
```

Notice:

```text
analysisStatus = pending
```

because we haven't asked the AI yet.

---

# 5. AI Project Analysis API

This is the most important API for **Page 4A**.

## POST `/projects/:projectId/analyze`

Frontend calls this after the user clicks:

> **Analyze Project**

### Request

No body required if project already exists.

```text
POST /api/v1/projects/project_001/analyze
```

Backend gets the project from MongoDB and sends the description to the LLM.

---

### Response

```json
{
  "success": true,

  "analysis": {
    "requiredRoles": [
      "backend",
      "frontend",
      "ai",
      "uiux"
    ],

    "requiredSkills": [
      "React",
      "Node.js",
      "MongoDB",
      "Python",
      "LLM",
      "UI/UX"
    ],

    "projectGoals": [
      "Build an innovative AI solution",
      "Provide a user-friendly interface",
      "Perform accurate resume analysis"
    ],

    "suggestedTeamSize": 4
  }
}
```

And MongoDB project gets updated:

```text
analysisStatus = "completed"
```

---

# 6. Important: AI response must be structured

LLM should **not** return:

```text
"Your project needs a frontend developer..."
```

and then you try to parse that manually.

Instead force JSON:

```json
{
  "requiredRoles": [],
  "requiredSkills": [],
  "projectGoals": [],
  "suggestedTeamSize": 4
}
```

This makes your backend predictable.

---

# 7. Generate Team API

After the user sees the AI analysis, they click:

> **Generate My Team**

This is a separate API.

## POST `/projects/:projectId/generate-teams`

### Request

```json
{
  "numberOfTeams": 3
}
```

For MVP, default:

```text
numberOfTeams = 3
```

---

# 8. Response from Team Generation

This is the JSON that **Parth needs to build the Team Recommendations UI against.**

Example:

```json
{
  "success": true,

  "projectId": "project_001",

  "teams": [
    {
      "id": "team_001",
      "name": "Team Alpha",

      "overallFit": 92,

      "scoreBreakdown": {
        "roleCoverage": 100,
        "skillCoverage": 94,
        "availability": 87,
        "goalAlignment": 92,
        "workingStyle": 90
      },

      "members": [
        {
          "userId": "user_001",
          "name": "Hitesh Chandwani",
          "role": "backend",
          "skills": [
            "Node.js",
            "MongoDB",
            "AI Agents"
          ],
          "matchScore": 95
        },

        {
          "userId": "user_002",
          "name": "Parth Sharma",
          "role": "frontend",
          "skills": [
            "React",
            "Tailwind",
            "JavaScript"
          ],
          "matchScore": 90
        },

        {
          "userId": "user_003",
          "name": "Rahul Verma",
          "role": "ai",
          "skills": [
            "Python",
            "LLM",
            "TensorFlow"
          ],
          "matchScore": 92
        },

        {
          "userId": "user_004",
          "name": "Priya Singh",
          "role": "uiux",
          "skills": [
            "Figma",
            "UI/UX",
            "Prototyping"
          ],
          "matchScore": 89
        }
      ],

      "skillGaps": [
        "DevOps"
      ]
    },

    {
      "id": "team_002",
      "name": "Team Beta",
      "overallFit": 88,

      "scoreBreakdown": {
        "roleCoverage": 100,
        "skillCoverage": 90,
        "availability": 82,
        "goalAlignment": 88,
        "workingStyle": 86
      },

      "members": [],
      "skillGaps": [
        "UI/UX"
      ]
    },

    {
      "id": "team_003",
      "name": "Team Gamma",
      "overallFit": 84,

      "scoreBreakdown": {
        "roleCoverage": 90,
        "skillCoverage": 88,
        "availability": 78,
        "goalAlignment": 86,
        "workingStyle": 82
      },

      "members": [],
      "skillGaps": [
        "DevOps",
        "UI/UX"
      ]
    }
  ]
}
```

Parth can now build the entire recommendation UI **without your backend being ready**.

---

# 9. Team Details API

When user clicks:

> **View Team Details**

## GET `/teams/:teamId`

### Response

```json
{
  "success": true,

  "team": {
    "id": "team_001",
    "name": "Team Alpha",

    "project": {
      "id": "project_001",
      "name": "AI Resume Analyzer"
    },

    "overallFit": 92,

    "scoreBreakdown": {
      "roleCoverage": 100,
      "skillCoverage": 94,
      "availability": 87,
      "goalAlignment": 92,
      "workingStyle": 90
    },

    "members": [
      {
        "userId": "user_001",
        "name": "Hitesh Chandwani",
        "role": "backend",
        "skills": [
          "Node.js",
          "MongoDB",
          "AI Agents"
        ],
        "matchScore": 95
      }
    ],

    "skillGaps": [
      "DevOps"
    ]
  }
}
```

---

# 10. Why This Team API

Now the LLM explanation.

## POST `/teams/:teamId/explanation`

### Response

```json
{
  "success": true,

  "explanation": {
    "summary": "This team provides strong coverage across the core technical and design requirements of the project.",

    "strengths": [
      "All major project roles are covered.",
      "Backend and AI capabilities complement each other.",
      "Members have strong evening availability overlap.",
      "The team has relevant experience building web and AI applications."
    ],

    "skillGapExplanation": "The team does not have a dedicated DevOps member, which may create a deployment gap if production infrastructure is required."
  }
}
```

---

# 11. Why Not This Candidate — Optional

We should keep this **separate**.

## POST `/projects/:projectId/explain-rejection`

### Request

```json
{
  "teamId": "team_001",
  "candidateId": "user_005"
}
```

### Response

```json
{
  "success": true,

  "candidate": {
    "id": "user_005",
    "name": "Aman Gupta"
  },

  "explanation": {
    "reason": "The team already has strong frontend coverage, while the selected candidate fills a backend requirement.",

    "factors": [
      {
        "factor": "Role Coverage",
        "impact": "negative",
        "explanation": "Frontend is already sufficiently covered."
      },
      {
        "factor": "Availability",
        "impact": "negative",
        "explanation": "The candidate's availability overlaps with the team for only a limited period."
      }
    ]
  }
}
```

This can be added later. **Don't block the MVP on it.**

---

# 12. Join Team API

Now the other branch.

## GET `/teams/recommended`

This uses the current user's profile to find existing teams.

Query:

```text
GET /api/v1/teams/recommended
```

Optional:

```text
?limit=3
```

### Response

```json
{
  "success": true,

  "teams": [
    {
      "id": "team_010",
      "name": "AI Innovators",

      "matchScore": 94,

      "project": {
        "name": "AI Resume Analyzer",
        "description": "..."
      },

      "lookingFor": [
        "backend",
        "ai"
      ],

      "yourPotentialRole": "backend",

      "availabilityMatch": 91,

      "skillMatch": 95
    }
  ]
}
```

This powers your **4B → 5B Join Team flow**.

---

# 13. Request to Join

For now, we can keep this extremely simple.

## POST `/teams/:teamId/join-request`

### Response

```json
{
  "success": true,
  "message": "Join request sent successfully."
}
```

But honestly:

**You can postpone this API until the core recommendation flow works.**

---

# 14. Common API Error Format

This is something you and Parth should agree on **right now**.

Every error should follow:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Project description is required.",
    "field": "description"
  }
}
```

Examples:

### 401

```json
{
  "success": false,
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Authentication required."
  }
}
```

### 404

```json
{
  "success": false,
  "error": {
    "code": "NOT_FOUND",
    "message": "Project not found."
  }
}
```

### 500

```json
{
  "success": false,
  "error": {
    "code": "INTERNAL_ERROR",
    "message": "Something went wrong."
  }
}
```

This keeps frontend error handling simple.

---

# 15. Final API list

Don't build 30 endpoints. For our MVP, this is enough:

| Method | Endpoint                          | Purpose                   | Priority |
| ------ | --------------------------------- | ------------------------- | -------- |
| POST   | `/auth/register`                  | Register                  | 🟡       |
| POST   | `/auth/login`                     | Login                     | 🟡       |
| GET    | `/profile/me`                     | Get profile               | 🔥       |
| POST   | `/profile`                        | Save profile              | 🔥       |
| POST   | `/projects`                       | Create project            | 🔥       |
| POST   | `/projects/:id/analyze`           | AI project analysis       | 🔥       |
| POST   | `/projects/:id/generate-teams`    | Generate teams            | 🔥🔥     |
| GET    | `/teams/:id`                      | Team details              | 🔥       |
| POST   | `/teams/:id/explanation`          | Why this team             | 🔥       |
| GET    | `/teams/recommended`              | Join-team recommendations | 🟡       |
| POST   | `/teams/:id/join-request`         | Join request              | 🟡       |
| POST   | `/projects/:id/explain-rejection` | Why not candidate         | 🟢       |

### MVP core is actually only:

```text
POST /profile
POST /projects
POST /projects/:id/analyze
POST /projects/:id/generate-teams
GET  /teams/:id
POST /teams/:id/explanation
```

**If these six work properly, TeamForge's core product works.**

---

# 16. Most important: freeze these contracts with Parth

Send him this exact information:

```text
Frontend should not assume backend implementation.

Build UI against these API response shapes.

For now, use mock JSON with exactly the same structure.

When backend is ready, replace mock service with API calls.

Do not change property names casually.
```

For example, don't let frontend use:

```javascript
team.match
```

while backend returns:

```javascript
team.overallFit
```

Choose **one**.

I recommend:

```text
overallFit
```

Likewise:

```text
requiredRoles
requiredSkills
projectGoals
suggestedTeamSize
scoreBreakdown
skillGaps
members
```

**Freeze these names now.**

---

## Recommended repo structure

I'd put this in:

```text
TeamForge/
├── client/
├── server/
├── docs/
│   └── API_CONTRACT.md
└── README.md
```

And `API_CONTRACT.md` should contain exactly the contracts above.

**Next step should be to turn this into the actual `API_CONTRACT.md` file and then design the MongoDB schemas from it.** Don't start writing controllers before the schemas and contracts agree.
