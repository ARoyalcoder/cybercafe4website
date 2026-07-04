import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

interface HealthInfo {
  success: boolean;
  uptime: number;
  timestamp: number;
  database: string;
  redis: string;
}

function App() {
  const [count, setCount] = useState(0)
  const [healthData, setHealthData] = useState<HealthInfo | null>(null)
  const [checkError, setCheckError] = useState<string | null>(null)

  useEffect(() => {
    const fetchHealth = async () => {
      try {
        const response = await fetch("https://cybercafe4website.onrender.com /api/health");
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        setHealthData(data);
        setCheckError(null);
      } catch (err: any) {
        setCheckError(err.message || "Failed to fetch health check");
        setHealthData(null);
      }
    };

    fetchHealth();
    const interval = setInterval(fetchHealth, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.tsx</code> and save to test <code>HMR</code>
          </p>
        </div>

        {/* Backend API Health Check Panel */}
        <div style={{
          padding: '16px 24px',
          borderRadius: '12px',
          border: '1px solid var(--border)',
          background: 'var(--social-bg)',
          width: '100%',
          maxWidth: '400px',
          boxShadow: 'var(--shadow)',
          textAlign: 'left'
        }}>
          <h3 style={{ margin: '0 0 12px 0', fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-h)' }}>
            <span style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              backgroundColor: healthData ? '#10b981' : '#ef4444',
              display: 'inline-block',
              boxShadow: healthData ? '0 0 8px #10b981' : '0 0 8px #ef4444'
            }}></span>
            Backend API Health Check
          </h3>
          {healthData ? (
            <div style={{ fontSize: '13px', lineHeight: '1.6', color: 'var(--text)' }}>
              <p style={{ margin: '4px 0' }}><strong>Status:</strong> <span style={{ color: '#10b981', fontWeight: 'bold' }}>Healthy</span></p>
              <p style={{ margin: '4px 0' }}><strong>Database:</strong> <span style={{ color: healthData.database === 'healthy' ? '#10b981' : '#ef4444', fontWeight: 'bold' }}>{healthData.database}</span></p>
              <p style={{ margin: '4px 0' }}><strong>Redis:</strong> <span style={{ color: healthData.redis === 'healthy' ? '#10b981' : '#ef4444', fontWeight: 'bold' }}>{healthData.redis}</span></p>
              <p style={{ margin: '4px 0' }}><strong>Uptime:</strong> {healthData.uptime.toFixed(1)}s</p>
              <p style={{ margin: '4px 0', fontSize: '11px', color: 'gray' }}><strong>Last Checked:</strong> {new Date(healthData.timestamp).toLocaleTimeString()}</p>
            </div>
          ) : (
            <div style={{ fontSize: '13px', color: '#ef4444' }}>
              <p><strong>Status:</strong> Unhealthy / Offline</p>
              <p style={{ fontSize: '11px', color: 'gray' }}>Error: {checkError || "Connecting..."}</p>
            </div>
          )}
        </div>

        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
