import { Navigate, useParams } from 'react-router-dom'
import { getTeamById } from '../services/teamService'
import { Back, Button } from './UI'
import { Member } from './TeamRecommendations'

const coverageRoles = ['Backend', 'Frontend', 'AI / LLM', 'UI/UX']

export default function TeamDetails() {
  const { teamId } = useParams()
  const team = getTeamById(teamId)

  if (!team) return <Navigate to="/team-recommendations" replace />

  return <TeamDetailsContent team={team} />
}

export function TeamDetailsContent({ team }) {
  return <div className="screen">
    <main className="content team-details">
      <Back />
      <header className="team-details-head"><div><p className="section-kicker">Recommended team</p><h1>{team.teamName}</h1><p>{team.project}</p></div><div className="overall-fit"><span>Team fit</span><strong>{team.overallFit}%</strong></div></header>
      <section className="detail-section team-composition"><div className="section-heading"><div><p className="section-kicker">Team composition</p><h2>Who covers the work</h2></div><p>Roles and relevant capabilities for this project.</p></div><div className="roster-list">{team.members.map((member) => <Member {...member} key={member.name} />)}</div></section>
      <section className="detail-section project-coverage"><div className="section-heading"><div><p className="section-kicker">Project coverage</p><h2>What the team can cover</h2></div></div><div className="coverage-list">{coverageRoles.map((role) => <span key={role}>✓ {role}</span>)}{team.skillGaps.map((gap) => <span className="missing" key={gap}>⚠ {gap}</span>)}</div><div className="coverage-evidence">{team.scoreBreakdown.slice(0, 4).map(([label, score]) => <div key={label}><span>{label}</span><b>{score}%</b></div>)}</div></section>
      <section className="detail-section why-team"><p className="section-kicker">Why this team</p><h2>Evidence behind the recommendation</h2><p>{team.explanation}</p><ul>{team.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul></section>
      <section className="detail-section skill-gap-section"><p className="section-kicker">Skill gap</p><h2>{team.skillGaps.join(', ')}</h2><p>Consider adding this capability if the project needs production deployment or infrastructure work.</p></section>
      <div className="candidate-link"><span>Need more context on a decision?</span><Button secondary to={`/candidate-reason?teamId=${team.teamId}`}>Why not this candidate?</Button></div>
    </main>
  </div>
}
