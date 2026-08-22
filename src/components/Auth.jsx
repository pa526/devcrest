import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { login, register } from '../services/teamService'
import { Brand, Button } from './UI'

export default function Auth() {
  const navigate = useNavigate()
  const location = useLocation()
  const [mode, setMode] = useState(new URLSearchParams(location.search).get('mode') === 'login' ? 'login' : 'register')
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const update = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }))
  const submit = async (event) => {
    event.preventDefault()
    setError('')
    if (mode === 'register' && !form.name.trim()) return setError('Enter your name.')
    if (!form.email.trim() || !form.password) return setError('Enter your email and password.')
    setSubmitting(true)
    try {
      if (mode === 'register') await register(form)
      else await login(form)
      navigate('/profile-setup')
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSubmitting(false)
    }
  }
  const changeMode = (nextMode) => { setMode(nextMode); setError('') }
  return <div className="screen auth-screen"><header className="simple-header"><Brand /></header><main className="auth-card"><p className="section-kicker">TeamForge account</p><h1>{mode === 'register' ? 'Create your account' : 'Welcome back'}</h1><p className="intro">{mode === 'register' ? 'Register to save your profile and receive live team recommendations.' : 'Log in to continue with your saved profile and projects.'}</p><div className="auth-tabs"><button type="button" className={mode === 'register' ? 'active' : ''} onClick={() => changeMode('register')}>Register</button><button type="button" className={mode === 'login' ? 'active' : ''} onClick={() => changeMode('login')}>Log in</button></div><form onSubmit={submit} noValidate>{mode === 'register' && <label className="field">Full name<input autoComplete="name" value={form.name} onChange={update('name')} /></label>}<label className="field">Email address<input type="email" autoComplete="email" value={form.email} onChange={update('email')} /></label><label className="field">Password<input type="password" autoComplete={mode === 'register' ? 'new-password' : 'current-password'} minLength="6" value={form.password} onChange={update('password')} /></label>{error && <p role="alert">{error}</p>}<Button type="submit" className="wide" disabled={submitting}>{submitting ? 'Please wait…' : mode === 'register' ? 'Create account' : 'Log in'}</Button></form><p className="auth-footer">{mode === 'register' ? 'Already have an account?' : 'New to TeamForge?'} <button type="button" onClick={() => changeMode(mode === 'register' ? 'login' : 'register')}>{mode === 'register' ? 'Log in' : 'Create an account'}</button></p><Link className="back" to="/">Back to home</Link></main></div>
}
