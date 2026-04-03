function statusClass(status) {
  return `pipeline-node ${status}`
}

export default function Pipeline({ stages, selectedStage, onSelect }) {
  return (
    <div className="pipeline-wrap">
      {stages.map((stage, index) => (
        <div className="pipeline-item" key={stage.id}>
          <button
            className={`${statusClass(stage.status)} ${selectedStage === stage.id ? 'selected' : ''}`}
            onClick={() => onSelect(stage.id)}
          >
            <span className="node-label">{stage.label}</span>
            <span className="node-state">{stage.status}</span>
          </button>
          {index < stages.length - 1 && <div className="pipeline-link" />}
        </div>
      ))}
    </div>
  )
}
