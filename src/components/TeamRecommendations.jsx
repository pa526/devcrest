import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getCreateTeamRecommendations } from '../services/teamService'
import { Avatar, Brand, Pill } from './UI'

const requiredRoles = ['Backend', 'Frontend', 'AI / LLM', 'UI/UX']

export default function TeamRecommendations() {
  const teams = getCreateTeamRecommendations()
  const [selectedTeamId, setSelectedTeamId] = useState(teams[0].teamId)
  const selectedTeam = teams.find((team) => team.teamId === selectedTeamId)
  const primaryEvidence = selectedTeam.scoreBreakdown.slice(0, 3)

  return <div className="screen">
    <header className="simple-header"><Brand /></header>
    <main className="recommendations-page">
      <header className="recommendation-intro"><p className="section-kicker">Team recommendation</p><h1>Build the team your project needs.</h1><p>AI Resume Analyzer · project requirements matched to complementary roles and availability.</p></header>
      <section className="requirements-strip"><div><p className="section-kicker">Project requirements</p><h2>Core role coverage</h2></div><div className="coverage-checks">{requiredRoles.map((role) => <span key={role}>✓ {role}</span>)}</div></section>
      <section className="featured-team">
        <header className="featured-team-head"><div><p className="section-kicker">Recommended team</p><h2>{selectedTeam.teamName}</h2><p>{selectedTeam.project}</p></div><div className="overall-fit"><span>Team fit</span><strong>{selectedTeam.overallFit}%</strong></div></header>
        <div className="featured-team-body">
          <section><h3>Team composition</h3><div className="member-list">{selectedTeam.members.map((member) => <Member key={member.name} {...member} showSkills={false} />)}</div></section>
          <section className="coverage-evidence"><h3>Coverage</h3>{primaryEvidence.map(([label, score]) => <div key={label}><span>{label}</span><b>{score}%</b></div>)}<div className="skill-gap"><span>Skill gap</span><b>⚠ {selectedTeam.skillGaps.join(', ')}</b></div></section>
        </div>
        <section className="team-reason"><h3>Why this team</h3><p>{selectedTeam.explanation}</p></section>
        <Link className="details-link" to={`/team/${selectedTeam.teamId}`}>Review team details <ChevronRight size={14} /></Link>
      </section>
      <section className="alternatives"><div><p className="section-kicker">Compare options</p><h2>Other team compositions</h2></div><div className="alternative-grid">{teams.filter((team) => team.teamId !== selectedTeamId).map((team) => <button type="button" className="alternative-team" onClick={() => setSelectedTeamId(team.teamId)} key={team.teamId}><div><strong>{team.teamName}</strong><span>{team.overallFit}% fit</span></div><p>{team.members[0].role} and {team.members[1].role} coverage; needs {team.skillGaps[0]}.</p><small>Compare this team</small></button>)}</div></section>
    </main>
  </div>
}

export function Member({ name, role, skills, showSkills = true }) {
  return <div className="member"><Avatar name={name} /><div><b>{name}</b><small>{role}</small>{showSkills && <div>{skills.map((skill) => <Pill key={skill}>{skill}</Pill>)}</div>}</div></div>
}
