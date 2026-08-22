import { ArrowLeft, UsersRound } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Brand() { return <Link to="/" className="brand"><span><UsersRound size={15} /></span>TeamForge</Link> }
export function Button({ children, to, secondary = false, className = '', ...props }) { const style = `button ${secondary ? 'secondary' : ''} ${className}`; return to ? <Link className={style} to={to} {...props}>{children}</Link> : <button className={style} {...props}>{children}</button> }
export function Back({ to = '/team-recommendations', children = 'Back to Teams' }) { return <Link className="back" to={to}><ArrowLeft size={13} />{children}</Link> }
export function Header({ steps }) { return <header className="app-header"><Brand />{steps && <div className="steps">{steps.map((step, i) => <div className={step.current ? 'active' : ''} key={step.name}><b>{i + 1}</b><small>{step.name}</small></div>)}</div>}</header> }
export const Pill = ({ children }) => <span className="pill">{children}</span>
export function Avatar({ name }) { return <span className="avatar">{name.split(' ').map(word => word[0]).join('').slice(0, 2)}</span> }
