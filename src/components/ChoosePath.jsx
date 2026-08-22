import { Link } from 'react-router-dom'
import { Header } from './UI'

const steps = ['Profile', 'Choose Path', 'Project / Team', 'Recommendations']
const choices = [
  { label: 'Create a team', description: 'I have a project idea and need the right teammates.', detail: 'Start with your project. We will identify the roles and skills it needs.', to: '/create-project' },
  { label: 'Join a team', description: 'I have skills to contribute and want the right project.', detail: 'Start with your strengths. We will find teams where your contribution matters.', to: '/find-teams' },
]

export default function ChoosePath() {
  return <div className="screen choose-path">
    <Header steps={steps.map((name, index) => ({ name, current: index === 1 }))} />
    <main className="path-content">
      <p className="section-kicker">Choose your path</p>
      <h1>How do you want to build?</h1>
      <p>Start from the project you want to make, or the skills you want to contribute.</p>
      <section className="choice-grid">{choices.map((choice) => <Link className="choice-card" to={choice.to} key={choice.label}><span className="choice-kicker">{choice.label}</span><h2>{choice.description}</h2><p>{choice.detail}</p><span className="choice-action">Continue</span></Link>)}</section>
    </main>
  </div>
}
