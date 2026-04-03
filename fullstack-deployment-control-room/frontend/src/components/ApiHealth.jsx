export default function ApiHealth({ apiHealth, backendInfo, loading, onRefresh }) {
  return (
    <>
      <div className="panel-header split">
        <div>
          <span className="eyebrow">Backend monitor</span>
          <h2>API health</h2>
        </div>
        <button className="ghost-button" onClick={onRefresh}>
          {loading ? 'Refreshing…' : 'Refresh'}
        </button>
      </div>

      {backendInfo ? (
        <div className="info-strip">
          <span>{backendInfo.application}</span>
          <span>{backendInfo.status}</span>
          <span>{backendInfo.environment}</span>
        </div>
      ) : (
        <p className="muted-copy">Backend not yet connected.</p>
      )}

      <div className="endpoint-list">
        {apiHealth.length > 0 ? apiHealth.map((endpoint) => (
          <div className="endpoint-item" key={endpoint.path}>
            <div>
              <div className="endpoint-path">{endpoint.path}</div>
              <div className="endpoint-meta">{endpoint.method} · {endpoint.description}</div>
            </div>
            <div className={`endpoint-code ${endpoint.status >= 400 ? 'bad' : 'good'}`}>
              {endpoint.status}
            </div>
          </div>
        )) : (
          <div className="endpoint-empty">No endpoint data available yet.</div>
        )}
      </div>
    </>
  )
}
