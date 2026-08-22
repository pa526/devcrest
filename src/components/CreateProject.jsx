import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check } from 'lucide-react'
import { analyzeProject, generateTeams } from '../services/teamService'
import { Button, Header, Pill } from './UI'

const steps = ['Basic Info', 'Project', 'Review']
const goals = ['Competitive', 'Learning', 'Portfolio', 'Social Impact']

const initialProject = {
  projectName: 'AI Resume Analyzer',
  projectDescription: 'We want to build an AI powered resume analyzer that evaluates resumes, extracts key information and provides personalized improvement suggestions.',
  teamSize: '4',
  goal: 'Competitive',
}

export default function CreateProject() {
  const navigate = useNavigate()
  const [project, setProject] = useState(initialProject)
  const [errors, setErrors] = useState({})
  const [analysis, setAnalysis] = useState(null)
  const [analysisState, setAnalysisState] = useState('idle')

  const updateProject = (field) => (event) => setProject((current) => ({ ...current, [field]: event.target.value }))

  const handleAnalyze = async (event) => {
    event.preventDefault()

    const nextErrors = {}
    if (!project.projectName.trim()) nextErrors.projectName = 'Enter a project name.'
    if (!project.projectDescription.trim()) nextErrors.projectDescription = 'Enter a project description.'
    if (!project.teamSize) nextErrors.teamSize = 'Choose a team size.'
    if (!project.goal) nextErrors.goal = 'Choose a hackathon goal.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    setAnalysis(null)
    setAnalysisState('loading')
    try { const result = await analyzeProject(project); setAnalysis(result); setAnalysisState('complete') } catch (error) { setErrors({ api: error.message }); setAnalysisState('idle') }
  }

  const handleGenerate = async () => { try { setAnalysisState('loading'); await generateTeams(); navigate('/team-recommendations') } catch (error) { setErrors({ api: error.message }); setAnalysisState('complete') } }

  return <div className="screen">
    <Header steps={steps.map((name, index) => ({ name, current: index === 1 }))} />
    <main className="content">
      <h1>Tell us about your project</h1>
      <p className="intro">Describe your project to discover the team you need.</p>
      <section className="create-grid">
        <form onSubmit={handleAnalyze} noValidate>
          <h3>Project Details</h3>
          <label className="field">Project Name
            <input value={project.projectName} onChange={updateProject('projectName')} aria-invalid={Boolean(errors.projectName)} />
          </label>
          {errors.projectName && <p role="alert">{errors.projectName}</p>}

          <label className="field">Project Description
            <textarea value={project.projectDescription} onChange={updateProject('projectDescription')} aria-invalid={Boolean(errors.projectDescription)} />
          </label>
          {errors.projectDescription && <p role="alert">{errors.projectDescription}</p>}

          <label className="field">Team Size
            <select value={project.teamSize} onChange={updateProject('teamSize')} aria-invalid={Boolean(errors.teamSize)}>
              <option value="3">3 Members</option>
              <option value="4">4 Members</option>
              <option value="5">5 Members</option>
            </select>
          </label>
          {errors.teamSize && <p role="alert">{errors.teamSize}</p>}

          <span className="form-label">Hackathon Goal</span>
          <div className="chips goals">
            {goals.map((goal) => <button type="button" className={project.goal === goal ? 'selected' : ''} onClick={() => setProject((current) => ({ ...current, goal }))} key={goal}>
              {project.goal === goal && <Check size={11} />} {goal}
            </button>)}
          </div>
          {errors.goal && <p role="alert">{errors.goal}</p>}
          {errors.api && <p role="alert">{errors.api}</p>}

          <Button type="submit" className="wide" disabled={analysisState === 'loading'}>{analysisState === 'loading' ? 'Analyzing project…' : 'Analyze Project'}</Button>
        </form>
        <Analysis state={analysisState} analysis={analysis} onGenerate={handleGenerate} />
      </section>
    </main>
  </div>
}

function Analysis({ state, analysis, onGenerate }) {
  if (state === 'idle') {
    return <aside className="analysis-panel"><p className="section-kicker">Team requirements</p><h2>Start with the project.</h2><p className="analysis-title">After analysis, TeamForge will show the roles, skills, and team size your project needs.</p></aside>
  }

  if (state === 'loading') {
    return <aside className="analysis-panel" aria-live="polite"><p className="section-kicker">Team requirements</p><h2>Reviewing your project</h2><p className="analysis-title">Identifying the work your team needs to cover…</p></aside>
  }

  return <aside className="analysis-panel" aria-live="polite">
    <p className="section-kicker">Team requirements</p>
    <h2>What this project needs</h2>
    <b>Required roles</b>
    <div className="chips purple">{analysis.requiredRoles.map((role) => <Pill key={role}>{role}</Pill>)}</div>
    <b>Required skills</b>
    <div className="chips purple">{analysis.requiredSkills.map((skill) => <Pill key={skill}>{skill}</Pill>)}</div>
    <b>Project goals</b>
    <ul>{analysis.projectGoals.map((goal) => <li key={goal}>{goal}</li>)}</ul>
    <div className="team-size"><div><small>Suggested team size</small><strong>{analysis.suggestedTeamSize} members</strong><p>Based on the work and roles above</p></div></div>
    <Button type="button" onClick={onGenerate} className="wide">Generate My Team</Button>
  </aside>
}
