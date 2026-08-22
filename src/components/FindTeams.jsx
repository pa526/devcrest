import { Search, SlidersHorizontal, UsersRound } from 'lucide-react'
import { Button, Header, Pill } from './UI'

// Temporary mock results. Replace with API results when team matching is implemented.
const teams = [
  { team: 'AI Innovators', project: 'AI Resume Analyzer', match: '94%', roles: ['Backend', 'AI / LLM'], role: 'Backend Developer', availability: '91%' },
  { team: 'Vision Crafters', project: 'Smart Campus Assistant', match: '89%', roles: ['Backend', 'Node.js'], role: 'Backend Developer', availability: '86%' },
  { team: 'Data Driven', project: 'Personal Finance Coach', match: '85%', roles: ['MongoDB', 'AI / LLM'], role: 'Data / Backend Developer', availability: '82%' },
]
const filters = [['Preferred Role', 'Backend'], ['Skills', 'Node.js', 'MongoDB'], ['Availability', 'Evening'], ['Project Interest', 'AI']]

export default function FindTeams() {
  return <div className="screen find-teams"><Header steps={['Profile', 'Choose Path', 'Project / Team', 'Recommendations'].map((name, i) => ({ name, current: i === 2 }))} /><main className="find-content"><h1>Find the Right Team for You</h1><p className="intro">Discover projects and teams that match your skills, availability, and preferred role.</p><section className="card filters-card"><div className="filter-heading"><span><SlidersHorizontal size={15} />Your Preferences</span><small>Update these filters to explore suitable teams.</small></div><div className="filters">{filters.map(([label, ...values]) => <div className="filter" key={label}><b>{label}</b><div>{values.map(value => <Pill key={value}>{value}</Pill>)}</div></div>)}</div><Button className="find-button"><Search size={13}/>Find Teams</Button></section><section className="recommendations"><div className="recommendations-heading"><div><h2>Recommended Teams</h2><p>Based on your saved profile preferences</p></div><span>Temporary mock results</span></div><div className="find-grid">{teams.map((team) => <TeamCard key={team.team} team={team} />)}</div></section></main></div>
}

function TeamCard({ team }) { return <article className="card find-team-card"><div className="team-card-head"><span className="team-icon"><UsersRound size={18}/></span><div><h3>{team.team}</h3><p>{team.project}</p></div><em>{team.match}<small>Match</small></em></div><div className="team-fact"><b>Looking For</b><div>{team.roles.map(role => <Pill key={role}>{role}</Pill>)}</div></div><div className="team-fact"><b>Your Potential Role</b><p>{team.role}</p></div><div className="team-fact availability"><b>Availability Match</b><strong>{team.availability}</strong></div><Button secondary>View Team</Button></article> }
