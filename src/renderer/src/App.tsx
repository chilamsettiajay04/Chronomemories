import Versions from './components/Versions'
import electronLogo from './assets/electron.svg'

function App(): React.JSX.Element {
  const ipcHandle = (): void => window.electron.ipcRenderer.send('ping')

  return (
    <div className="app-container">
      {/* Header Section */}
      <header className="app-header">
        <img src={electronLogo} alt="Electron Logo" className="logo" />
        <h1 className="title">Electron + React + TypeScript</h1>
        <p className="subtitle">Modern, playful, and interactive UI</p>
      </header>

      {/* Main Action Cards */}
      <div className="cards">
        <div className="card">
          <h2>Documentation</h2>
          <p>Learn how to build apps with Electron-Vite.</p>
          <a href="https://electron-vite.org/" target="_blank" rel="noreferrer" className="btn">
            Open Docs
          </a>
        </div>
        <div className="card">
          <h2>Send IPC</h2>
          <p>Test communication with the Electron main process.</p>
          <button onClick={ipcHandle} className="btn primary">
            Send Ping
          </button>
        </div>
      </div>

      {/* Tip & Versions */}
      <div className="info-section">
        <p className="tip">
          Pro tip: Press <code>F12</code> to open the developer tools
        </p>
        <Versions />
      </div>
    </div>
  )
}

export default App
