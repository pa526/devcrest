import { ArrowDown, Check } from 'lucide-react'
import { Brand, Button } from './UI'

const capabilities = [
  ['Project-aware matching', 'Start with the work you want to build.'],
  ['Complementary skills', 'Cover the roles a project actually needs.'],
  ['Availability-aware', 'Find teammates who can work together.'],
  ['Explainable recommendations', 'See the evidence behind every team.'],
]

const requirements = ['Backend', 'Frontend', 'AI / LLM', 'UI/UX']
const members = [['Backend', 'Hitesh'], ['Frontend', 'Parth'], ['AI / LLM', 'Rahul'], ['UI/UX', 'Priya']]

export default function Landing() {
  return <div className="landing">
    <header className="landing-header"><Brand /><Button to="/profile-setup">Get started</Button></header>
    <main>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Hackathon team formation</p>
          <h1>Build the <em>right team</em> for your project.</h1>
          <p>Turn a project brief into a team with complementary roles, useful skills, and time to collaborate.</p>
          <div className="actions"><Button to="/profile-setup">Build your team</Button></div>
        </div>
        <ProductPreview />
      </section>
      <section className="capabilities" aria-label="What TeamForge considers">
        {capabilities.map(([title, description]) => <article key={title}><Check size={16} /><div><h2>{title}</h2><p>{description}</p></div></article>)}
      </section>
    </main>
  </div>
}

function ProductPreview() {
  return <aside className="product-preview" aria-label="TeamForge product preview">
    <section className="preview-project"><span>Project</span><strong>AI Resume Analyzer</strong><div className="preview-requirements">{requirements.map((role) => <small key={role}>{role}</small>)}</div></section>
    <ArrowDown className="preview-arrow" size={18} />
    <section className="preview-team"><div className="preview-label"><span>Recommended team</span><b>92% fit</b></div>{members.map(([role, member]) => <div className="preview-member" key={role}><span>{role}</span><strong>{member}</strong></div>)}</section>
  </aside>
}
