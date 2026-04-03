export default function StageDetails({ detail, logText }) {
  return (
    <>
      <div className="panel-header split">
        <div>
          <span className="eyebrow">Execution detail</span>
          <h2>{detail.title}</h2>
        </div>
        <code className="command-chip">{detail.command}</code>
      </div>
      <p className="muted-copy">{detail.description}</p>
      <div className="terminal">
        <pre>{logText}</pre>
      </div>
    </>
  )
}
