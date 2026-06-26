import Navbar from './components/Navbar'
import './App.css'

function App() {
  return (
    <>
      <Navbar />

      <section className="hero">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="grid-bg"></div>

        <div className="badge"><span className="badge-chip">NEW</span> AI Website Builder v2.0</div>

        <h1>
          <span className="line-white">Turn Ideas Into Websites Instantly</span>
          <span className="line-grad" style={{ fontSize: 'clamp(1.4rem,4vw,2.8rem)', letterSpacing: '-0.5px' }}>
            10× Faster with AI
          </span>
        </h1>

        <p className="subtitle">
          Describe your idea in plain words — our AI architects the design, writes the code, and deploys it live. No skills needed.
        </p>

        <div className="cta-group">
          <button className="cta-main">🚀 Start Building Free</button>
          <button className="cta-sec">▶ Watch Demo</button>
        </div>

        <div className="proof">
          <div className="avatars">
            <div className="av av1">A</div>
            <div className="av av2">B</div>
            <div className="av av3">C</div>
            <div className="av av4">D</div>
            <div className="av av5">E</div>
          </div>
          <div className="proof-txt">
            <div className="stars">★★★★★</div>
            <div><strong>4,800+ builders</strong> launched this month</div>
          </div>
        </div>

        <div className="stats-row">
          <div className="stat-item">
            <span className="stat-num">50K+</span>
            <div className="stat-lbl">Sites Built</div>
          </div>
          <div className="stat-item">
            <span className="stat-num">10s</span>
            <div className="stat-lbl">Build Time</div>
          </div>
          <div className="stat-item">
            <span className="stat-num">99%</span>
            <div className="stat-lbl">Satisfaction</div>
          </div>
        </div>

        <div className="mockup-wrap">
          <div className="mockup-glow"></div>
          <div className="browser">
            <div className="b-bar">
              <div className="dots">
                <div className="dot dot-r"></div>
                <div className="dot dot-y"></div>
                <div className="dot dot-g"></div>
              </div>
              <div className="tabs">
                <div className="tab on">⚡ Dashboard</div>
                <div className="tab">🎨 Editor</div>
              </div>
              <div className="addr">🔒 app.buildrai.com</div>
            </div>
            <div className="dash">
              <div className="d-sidebar">
                <div className="sb-logo"><div className="sb-logo-icon">⚡</div> BuildrAI</div>
                <div className="sb-sec">Workspace</div>
                <div className="sb-item on">⚡ Dashboard</div>
                <div className="sb-item">🌐 My Sites</div>
                <div className="sb-item">🎨 AI Editor</div>
                <div className="sb-item">📊 Analytics</div>
                <div className="sb-sec" style={{ marginTop: '8px' }}>Account</div>
                <div className="sb-item">👤 Profile</div>
                <div className="sb-item">⚙️ Settings</div>
              </div>
              <div className="d-main">
                <div className="d-header">
                  <div>
                    <div className="d-title">Good morning, Ahmad 👋</div>
                    <div className="d-sub">3 sites live · Last build 2 min ago</div>
                  </div>
                  <button className="new-btn">＋ New Site</button>
                </div>
                <div className="d-stats">
                  <div className="d-stat">
                    <div className="ds-lbl">Sites</div>
                    <div className="ds-val">12</div>
                    <div className="ds-delta">▲ +3 this week</div>
                  </div>
                  <div className="d-stat">
                    <div className="ds-lbl">Visitors</div>
                    <div className="ds-val">48K</div>
                    <div className="ds-delta">▲ +12%</div>
                  </div>
                  <div className="d-stat">
                    <div className="ds-lbl">AI Builds</div>
                    <div className="ds-val">247</div>
                    <div className="ds-delta">▲ 94% ok</div>
                  </div>
                </div>
                <div className="d-projects">
                  <div className="proj">
                    <div className="proj-top"><div className="proj-icon pi1">🛍️</div><div className="sdot slive"></div></div>
                    <div className="proj-name">ShopStore Pro</div>
                    <div className="proj-meta">E-commerce · 2.1K visitors</div>
                    <div className="pbar-bg"><div className="pbar" style={{ width: '88%' }}></div></div>
                  </div>
                  <div className="proj">
                    <div className="proj-top"><div className="proj-icon pi2">💼</div><div className="sdot slive"></div></div>
                    <div className="proj-name">Portfolio v3</div>
                    <div className="proj-meta">Personal · 890 visitors</div>
                    <div className="pbar-bg"><div className="pbar" style={{ width: '100%' }}></div></div>
                  </div>
                  <div className="proj">
                    <div className="proj-top"><div className="proj-icon pi3">🏗️</div><div className="sdot sbuild"></div></div>
                    <div className="proj-name">Agency Landing</div>
                    <div className="proj-meta">Building… AI generating</div>
                    <div className="pbar-bg"><div className="pbar" style={{ width: '45%' }}></div></div>
                  </div>
                  <div className="proj">
                    <div className="proj-top"><div className="proj-icon pi4">📝</div><div className="sdot sdraft"></div></div>
                    <div className="proj-name">Blog Platform</div>
                    <div className="proj-meta">Draft · Not published</div>
                    <div className="pbar-bg"><div className="pbar" style={{ width: '20%' }}></div></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="trust">
          <div className="trust-lbl">Trusted by teams at</div>
          <div className="trust-logos">
            <div className="tlogo">Notion</div>
            <div className="tlogo">Linear</div>
            <div className="tlogo">Vercel</div>
            <div className="tlogo">Stripe</div>
            <div className="tlogo">Figma</div>
          </div>
        </div>

        <div className="bento">
          <div className="bc bento-big-left">
            <div className="bc-icon ic-p">🧠</div>
            <div className="bc-title">AI That Understands Your Vision</div>
            <div className="bc-desc">
              Describe what you want in plain English. Our AI translates your words into a pixel-perfect,
              production-ready website — complete with responsive layouts, animations, and SEO optimization
              built in from the start.
            </div>
            <span className="bc-tag">Core AI Engine</span>
          </div>
          <div className="bc bento-big-right">
            <div className="bc-icon ic-r">🎨</div>
            <div className="bc-title">Visual Editor — No Code Required</div>
            <div className="bc-desc">
              Fine-tune any element with drag-and-drop. Change colors, fonts, sections, and content
              without touching a single line of code. Full creative control, zero complexity.
            </div>
            <span className="bc-tag">Visual Editor</span>
          </div>
          <div className="bc bento-small">
            <div className="bc-icon ic-b">⚡</div>
            <div className="bc-title">Deploy in Seconds</div>
            <div className="bc-desc">From prompt to live URL in under 10 seconds. Global CDN included.</div>
            <span className="bc-tag">Instant Deploy</span>
          </div>
          <div className="bc bento-small">
            <div className="bc-icon ic-g">📱</div>
            <div className="bc-title">Always Responsive</div>
            <div className="bc-desc">Every site looks perfect on mobile, tablet, and desktop automatically.</div>
            <span className="bc-tag">Mobile First</span>
          </div>
          <div className="bc bento-small">
            <div className="bc-icon ic-y">🔍</div>
            <div className="bc-title">SEO Ready</div>
            <div className="bc-desc">Auto meta tags, structured data, and performance scores above 95.</div>
            <span className="bc-tag">Built-in SEO</span>
          </div>
          <div className="bc bento-small">
            <div className="bc-icon ic-r">🔒</div>
            <div className="bc-title">Secure & Reliable</div>
            <div className="bc-desc">SSL included, 99.9% uptime guaranteed. Your site is always online.</div>
            <span className="bc-tag">Always Online</span>
          </div>
        </div>
      </section>

      <footer>
        <div className="f-logo">
          <div className="navbar-logo-mark" style={{ width: '26px', height: '26px', fontSize: '0.75rem' }}>⚡</div>
          BuildrAI
        </div>
        <div className="f-copy">Developed by <strong>Muhammad Ahmad Farooq</strong> · © 2026</div>
        <div className="f-links">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Contact</a>
        </div>
      </footer>
    </>
  )
}

export default App