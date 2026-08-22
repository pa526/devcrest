import { useState } from 'react'
import axios from 'axios'

const initialForm = { name: '', email: '', role: 'frontend', skills: '', interests: '', availability: 'Flexible', preferredTeamSize: 4, projectPreferences: '' }

function App() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('')

  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value })
  const split = (value) => value.split(',').map((item) => item.trim()).filter(Boolean)

  async function submit(event) {
    event.preventDefault()
    setStatus('Saving profile...')
    try {
      await axios.post('/api/profiles', {
        ...form,
        skills: split(form.skills), interests: split(form.interests), projectPreferences: split(form.projectPreferences),
        preferredTeamSize: Number(form.preferredTeamSize)
      })
      setForm(initialForm)
      setStatus('Profile saved — it is ready for team matching.')
    } catch (error) {
      setStatus(error.response?.data?.message || 'Could not save profile. Make sure the API and MongoDB are running.')
    }
  }

  return <main>
    <nav><span className="logo">7.</span><strong>TeamForge</strong><span>Intelligent Hackathon Team Formation</span></nav>
    <section className="hero">
      <div><p className="eyebrow">Build better teams, faster</p><h1>Find teammates who complete your idea.</h1><p>TeamForge matches skills, interests, availability, and project goals to form balanced hackathon teams.</p><a href="#profile">Create your profile</a></div>
      <div className="card feature"><b>Smart matching</b><p>Complementary roles • shared interests • transparent recommendations</p></div>
    </section>
    <section className="features">
      {['Verified participant profiles', 'Role & skill diversity', 'Availability-aware matching', 'Explainable team recommendations'].map((feature) => <article key={feature}>✓ {feature}</article>)}
    </section>
    <section id="profile" className="form-wrap">
      <div><p className="eyebrow">Participant profile</p><h2>Tell your future team about you.</h2><p>Your profile becomes the input for team recommendations.</p></div>
      <form onSubmit={submit} className="card">
        <label>Name<input name="name" value={form.name} onChange={update} required placeholder="Your name" /></label>
        <label>Email<input type="email" name="email" value={form.email} onChange={update} required placeholder="you@example.com" /></label>
        <label>Primary role<select name="role" value={form.role} onChange={update}>{['frontend', 'backend', 'ai_ml', 'design', 'product', 'research', 'other'].map((role) => <option key={role} value={role}>{role.replace('_', ' / ').toUpperCase()}</option>)}</select></label>
        <label>Skills <small>comma-separated</small><input name="skills" value={form.skills} onChange={update} placeholder="React, Node.js, Figma" /></label>
        <label>Interests <small>comma-separated</small><input name="interests" value={form.interests} onChange={update} placeholder="Education, climate, AI" /></label>
        <label>Availability<select name="availability" value={form.availability} onChange={update}><option>Flexible</option><option>Weekends</option><option>Evenings</option><option>Full-time</option></select></label>
        <label>Preferred team size<input type="number" min="2" max="10" name="preferredTeamSize" value={form.preferredTeamSize} onChange={update} /></label>
        <label>Project preferences <small>comma-separated</small><input name="projectPreferences" value={form.projectPreferences} onChange={update} placeholder="Web app, social impact" /></label>
        <button type="submit">Save profile</button>{status && <p className="status">{status}</p>}
      </form>
    </section>
  </main>
}

export default App

