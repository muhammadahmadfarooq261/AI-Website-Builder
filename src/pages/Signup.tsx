import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Login.css'

function Signup() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault()
    console.log('Signup:', name, email, password)
  }

  return (
    <div className="auth-page">
      <div className="auth-orb auth-orb-1"></div>
      <div className="auth-orb auth-orb-2"></div>

      <div className="auth-box">
        <div className="auth-logo">
          <div className="auth-logo-mark">⚡</div>
          BuilderAI
        </div>

        <h2 className="auth-title">Create your account</h2>
        <p className="auth-sub">Start building AI websites for free</p>

        <div className="auth-form">
          <div className="auth-field">
            <label className="auth-label">Full Name</label>
            <input
              className="auth-input"
              type="text"
              placeholder="Muhammad Ahmad"
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>

          <div className="auth-field">
            <label className="auth-label">Email</label>
            <input
              className="auth-input"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>

          <div className="auth-field">
            <label className="auth-label">Password</label>
            <input
              className="auth-input"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>

          <button className="auth-btn" onClick={handleSubmit}>
            Create Account →
          </button>

          <div className="auth-divider"><span>or</span></div>

          <button className="auth-btn-google">
            <img src="https://www.google.com/favicon.ico" width="16" height="16" alt="Google" />
            Continue with Google
          </button>
        </div>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  )
}

export default Signup