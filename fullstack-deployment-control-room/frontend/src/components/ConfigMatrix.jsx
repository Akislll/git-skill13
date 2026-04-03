export default function ConfigMatrix({ configs, environment, onChange }) {
  return (
    <>
      <div className="panel-header">
        <span className="eyebrow">Configuration matrix</span>
        <h2>Build variables</h2>
      </div>
      <div className="config-table">
        <div className="config-row head">
          <div>Variable</div>
          <div>Development</div>
          <div>Production</div>
          <div>Active</div>
        </div>
        {configs.map((item, index) => (
          <div className="config-row" key={item.key}>
            <div className="config-key">{item.key}</div>
            <input value={item.dev} onChange={(e) => onChange(index, 'dev', e.target.value)} />
            <input value={item.prod} onChange={(e) => onChange(index, 'prod', e.target.value)} />
            <div className="active-config">{environment === 'PROD' ? item.prod : item.dev}</div>
          </div>
        ))}
      </div>
    </>
  )
}
