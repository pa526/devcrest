import { useState } from 'react'
import { Search } from 'lucide-react'
import { findMatchingTeams } from '../services/teamService'
import { Button, Header, Pill } from './UI'

const initialPreferences = {
  preferredRole: '',
  skills: '',
  availability: '',
  interests: '',
}

export default function FindTeams() {
  const [preferences, setPreferences] = useState(initialPreferences)
  const [results, setResults] = useState(null)
  const [error, setError] = useState('')
  const [isSearching, setIsSearching] = useState(false)

  const updatePreferences = (field) => (event) => setPreferences((current) => ({ ...current, [field]: event.target.value }))

  const handleFindTeams = async (event) => {
    event.preventDefault()

    if (Object.values(preferences).some((value) => !value.trim())) {
      setError('Complete all preferences before finding teams.')
      return
    }

    setError('')
    setIsSearching(true)
    setResults(await findMatchingTeams(preferences))
    setIsSearching(false)
  }

  return <div className="screen find-teams">
    <Header steps={['Profile', 'Choose Path', 'Project / Team', 'Recommendations'].map((name, index) => ({ name, current: index === 2 }))} />
    <main className="find-content">
      <h1>Find the Right Team for You</h1>
      <p className="intro">Find projects where your skills fill a real team need.</p>
      <form className="filters-card" onSubmit={handleFindTeams} noValidate>
        <div className="filter-heading"><div><p className="section-kicker">Your contribution</p><h2>What can you bring to a team?</h2></div><small>These preferences help identify meaningful fit.</small></div>
        <div className="filters">
          <label className="field filter"><b>Preferred Role</b>
            <select value={preferences.preferredRole} onChange={updatePreferences('preferredRole')}>
              <option value="">Select a role</option>
              <option>Backend Developer</option>
              <option>Frontend Developer</option>
              <option>AI / LLM Engineer</option>
              <option>UI/UX Designer</option>
            </select>
          </label>
          <label className="field filter"><b>Skills</b>
            <input value={preferences.skills} onChange={updatePreferences('skills')} placeholder="React, Node.js" />
          </label>
          <label className="field filter"><b>Availability</b>
            <select value={preferences.availability} onChange={updatePreferences('availability')}>
              <option value="">Select availability</option>
              <option>Morning</option>
              <option>Evening</option>
              <option>Flexible</option>
            </select>
          </label>
          <label className="field filter"><b>Interests</b>
            <input value={preferences.interests} onChange={updatePreferences('interests')} placeholder="AI, fintech" />
          </label>
        </div>
        {error && <p role="alert">{error}</p>}
        <Button type="submit" className="find-button" disabled={isSearching}><Search size={13} />{isSearching ? 'Finding Teams…' : 'Find Teams'}</Button>
      </form>
      <Recommendations results={results} isSearching={isSearching} />
    </main>
  </div>
}

function Recommendations({ results, isSearching }) {
  return <section className="recommendations" aria-live="polite">
    <div className="recommendations-heading">
      <div><p className="section-kicker">Team matches</p><h2>{results ? 'Teams that need your contribution' : 'Find the right place to contribute'}</h2><p>{results ? 'Based on the preferences you entered.' : 'Your matching teams will appear here.'}</p></div>
    </div>
    {isSearching && <article className="search-state"><p>Finding teams that match your contribution…</p></article>}
    {!isSearching && !results && <article className="search-state"><p>Set your role, skills, availability, and interests to discover teams that need you.</p></article>}
    {results && !isSearching && <div className="find-grid">{results.map((team) => <TeamCard key={team.teamId} team={team} />)}</div>}
  </section>
}

function TeamCard({ team }) {
  return <article className="card find-team-card">
    <div className="team-card-head"><div><p>{team.project}</p><h3>{team.teamName}</h3></div><em>{team.match}<small>Match</small></em></div>
    <div className="team-fact"><b>Team need</b><div>{team.lookingFor.map((role) => <Pill key={role}>{role}</Pill>)}</div></div>
    <div className="team-fact"><b>Your contribution</b><p>{team.potentialRole}</p></div>
    <div className="team-facts"><div><b>Availability overlap</b><strong>{team.availabilityMatch}</strong></div><div><b>Skill alignment</b><strong>{team.skillMatch}</strong></div></div>
    <Button secondary to={`/team/${team.teamId}`}>View Team</Button>
  </article>
}
