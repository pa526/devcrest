import { useSearchParams } from 'react-router-dom'
import { Avatar, Back, Pill } from './UI'

const reasons = [
  ['Role already covered', 'Frontend is already covered by a teammate with the required React and JavaScript experience.'],
  ['Availability overlap', 'Aman is available from 9 AM – 2 PM while the team works mostly from 6 PM – 11 PM, leaving limited collaboration time.'],
  ['Contribution to the gap', 'The team’s current gap is DevOps / Deployment, which Aman’s profile does not address.'],
]

export default function CandidateReason() {
  const [searchParams] = useSearchParams()
  const teamId = searchParams.get('teamId') || 'team_001'

  return <div className="screen">
    <main className="content candidate">
      <Back to={`/team/${teamId}`} children="Back to Team Details" />
      <header className="candidate-head"><p className="section-kicker">Team decision</p><h1>Why Aman was not selected</h1><p className="intro">A transparent comparison against the team’s current needs.</p></header>
      <section className="candidate-layout">
        <aside className="candidate-facts"><div className="candidate-person"><Avatar name="Aman Gupta" /><div><b>Aman Gupta</b><small>Frontend Developer</small></div></div><div><span>Skills</span><div className="chips">{['React', 'Next.js', 'JavaScript', 'TypeScript'].map((skill) => <Pill key={skill}>{skill}</Pill>)}</div></div><div><span>Experience</span><b>2 years</b></div><div><span>Availability</span><b>9 AM – 2 PM</b></div></aside>
        <article className="reason-list"><p className="section-kicker">Decision evidence</p><h2>What changed the recommendation</h2>{reasons.map(([title, description], index) => <div className="reason" key={title}><span>{String(index + 1).padStart(2, '0')}</span><div><b>{title}</b><p>{description}</p></div></div>)}</article>
      </section>
    </main>
  </div>
}
