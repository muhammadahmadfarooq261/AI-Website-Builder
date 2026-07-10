import { Link } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <Link className="navbar-logo" to="/">
        <div className="navbar-logo-mark">⚡</div>
        Builder<span style={{ color: 'var(--soft)' }}>AI</span>
      </Link>
      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><a href="#">Features</a></li>
        <li><a href="#">Pricing</a></li>
        <li><a href="#">Blog</a></li>
      </ul>
      <div className="navbar-cta">
        <Link to="/dashboard">
          <button className="navbar-btn-ghost">Dashboard</button>
        </Link>
        <Link to="/login">
          <button className="navbar-btn-ghost">Sign In</button>
        </Link>
        <Link to="/signup">
          <button className="navbar-btn">Start Free →</button>
        </Link>
      </div>
    </nav>
  )
}

export default Navbar