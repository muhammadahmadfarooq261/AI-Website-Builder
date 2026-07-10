import { Link } from 'react-router-dom'
import './Dashboard.css'

function Dashboard() {
  return (
    <div className="dash-page">
      <div className="dash-orb dash-orb-1"></div>
      <div className="dash-orb dash-orb-2"></div>

      {/* Header */}
      <div className="dash-header">
        <div>
          <h1 className="dash-title">Good morning, Ahmad 👋</h1>
          <p className="dash-sub">3 sites live · Last build 2 min ago</p>
        </div>
        <Link to="/builder">
          <button className="dash-new-btn">⚡ New AI Site</button>
        </Link>
      </div>

      {/* Stats */}
      <div className="dash-stats">
        <div className="dash-stat">
          <div className="dst-lbl">Total Sites</div>
          <div className="dst-val">12</div>
          <div className="dst-delta">▲ +3 this week</div>
        </div>
        <div className="dash-stat">
          <div className="dst-lbl">Total Visitors</div>
          <div className="dst-val">48K</div>
          <div className="dst-delta">▲ +12%</div>
        </div>
        <div className="dash-stat">
          <div className="dst-lbl">AI Builds</div>
          <div className="dst-val">247</div>
          <div className="dst-delta">▲ 94% success</div>
        </div>
        <div className="dash-stat">
          <div className="dst-lbl">Live Sites</div>
          <div className="dst-val">8</div>
          <div className="dst-delta">▲ 3 new</div>
        </div>
      </div>

      {/* Projects */}
      <div className="dash-section-title">My Projects</div>
      <div className="dash-projects">
        <div className="dash-proj">
          <div className="dp-top">
            <div className="dp-icon pi1">🛍️</div>
            <div className="dp-status slive">● Live</div>
          </div>
          <div className="dp-name">ShopStore Pro</div>
          <div className="dp-meta">E-commerce · 2.1K visitors</div>
          <div className="dp-bar-bg"><div className="dp-bar" style={{ width: '88%' }}></div></div>
          <div className="dp-actions">
            <button className="dp-btn">Edit</button>
            <button className="dp-btn dp-btn-view">View →</button>
          </div>
        </div>

        <div className="dash-proj">
          <div className="dp-top">
            <div className="dp-icon pi2">💼</div>
            <div className="dp-status slive">● Live</div>
          </div>
          <div className="dp-name">Portfolio v3</div>
          <div className="dp-meta">Personal · 890 visitors</div>
          <div className="dp-bar-bg"><div className="dp-bar" style={{ width: '100%' }}></div></div>
          <div className="dp-actions">
            <button className="dp-btn">Edit</button>
            <button className="dp-btn dp-btn-view">View →</button>
          </div>
        </div>

        <div className="dash-proj">
          <div className="dp-top">
            <div className="dp-icon pi3">🏗️</div>
            <div className="dp-status sbuild">● Building</div>
          </div>
          <div className="dp-name">Agency Landing</div>
          <div className="dp-meta">Building… AI generating</div>
          <div className="dp-bar-bg"><div className="dp-bar" style={{ width: '45%' }}></div></div>
          <div className="dp-actions">
            <button className="dp-btn">Edit</button>
            <button className="dp-btn dp-btn-view">View →</button>
          </div>
        </div>

        <div className="dash-proj">
          <div className="dp-top">
            <div className="dp-icon pi4">📝</div>
            <div className="dp-status sdraft">● Draft</div>
          </div>
          <div className="dp-name">Blog Platform</div>
          <div className="dp-meta">Draft · Not published</div>
          <div className="dp-bar-bg"><div className="dp-bar" style={{ width: '20%' }}></div></div>
          <div className="dp-actions">
            <button className="dp-btn">Edit</button>
            <button className="dp-btn dp-btn-view">Publish →</button>
          </div>
        </div>

        {/* New Site Card */}
        <Link to="/builder" className="dash-proj dash-new-card">
          <div className="dns-icon">＋</div>
          <div className="dns-text">Create New Site</div>
          <div className="dns-sub">AI will build it for you</div>
        </Link>
      </div>
    </div>
  )
}

export default Dashboard