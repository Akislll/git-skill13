export default function HeaderBar({ environment, setEnvironment, onDeploy, globalStatus }) {
  return (
    <header className="topbar panel">
      <div>
        <div className="eyebrow">Project</div>
        <div className="project-title">Production Deployment</div>
      </div>

      <div className="topbar-controls">
        <div className="segmented-control">
          {['DEV', 'STAGING', 'PROD'].map((item) => (
            <button
              key={item}
              className={item === environment ? 'segment active' : 'segment'}
              onClick={() => setEnvironment(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className={`status-pill ${globalStatus.toLowerCase()}`}>
          {globalStatus}
        </div>

        <button className="deploy-button" onClick={onDeploy}>
          Run Deployment
        </button>
      </div>
    </header>
  )
}
