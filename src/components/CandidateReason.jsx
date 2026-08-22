import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { explainRejection } from '../services/teamService'
import { Avatar, Back, Pill } from './UI'

export default function CandidateReason() {
  const [searchParams] = useSearchParams()
  const teamId = searchParams.get('teamId') || 'team_001'
  const [data, setData] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    explainRejection(teamId).then(setData).catch((requestError) => setError(requestError.message))
  }, [teamId])

  const candidate = data?.candidate || { name: 'Candidate' }
  const reasons = data?.explanation?.factors?.length
    ? data.explanation.factors.map((factor) => [factor.factor, factor.explanation])
    : data ? [['Recommendation', data.explanation.reason]] : []

  return <div className="screen">
    <main className="content candidate">
      <Back to={`/team/${teamId}`} children="Back to Team Details" />
      <header className="candidate-head"><p className="section-kicker">Team decision</p><h1>Why {candidate.name} was not selected</h1><p className="intro">A transparent comparison against the team’s current needs.</p></header>
      <section className="candidate-layout">
        <aside className="candidate-facts"><div className="candidate-person"><Avatar name={candidate.name} /><div><b>{candidate.name}</b><small>Candidate</small></div></div><div><span>Skills</span><div className="chips"><Pill>Profile-based assessment</Pill></div></div><div><span>Experience</span><b>Live profile assessment</b></div><div><span>Availability</span><b>Compared by the matching engine</b></div></aside>
        <article className="reason-list"><p className="section-kicker">Decision evidence</p><h2>What changed the recommendation</h2>{error && <p role="alert">{error}</p>}{!data && !error && <p>Loading decision evidence…</p>}{reasons.map(([title, description], index) => <div className="reason" key={title}><span>{String(index + 1).padStart(2, '0')}</span><div><b>{title}</b><p>{description}</p></div></div>)}</article>
      </section>
    </main>
  </div>
}
