export default function LivePreview({ frontendUrl, apiBaseUrl, backendInfo }) {
  return (
    <>
      <div className="panel-header">
        <span className="eyebrow">Smoke test</span>
        <h2>Live integration preview</h2>
      </div>
      <div className="preview-card">
        <div className="preview-grid">
          <div>
            <div className="preview-label">Frontend URL</div>
            <div className="preview-value">{frontendUrl}</div>
          </div>
          <div>
            <div className="preview-label">API Base URL</div>
            <div className="preview-value">{apiBaseUrl}</div>
          </div>
          <div>
            <div className="preview-label">Integration</div>
            <div className="preview-value">{backendInfo ? 'Connected' : 'Waiting for backend'}</div>
          </div>
        </div>
        <div className="browser-mock">
          <div className="browser-topbar">
            <span />
            <span />
            <span />
          </div>
          <div className="browser-body">
            <h3>Browser verification checklist</h3>
            <ul>
              <li>Frontend loads without blank screen</li>
              <li>Health data is visible from backend</li>
              <li>Pipeline endpoints return successful JSON</li>
              <li>Production build served correctly</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}
