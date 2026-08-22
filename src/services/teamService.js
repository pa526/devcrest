const API = `${import.meta.env.VITE_API_URL || ''}/api/v1`
const TOKEN_KEY = 'teamforge.auth.token'
const PROJECT_KEY = 'teamforge.projectId'
const GENERATED_KEY = 'teamforge.generatedTeams'
const getToken = () => localStorage.getItem(TOKEN_KEY)
const remember = ({ token, user }) => { localStorage.setItem(TOKEN_KEY, token); localStorage.setItem('teamforge.user', JSON.stringify(user)) }
const fail = async response => { const body = await response.json().catch(() => null); throw new Error(body?.error?.message || 'Unable to complete this request.') }
async function request(path, options = {}) { const response = await fetch(`${API}${path}`, { ...options, headers: { 'Content-Type': 'application/json', ...(getToken() && { Authorization: `Bearer ${getToken()}` }), ...options.headers } }); if (!response.ok) await fail(response); return response.json() }
export const isAuthenticated = () => Boolean(getToken())
export const signOut = () => { localStorage.removeItem(TOKEN_KEY); localStorage.removeItem('teamforge.user'); localStorage.removeItem(PROJECT_KEY); localStorage.removeItem(GENERATED_KEY) }
export async function register({ name, email, password }) { const result = await request('/auth/register', { method: 'POST', body: JSON.stringify({ name, email, password }) }); remember(result); return result.user }
export async function login({ email, password }) { const result = await request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }); remember(result); return result.user }
export async function requireSession() { if (!getToken()) throw new Error('Please register or log in before continuing.') }
export async function saveProfile(profile) {
  await requireSession()
  const saved = await request('/profile', { method: 'POST', body: JSON.stringify(profile) })
  if (!saved?.success) throw new Error('The profile could not be saved.')
  return getMyProfile()
}
export const getMyProfile = () => request('/profile/me')
export async function analyzeProject({ projectName, projectDescription, teamSize, goal }) { await requireSession(); const created = await request('/projects', { method: 'POST', body: JSON.stringify({ name: projectName, description: projectDescription, teamSize: Number(teamSize), goal: goal.toLowerCase().replaceAll(' ', '-') }) }); localStorage.setItem(PROJECT_KEY, created.project.id); localStorage.removeItem(GENERATED_KEY); const result = await request(`/projects/${created.project.id}/analyze`, { method: 'POST', body: '{}' }); return { ...result.analysis, projectId: created.project.id } }
export async function generateTeams() { const projectId = localStorage.getItem(PROJECT_KEY); if (!projectId) throw new Error('Create and analyze a project before generating a team.'); const result = await request(`/projects/${projectId}/generate-teams`, { method: 'POST', body: JSON.stringify({ numberOfTeams: 3 }) }); localStorage.setItem(GENERATED_KEY, JSON.stringify(result.teams)); return result.teams }
export const getGeneratedTeams = () => JSON.parse(localStorage.getItem(GENERATED_KEY) || '[]')
export const getTeam = teamId => request(`/teams/${teamId}`)
export const getTeamExplanation = teamId => request(`/teams/${teamId}/explanation`, { method: 'POST', body: '{}' })
export const findMatchingTeams = () => request('/teams/recommended')
export const requestToJoin = teamId => request(`/teams/${teamId}/join-request`, { method: 'POST', body: '{}' })
export async function explainRejection(teamId) { const projectId = localStorage.getItem(PROJECT_KEY); const candidateId = JSON.parse(localStorage.getItem('teamforge.user') || '{}').id; if (!projectId || !candidateId) throw new Error('Create a project and save a profile before requesting this explanation.'); return request(`/projects/${projectId}/explain-rejection`, { method: 'POST', body: JSON.stringify({ candidateId, teamId }) }) }
