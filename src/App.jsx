import React, { useState } from 'react';

const styles = `
:root { --bg: #0a0e17; --card: #111827; --accent: #00f2fe; --text: #f3f4f6; --muted: #9ca3af; --border: #1f2937; }
* { box-sizing: border-box; margin: 0; padding: 0; font-family: sans-serif; }
body { background: var(--bg); color: var(--text); }
.login-wrap { display: flex; justify-content: center; align-items: center; min-height: 100vh; padding: 1rem; }
.login-box { background: var(--card); padding: 2rem; border-radius: 12px; border: 1px solid var(--border); width: 100%; max-width: 380px; }
.login-box h1 { color: var(--accent); text-align: center; letter-spacing: 2px; margin-bottom: 0.5rem; }
.login-box p { color: var(--muted); text-align: center; font-size: 0.85rem; margin-bottom: 1.5rem; }
.field { margin-bottom: 1rem; }
.field label { display: block; font-size: 0.8rem; color: var(--muted); margin-bottom: 0.3rem; }
.field input, .scan-input { width: 100%; padding: 0.75rem; background: var(--bg); border: 1px solid var(--border); border-radius: 6px; color: #fff; }
.btn { width: 100%; padding: 0.8rem; background: var(--accent); border: none; border-radius: 6px; color: #000; font-weight: bold; cursor: pointer; }
.btn-outline { padding: 0.5rem 0.9rem; background: transparent; border: 1px solid var(--accent); color: var(--accent); border-radius: 6px; cursor: pointer; }
.layout { display: flex; min-height: 100vh; }
.sidebar { width: 220px; background: var(--card); border-right: 1px solid var(--border); padding: 1.5rem; display: flex; flex-direction: column; gap: 0.5rem; }
.sidebar h2 { color: var(--accent); margin-bottom: 1.5rem; letter-spacing: 2px; }
.nav-btn { background: transparent; border: none; color: var(--muted); padding: 0.75rem; text-align: left; border-radius: 6px; cursor: pointer; }
.nav-btn.active { background: rgba(0, 242, 254, 0.15); color: var(--accent); }
.logout { margin-top: auto; background: transparent; border: 1px solid #ef4444; color: #ef4444; padding: 0.6rem; border-radius: 6px; cursor: pointer; }
.main { flex: 1; padding: 2rem; }
.header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border); }
.card { background: var(--card); border: 1px solid var(--border); border-radius: 10px; padding: 1.5rem; margin-bottom: 1.5rem; }
.tools { display: flex; gap: 1.2rem; margin: 1rem 0; color: var(--muted); font-size: 0.9rem; }
.bar-bg { height: 8px; background: var(--bg); border-radius: 4px; margin-top: 1rem; overflow: hidden; }
.bar-fill { height: 100%; background: var(--accent); transition: width 0.3s; }
table { width: 100%; border-collapse: collapse; margin-top: 1rem; text-align: left; }
th, td { padding: 0.8rem; border-bottom: 1px solid var(--border); font-size: 0.9rem; }
th { color: var(--muted); }
.tag { padding: 0.2rem 0.5rem; border-radius: 4px; font-size: 0.75rem; font-weight: bold; }
.high { background: rgba(239,68,68,0.2); color: #ef4444; }
.medium { background: rgba(245,158,11,0.2); color: #f59e0b; }
.low { background: rgba(59,130,246,0.2); color: #3b82f6; }
`;

export default function App() {
  const [auth, setAuth] = useState(false);
  const [tab, setTab] = useState('scan');
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [url, setUrl] = useState('');
  const [tools, setTools] = useState({ zap: true, nmap: true, nikto: false });
  const [scanning, setScanning] = useState(false);
  const [prog, setProg] = useState(0);
  const [res, setRes] = useState(null);
  const [logs, setLogs] = useState([
    { id: 'SCN-101', url: 'https://vulnweb.com', date: '2026-12-12', h: 2, m: 3, l: 1 },
    { id: 'SCN-102', url: 'https://example-bank.org', date: '2026-12-13', h: 0, m: 1, l: 4 }
  ]);

  const login = (e) => { e.preventDefault(); if (email && pass) setAuth(true); };

  const startScan = (e) => {
    e.preventDefault();
    if (!url) return;
    setScanning(true); setProg(0); setRes(null);
    const timer = setInterval(() => {
      setProg((p) => {
        if (p >= 100) {
          clearInterval(timer); setScanning(false);
          setRes({
            target: url, time: new Date().toLocaleTimeString(),
            list: [
              { id: 1, tool: 'OWASP ZAP', name: 'SQL Injection', sev: 'High', port: '443', fix: 'Use Parameterized Queries' },
              { id: 2, tool: 'Nikto', name: 'Missing X-Frame-Options', sev: 'Medium', port: '80', fix: 'Set Header to DENY' },
              { id: 3, tool: 'Nmap', name: 'Open SSH Port', sev: 'Low', port: '22', fix: 'Restrict via Firewall' }
            ]
          });
          setLogs([{ id: 'SCN-' + Math.floor(Math.random() * 900 + 100), url, date: 'Today', h: 1, m: 1, l: 1 }, ...logs]);
          return 100;
        }
        return p + 25;
      });
    }, 500);
  };

  if (!auth) {
    return (
      <>
        <style>{styles}</style>
        <div className="login-wrap">
          <form className="login-box" onSubmit={login}>
            <h1>VULNIX</h1>
            <p>Website Vulnerability Scanner</p>
            <div className="field"><label>Email</label><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
            <div className="field"><label>Password</label><input type="password" value={pass} onChange={(e) => setPass(e.target.value)} required /></div>
            <button className="btn" type="submit">Access Console</button>
          </form>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{styles}</style>
      <div className="layout">
        <div className="sidebar">
          <h2>VULNIX</h2>
          <button className={tab === 'scan' ? 'nav-btn active' : 'nav-btn'} onClick={() => setTab('scan')}>New Scan</button>
          <button className={tab === 'logs' ? 'nav-btn active' : 'nav-btn'} onClick={() => setTab('logs')}>Scan History</button>
          <button className="logout" onClick={() => setAuth(false)}>Logout</button>
        </div>
        <div className="main">
          <div className="header">
            <h3>{tab === 'scan' ? 'Vulnerability Assessment' : 'Audit Logs'}</h3>
            <span style={{ color: '#10b981', fontSize: '0.85rem' }}>Engine Ready</span>
          </div>
          {tab === 'scan' ? (
            <>
              <form className="card" onSubmit={startScan}>
                <input className="scan-input" type="url" placeholder="https://example.com" value={url} onChange={(e) => setUrl(e.target.value)} required />
                <div className="tools">
                  <label><input type="checkbox" checked={tools.zap} onChange={() => setTools({ ...tools, zap: !tools.zap })} /> OWASP ZAP</label>
                  <label><input type="checkbox" checked={tools.nmap} onChange={() => setTools({ ...tools, nmap: !tools.nmap })} /> Nmap</label>
                  <label><input type="checkbox" checked={tools.nikto} onChange={() => setTools({ ...tools, nikto: !tools.nikto })} /> Nikto</label>
                </div>
                <button className="btn" type="submit" disabled={scanning}>{scanning ? `Scanning... ${prog}%` : 'Start Security Scan'}</button>
                {scanning && <div className="bar-bg"><div className="bar-fill" style={{ width: `${prog}%` }} /></div>}
              </form>
              {res && (
                <div className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h4>Results: {res.target}</h4>
                    <button className="btn-outline" onClick={() => alert('PDF API Triggered')}>Export PDF</button>
                  </div>
                  <table>
                    <thead><tr><th>Severity</th><th>Issue</th><th>Tool</th><th>Port</th><th>Fix</th></tr></thead>
                    <tbody>
                      {res.list.map((i) => (
                        <tr key={i.id}>
                          <td><span className={`tag ${i.sev.toLowerCase()}`}>{i.sev}</span></td>
                          <td>{i.name}</td><td>{i.tool}</td><td>{i.port}</td><td>{i.fix}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          ) : (
            <div className="card">
              <table>
                <thead><tr><th>ID</th><th>Target</th><th>Date</th><th>H / M / L</th><th>Report</th></tr></thead>
                <tbody>
                  {logs.map((l) => (
                    <tr key={l.id}>
                      <td>{l.id}</td><td>{l.url}</td><td>{l.date}</td>
                      <td><span className="tag high">{l.h}</span> <span className="tag medium">{l.m}</span> <span className="tag low">{l.l}</span></td>
                      <td><button className="btn-outline" onClick={() => alert('Downloading ' + l.id)}>PDF</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
