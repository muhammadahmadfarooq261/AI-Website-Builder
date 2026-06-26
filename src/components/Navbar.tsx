import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <a className="navbar-logo" href="#">
        <div className="navbar-logo-mark">⚡</div>
        Builder<span style={{ color: 'var(--soft)' }}>AI</span>
      </a>
      <ul className="navbar-links">
        <li><a href="#">Product</a></li>
        <li><a href="#">Features</a></li>
        <li><a href="#">Pricing</a></li>
        <li><a href="#">Blog</a></li>
      </ul>
      <div className="navbar-cta">
        <button className="navbar-btn-ghost">Sign In</button>
        <button className="navbar-btn">Start Free →</button>
      </div>
    </nav>
  )
}

export default Navbar