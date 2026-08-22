import { CheckCircle2, Rocket, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Header } from './UI'

const steps = ['Profile', 'Choose Path', 'Project / Team', 'Recommendations']
const choices = [
  { title: 'Create a Team', description: 'I have a project idea and want TeamForge to find the right teammates for it.', benefits: ['Start with your project idea', 'AI identifies the required roles and skills', 'TeamForge builds a balanced team'], icon: Rocket, to: '/create-project' },
  { title: 'Join a Team', description: 'I have skills to contribute and want to find an existing project or team that matches me.', benefits: ['Discover teams that need your skills', 'Match based on role and availability', 'See why you are a good fit'], icon: Search, to: '/find-teams' },
]

function ChoiceCard({ choice }) {
  const Icon = choice.icon
  return <Link className="choice-card" to={choice.to} aria-label={`${choice.title}: ${choice.description}`}><span className="choice-icon"><Icon size={25} /></span><h2>{choice.title}</h2><p>{choice.description}</p><ul>{choice.benefits.map((benefit) => <li key={benefit}><CheckCircle2 size={14} />{benefit}</li>)}</ul><span className="choice-action">{choice.title}</span></Link>
}

export default function ChoosePath() { return <div className="screen choose-path"><Header steps={steps.map((name, i) => ({ name, current: i === 1 }))} /><main className="path-content"><h1>How do you want to build your team?</h1><p>Choose how you want to get started with TeamForge.</p><section className="choice-grid">{choices.map((choice) => <ChoiceCard choice={choice} key={choice.title} />)}</section></main></div> }
