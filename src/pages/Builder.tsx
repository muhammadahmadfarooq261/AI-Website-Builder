import { useState } from 'react'
import './Builder.css'

function Builder() {
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  const [generatedHtml, setGeneratedHtml] = useState('')

  const handleBuild = async () => {
    if (!prompt.trim()) return
    setLoading(true)
    setGeneratedHtml('')
    try {
      const res = await fetch('http://ai-website-builder-production-f2f1.up.railway.app/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      })
      const data = await res.json()
      setGeneratedHtml(data.html)
    } catch (err) {
      console.error('Error:', err)
    }
    setLoading(false)
  }

  return (
    <div className="builder-page">
      <div className="builder-orb builder-orb-1"></div>
      <div className="builder-orb builder-orb-2"></div>

      <div className="builder-left">
        <div className="builder-header">
          <h2 className="builder-title">⚡ AI Builder</h2>
          <p className="builder-sub">Describe your website and AI will build it</p>
        </div>

        <div className="builder-form">
          <label className="builder-label">What kind of website do you want?</label>
          <textarea
            className="builder-textarea"
            placeholder="e.g. A modern restaurant website with dark theme, menu section, reservation form and contact page..."
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            rows={5}
          />

          <div className="builder-suggestions">
            <div className="bs-label">Quick suggestions:</div>
            <div className="bs-chips">
              <button className="bs-chip" onClick={() => setPrompt('A modern restaurant website with dark theme and menu section')}>🍕 Restaurant</button>
              <button className="bs-chip" onClick={() => setPrompt('A professional portfolio website for a developer')}>💼 Portfolio</button>
              <button className="bs-chip" onClick={() => setPrompt('An e-commerce store for clothing brand')}>🛍️ E-commerce</button>
              <button className="bs-chip" onClick={() => setPrompt('A SaaS landing page for a productivity app')}>🚀 SaaS</button>
              <button className="bs-chip" onClick={() => setPrompt('A blog website for technology news')}>📝 Blog</button>
              <button className="bs-chip" onClick={() => setPrompt('A gym and fitness website with pricing plans')}>💪 Fitness</button>
            </div>
          </div>

          <button
            className="builder-btn"
            onClick={handleBuild}
            disabled={loading || !prompt.trim()}
          >
            {loading ? (
              <span className="builder-loading">
                <span className="spinner"></span> AI is building...
              </span>
            ) : '⚡ Generate Website'}
          </button>
        </div>

        {generatedHtml && (
          <div className="builder-actions">
            <div className="ba-success">✅ Website generated!</div>
            <button className="ba-btn" onClick={() => {
              const blob = new Blob([generatedHtml], { type: 'text/html' })
              const url = URL.createObjectURL(blob)
              const a = document.createElement('a')
              a.href = url
              a.download = 'website.html'
              a.click()
            }}>📥 Export HTML</button>
            <button className="ba-btn ba-btn-primary">🚀 Publish Live</button>
          </div>
        )}
      </div>

      <div className="builder-right">
        <div className="preview-bar">
          <div className="preview-dots">
            <div className="pdot pdot-r"></div>
            <div className="pdot pdot-y"></div>
            <div className="pdot pdot-g"></div>
          </div>
          <div className="preview-addr">🔒 preview.builderai.com</div>
          <div className="preview-badge">Live Preview</div>
        </div>

        <div className="preview-body" style={{ padding: 0 }}>
          {!generatedHtml && !loading && (
            <div className="preview-empty">
              <div className="pe-icon">🌐</div>
              <div className="pe-text">Your website will appear here</div>
              <div className="pe-sub">Describe your website and click Generate</div>
            </div>
          )}

          {loading && (
            <div className="preview-empty">
              <div className="pe-icon spin">⚡</div>
              <div className="pe-text">AI is generating your website...</div>
              <div className="pe-sub">This will take a few seconds</div>
              <div className="ai-steps">
                <div className="ai-step">✅ Analyzing your prompt</div>
                <div className="ai-step">✅ Designing layout</div>
                <div className="ai-step ai-step-active">⚡ Writing code...</div>
              </div>
            </div>
          )}

          {generatedHtml && (
            <iframe
              srcDoc={generatedHtml}
              style={{
                width: '100%',
                height: '100%',
                minHeight: '500px',
                border: 'none'
              }}
              title="Generated Website"
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default Builder