import React, { useState } from 'react';

const css = `
:root{--bg:#0b0e1f;--p:#13172e;--c:#191e3a;--t:#f8fafc;--m:#94a3b8;--b:rgba(255,255,255,.08)}
*{box-sizing:border-box;margin:0;padding:0;font-family:sans-serif}body{background:var(--bg);color:var(--t)}
.sh{display:flex;min-height:100vh}.sd{width:220px;background:var(--p);border-right:1px solid var(--b);padding:1.2rem .8rem;display:flex;flex-direction:column}
.nv{padding:.7rem .9rem;background:0 0;border:none;color:var(--m);border-radius:8px;cursor:pointer;text-align:left;margin-bottom:.3rem}
.nv.on{background:linear-gradient(90deg,#6366f1,#8b5cf6);color:#fff;font-weight:600}
.mn{flex:1;padding:1.4rem}.top{display:flex;justify-content:space-between;align-items:center;margin-bottom:1.2rem}
.bn{background:linear-gradient(90deg,#1e1b4b,#312e81);border-radius:14px;padding:1.3rem;margin-bottom:1.2rem;display:flex;justify-content:space-between;align-items:center}
.g4{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:.9rem;margin-bottom:1.2rem}
.g2{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1rem;margin-bottom:1.2rem}
.bx{background:var(--c);border:1px solid var(--b);border-radius:12px;padding:1.1rem}
.inp{width:100%;padding:.65rem;background:#0f1326;border:1px solid var(--b);border-radius:8px;color:#fff;margin:.4rem 0 .7rem}
.btn{width:100%;padding:.65rem;background:linear-gradient(90deg,#6366f1,#8b5cf6);border:none;border-radius:8px;color:#fff;font-weight:600;cursor:pointer}
.ring{width:88px;height:88px;border-radius:50%;display:flex;align-items:center;justify-content:center}
.rin{width:68px;height:68px;border-radius:50%;background:var(--c);display:flex;flex-direction:column;align-items:center;justify-content:center}
.rw{display:flex;justify-content:space-between;padding:.55rem 0;border-bottom:1px solid var(--b);font-size:.82rem}
@media(max-width:768px){.sh{flex-direction:column}.sd{width:100%}}
`;

export default function App() {
  const [tb, setTb] = useState('Dashboard');
  const [u, setU] = useState('uakbank.in');
  const [sc, setSc] = useState(92);
  const [lu, setLu] = useState('uakbank.in');
  const [vl, setVl] = useState([
    { id: 1, n: 'SQL Injection', sv: 'Critical', st: 'Open' },
    { id: 2, n: 'Cross-Site Scripting (XSS)', sv: 'High', st: 'Open' },
    { id: 3, n: 'Weak Password Policy', sv: 'Medium', st: 'Resolved' },
    { id: 4, n: 'Outdated SSL Certificate', sv: 'Low', st: 'Resolved' }
  ]);

  const scan = (e) => {
    e.preventDefault();
    setSc(Math.floor(Math.random() * 14) + 85);
    setLu(u || 'example.com');
    setVl([{ id: vl.length + 1, n: 'Missing CSP Header', sv: 'Medium', st: 'Open' }, ...vl]);
  };

  return (
    <><style>{css}</style><div className="sh">
      <aside className="sd">
        <h3 style={{ color: '#a78bfa', marginBottom: '1.2rem' }}>VulnGuard</h3>
        {['Dashboard', 'Scan QR Code', 'Generate Report', 'Vulnerability Logs'].map(m => (
          <button key={m} className={tb === m ? 'nv on' : 'nv'} onClick={() => setTb(m)}>{m}</button>
        ))}
        <p style={{ marginTop: 'auto', fontSize: '.75rem', color: '#94a3b8' }}>Building a More Secure Tomorrow</p>
      </aside>
      <main className="mn">
        <div className="top"><h4>Welcome back, Sindhuja!</h4><span style={{ color: '#10b981', fontSize: '.8rem' }}>System Online</span></div>
        <div className="bn"><div><h2>Vulnerability Management <span style={{ color: '#a78bfa' }}>Dashboard</span></h2><small style={{ color: '#cbd5e1' }}>Identify and manage vulnerabilities before they become threats.</small></div></div>
        <div className="g4">
          <div className="bx" style={{ borderColor: '#6366f1' }}><small>Total Vulnerabilities</small><h2>128</h2></div>
          <div className="bx" style={{ borderColor: '#ef4444' }}><small>Critical</small><h2 style={{ color: '#f87171' }}>12</h2></div>
          <div className="bx" style={{ borderColor: '#f97316' }}><small>High Risk</small><h2 style={{ color: '#fb923c' }}>26</h2></div>
          <div className="bx" style={{ borderColor: '#10b981' }}><small>Resolved</small><h2 style={{ color: '#34d399' }}>75</h2></div>
        </div>
        <div className="g2">
          <div className="bx">
            <h4>Scan QR Code / URL</h4>
            <form onSubmit={scan}><input className="inp" value={u} onChange={e => setU(e.target.value)} required /><button className="btn">Scan Now</button></form>
          </div>
          <div className="bx" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div><h4 style={{ color: '#34d399' }}>Scan Successful!</h4><p style={{ fontSize: '.8rem', marginTop: '.4rem' }}>Target: {lu}<br />Date: 13 Dec 2026<br />Duration: 2.8 sec</p></div>
            <div className="ring" style={{ background: `conic-gradient(#10b981 ${sc}%, #262c52 0)` }}><div className="rin"><b>{sc}%</b><span style={{ fontSize: '.6rem' }}>Score</span></div></div>
          </div>
        </div>
        <div className="g2">
          <div className="bx"><h4>Vulnerability Trends</h4><svg viewBox="0 0 300 90" style={{ width: '100%', height: '110px', marginTop: '.5rem' }}><polyline fill="none" stroke="#6366f1" strokeWidth="3" points="10,70 80,50 150,35 220,25 290,15" /><polyline fill="none" stroke="#f97316" strokeWidth="3" points="10,78 80,68 150,58 220,45 290,38" /></svg></div>
          <div className="bx"><h4>Recent Vulnerabilities</h4>{vl.slice(0, 4).map(v => <div key={v.id} className="rw"><span>{v.n}</span><span style={{ color: '#a78bfa' }}>{v.sv} ({v.st})</span></div>)}</div>
        </div>
      </main>
    </div></>
  );
}
