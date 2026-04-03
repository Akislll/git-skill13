import { useEffect, useMemo, useState } from 'react'
import HeaderBar from './components/HeaderBar'
import Pipeline from './components/Pipeline'
import StageDetails from './components/StageDetails'
import ConfigMatrix from './components/ConfigMatrix'
import ApiHealth from './components/ApiHealth'
import LivePreview from './components/LivePreview'

const defaultConfigs = [
  { key: 'VITE_API_BASE_URL', dev: 'http://localhost:8080/api', prod: 'https://your-domain.com/api' },
  { key: 'VITE_APP_MODE', dev: 'development', prod: 'production' },
  { key: 'VITE_LOG_LEVEL', dev: 'debug', prod: 'info' },
]

export default function App() {
  const [environment, setEnvironment] = useState('PROD')
  const [selectedStage, setSelectedStage] = useState('react-build')
  const [configs, setConfigs] = useState(defaultConfigs)
  const [pipeline, setPipeline] = useState([
    { id: 'react-build', label: 'React Build', status: 'idle' },
    { id: 'spring-package', label: 'Spring Package', status: 'idle' },
    { id: 'env-injection', label: 'Env Injection', status: 'idle' },
    { id: 'api-validation', label: 'API Validation', status: 'idle' },
    { id: 'deployment', label: 'Deployment', status: 'idle' },
    { id: 'live-test', label: 'Live Test', status: 'idle' },
  ])
  const [logs, setLogs] = useState({})
  const [apiHealth, setApiHealth] = useState([])
  const [backendInfo, setBackendInfo] = useState(null)
  const [loadingApi, setLoadingApi] = useState(false)
  const [globalStatus, setGlobalStatus] = useState('READY')

  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || '/api'

  useEffect(() => {
    fetchHealth()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const stageDetails = useMemo(() => ({
    'react-build': {
      title: 'React Production Build',
      command: 'npm run build',
      description: 'Optimises frontend assets, creates a production-ready dist folder, and validates the bundle output.',
    },
    'spring-package': {
      title: 'Spring Boot JAR Packaging',
      command: 'mvn clean package',
      description: 'Compiles the backend, runs tests, and creates the executable JAR artifact under target/.',
    },
    'env-injection': {
      title: 'Environment Injection',
      command: 'VITE_* variables from .env.production',
      description: 'Injects the correct API endpoint, runtime mode, and any feature flags into the frontend build.',
    },
    'api-validation': {
      title: 'API Validation',
      command: 'GET /api/health and GET /api/pipeline',
      description: 'Confirms backend runtime, health endpoints, and deploy-check APIs are reachable.',
    },
    'deployment': {
      title: 'Static Deployment',
      command: 'Nginx / Spring static directory',
      description: 'Publishes the built frontend either via a web server or through Spring Boot static assets.',
    },
    'live-test': {
      title: 'Browser Smoke Test',
      command: 'Open app + verify backend integration',
      description: 'Checks the deployed UI can fetch API data and display health state correctly.',
    },
  }), [])

  async function fetchHealth() {
    try {
      setLoadingApi(true)
      const [healthRes, pipelineRes] = await Promise.all([
        fetch(`${apiBaseUrl}/health`),
        fetch(`${apiBaseUrl}/pipeline`),
      ])

      if (!healthRes.ok || !pipelineRes.ok) {
        throw new Error('Backend endpoints are not reachable')
      }

      const healthData = await healthRes.json()
      const pipelineData = await pipelineRes.json()

      setBackendInfo(healthData)
      setApiHealth(pipelineData.endpoints)
      setLogs((prev) => ({
        ...prev,
        'api-validation': [
          '$ curl /api/health',
          `✔ status: ${healthData.status}`,
          '$ curl /api/pipeline',
          `✔ endpoints discovered: ${pipelineData.endpoints.length}`,
        ].join('\n'),
        'live-test': [
          'Frontend loaded successfully.',
          `Connected to backend service: ${healthData.application}`,
          `Environment reported by backend: ${healthData.environment}`,
        ].join('\n'),
      }))
    } catch (error) {
      setLogs((prev) => ({
        ...prev,
        'api-validation': `$ curl /api/health\n✖ ${error.message}`,
      }))
    } finally {
      setLoadingApi(false)
    }
  }

  function simulatePipeline() {
    setGlobalStatus('BUILDING')
    const stageOrder = ['react-build', 'spring-package', 'env-injection', 'api-validation', 'deployment', 'live-test']

    const stageLogs = {
      'react-build': [
        '$ npm install',
        '$ npm run build',
        '✔ React compiled in production mode',
        '✔ dist/assets generated',
        '✔ Source maps omitted for production',
      ].join('\n'),
      'spring-package': [
        '$ mvn clean package',
        '✔ Java sources compiled',
        '✔ Tests passed',
        '✔ target/deploy-control-room-0.0.1-SNAPSHOT.jar created',
      ].join('\n'),
      'env-injection': [
        'Injecting build-time variables…',
        `✔ API base URL set to ${environment === 'PROD' ? configs[0].prod : configs[0].dev}`,
        `✔ Mode set to ${environment.toLowerCase()}`,
        '✔ Frontend configuration sealed into build output',
      ].join('\n'),
      'deployment': [
        'Publishing frontend assets…',
        '✔ Option A: copy dist/ to Nginx root',
        '✔ Option B: copy dist/ to Spring static folder',
        '✔ Ready for browser smoke test',
      ].join('\n'),
    }

    setPipeline((prev) => prev.map((item) => ({ ...item, status: 'idle' })))

    stageOrder.forEach((stageId, index) => {
      setTimeout(() => {
        setPipeline((prev) => prev.map((item) => (
          item.id === stageId ? { ...item, status: 'running' } : item
        )))
        setSelectedStage(stageId)
      }, index * 700)

      setTimeout(() => {
        setPipeline((prev) => prev.map((item) => (
          item.id === stageId ? { ...item, status: 'success' } : item
        )))
        if (stageLogs[stageId]) {
          setLogs((prev) => ({ ...prev, [stageId]: stageLogs[stageId] }))
        }
        if (stageId === 'live-test') {
          setGlobalStatus('LIVE')
        }
      }, index * 700 + 550)
    })
  }

  function updateConfig(index, field, value) {
    setConfigs((prev) => prev.map((item, idx) => idx === index ? { ...item, [field]: value } : item))
  }

  return (
    <div className="app-shell">
      <HeaderBar
        environment={environment}
        setEnvironment={setEnvironment}
        onDeploy={simulatePipeline}
        globalStatus={globalStatus}
      />

      <main className="main-grid">
        <section className="panel hero-panel">
          <div className="panel-header">
            <span className="eyebrow">Pipeline execution</span>
            <h1>Deployment Control Room</h1>
            <p>
              A production-deployment dashboard for packaging, configuring, publishing,
              and validating a React + Spring Boot application.
            </p>
          </div>
          <Pipeline
            stages={pipeline}
            selectedStage={selectedStage}
            onSelect={setSelectedStage}
          />
        </section>

        <section className="panel detail-panel">
          <StageDetails
            detail={stageDetails[selectedStage]}
            logText={logs[selectedStage] || 'Select or run a stage to view execution logs.'}
          />
        </section>

        <section className="panel config-panel">
          <ConfigMatrix
            configs={configs}
            environment={environment}
            onChange={updateConfig}
          />
        </section>

        <section className="panel api-panel">
          <ApiHealth
            apiHealth={apiHealth}
            backendInfo={backendInfo}
            loading={loadingApi}
            onRefresh={fetchHealth}
          />
        </section>

        <section className="panel preview-panel">
          <LivePreview
            frontendUrl={window.location.origin}
            apiBaseUrl={apiBaseUrl}
            backendInfo={backendInfo}
          />
        </section>
      </main>
    </div>
  )
}
