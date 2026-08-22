import { useState } from 'react'
import { Check } from 'lucide-react'
import { Button, Header } from './UI'

const steps = ['Basic Info', 'Skills & Roles', 'Availability', 'Preferences']

export default function ProfileSetup() {
  const [role, setRole] = useState('Intermediate')

  return <div className="screen">
    <Header steps={steps.map((name, index) => ({ name, current: index === 0 }))} />
    <main className="content">
      <h1>Create your profile</h1>
      <p className="intro">These details help TeamForge identify the role you can contribute and the teams that complement it.</p>
      <section className="profile-card">
        <div className="profile-columns">
          <section>
            <h2>About you</h2>
            <Field label="Full Name" value="Hitesh Chandwani" />
            <Field label="College / Organization" value="G.H. Raisoni Institute of Engineering" />
            <div className="two"><Field label="Year" value="3rd Year" /><Field label="Branch" value="Computer Science" /></div>
            <Field label="Bio" textarea value="Full Stack Developer passionate about building AI powered products." />
          </section>
          <section className="matching-preferences">
            <p className="section-kicker">Matching preferences</p>
            <h2>How you contribute</h2>
            <p className="section-helper">Your role and experience help us build balanced teams rather than duplicate skills.</p>
            <Field label="Preferred Role" value="Backend / AI" />
            <span className="form-label">Experience Level</span>
            <div className="choices">{['Beginner', 'Intermediate', 'Advanced', 'Expert'].map((item) => <button type="button" onClick={() => setRole(item)} className={role === item ? 'chosen' : ''} key={item}>{role === item && <Check size={12} />} {item}</button>)}</div>
          </section>
        </div>
        <footer><Button secondary to="/">Back</Button><Button to="/choose-path">Next: Choose Path</Button></footer>
      </section>
    </main>
  </div>
}

function Field({ label, value, textarea }) {
  return <label className="field">{label}{textarea ? <textarea defaultValue={value} /> : <input defaultValue={value} />}</label>
}
