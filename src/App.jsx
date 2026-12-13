import React, { useState } from 'react';

const css = `
:root{--bg:#040d12;--p:#081820;--c:#0d232e;--t:#f8fafc;--m:#94a3b8;--b:rgba(45,212,191,.18)}
*{box-sizing:border-box;margin:0;padding:0;font-family:sans-serif}body{background:var(--bg);color:var(--t)}
.lw{display:flex;justify-content:center;align-items:center;min-height:100vh;background:radial-gradient(circle,#115e59,#040d12 70%);padding:1rem}
.lc{background:var(--p);padding:2rem;border-radius:16px;border:1px solid #14b8a6;width:100%;max-width:380px}
.sh{display:flex;min-height:100vh}.sd{width:235px;background:linear-gradient(180deg,#06141b,#0f2936);border-right:1px solid var(--b);padding:1.2rem .8rem;display:flex;flex-direction:column}
.nv{padding:.6rem .85rem;background:0 0;border:none;color:#cbd5e1;border-radius:9px;cursor:pointer;text-align:left;margin-bottom:.25rem;font-size:.86rem}
.nv.on{background:linear-gradient(90deg,#0d9488,#0284c7,#f59e0b);color:#fff;font-weight:700}
.mn{flex:1;padding:1.4rem}.top{display:flex;justify-content:space-between;align-items:center;margin-bottom:1.1rem}
.bn{background:linear-gradient(120deg,#0f766e,#0369a1,#d97706);border-radius:14px;padding:1.3rem;margin-bottom:1.2rem}
.g4{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:.9rem;margin-bottom:1.2rem}
.k1{background:linear-gradient(135deg,#0d9488,#0284c7);border-radius:12px;padding:1rem}
.k2{background:linear-gradient(135deg,#be123c,#e11d48);border-radius:12px;padding:1rem}
.k3{background:linear-gradient(135deg,#d97706,#f59e0b);border-radius:12px;padding:1rem;color:#000}
.k4{background:linear-gradient(135deg,#059669,#34d399);border-radius:12px;padding:1rem;color:#000}
.g2{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1rem;margin-bottom:1.2rem}
.bx{background:var(--c);border:1px solid var(--b);border-radius:14px;padding:1.2rem;margin-bottom:1rem}
.inp{width:100%;padding:.7rem;background:#051016;border:1px solid #14b8a6;border-radius:8px;color:#fff;margin:.4rem 0 .8rem}
.btn{padding:.7rem 1.2rem;background:linear-gradient(90deg,#14b8a6,#0ea5e9,#f59e0b);border:none;border-radius:8px;color:#fff;font-weight:700;cursor:pointer}
.ring{width:90px;height:90px;border-radius:50%;display:flex;align-items:center;justify-content:center}
.rin{width:70px;height:70px;border-radius:50%;background:var(--c);display:flex;flex-direction:column;align-items:center;justify-content:center}
.dnt{width:145px;height:145px;border-radius:50%;background:conic-gradient(#e11d48 0 15%,#f59e0b 15% 40%,#0ea5e9 40% 70%,#10b981 70% 100%);display:flex;align-items:center;justify-content:center;margin:1rem auto}
.din{width:92px;height:92px;border-radius:50%;background:var(--c);display:flex;align-items:center;justify-content:center;font-weight:bold}
.rw{display:flex;justify-content:space-between;padding:.6rem 0;border-bottom:1px solid var(--b);font-size:.84rem}
@media(max-width:768px){.sh{flex-direction:column}.sd{width:100%}}
`;

export default function App() {
  const [auth, setAuth] = useState(true);
  const [tb, setTb] = useState('Dashboard');
  const [user, setUser] = useState('Sindhuja');
  const [em, setEm] = useState('sindhuja@vulnguard.io');
  const [pw, setPw] = useState('');
  const [u, setU] = useState('uakbank.in');
  const [sc, setSc] = useState(94);
  const [lu, setLu] = useState('uakbank.in');
  const [qr, setQr] = useState('');
  const [tl, setTl] = useState('OWASP ZAP + Nmap + Nikto');
  const [hs, setHs] = useState([{ id: 'SCN-101', u: 'uakbank.in', dt: '13-12-2026', s: '94%' }]);
  const [vl, setVl] = useState([
    { id: 1, n: 'SQL Injection', sv: 'Critical', st: 'Open', dt: '13-12-2026' },
    { id: 2, n: 'Cross-Site Scripting', sv: 'High', st: 'Open', dt: '12-12-2026' },
    { id: 3, n: 'Weak Password Policy', sv: 'Medium', st: 'Resolved', dt: '11-12-2026' },
    { id: 4, n: 'Outdated SSL Certificate', sv: 'Low', st: 'Resolved', dt: '10-12-2026' }
  ]);
  const menus = ['Dashboard', 'QR Scanner', 'URL Scanner', 'Scan History', 'Vulnerabilities', 'Analytics', 'Reports', 'Settings', 'Logout'];
  const runScan = (target) => {
    const t = target || 'example.com';
    const ns = Math.floor(Math.random() * 12) + 86;
    setSc(ns); setLu(t);
    setHs([{ id: 'SCN-' + (101 + hs.length), u: t, dt: 'Today', s: ns + '%' }, ...hs]);
    setVl([{ id: vl.length + 1, n: 'Missing CSP Header', sv: 'Medium', st: 'Open', dt: 'Today' }, ...vl]);
    setTb('Dashboard');
  };
  if (!auth) return (<><style>{css}</style><div className="lw"><form className="lc" onSubmit={e => { e.preventDefault(); setAuth(true); setTb('Dashboard'); }}>
    <h2 style={{ color: '#2dd4bf', textAlign: 'center', marginBottom: '.4rem' }}>VulnGuard Cyber Suite</h2>
    <label style={{ fontSize: '.8rem' }}>Analyst Name</label><input className="inp" value={user} onChange={e => setUser(e.target.value)} required />
    <label style={{ fontSize: '.8rem' }}>Email</label><input className="inp" type="email" value={em} onChange={e => setEm(e.target.value)} required />
    <label style={{ fontSize: '.8rem' }}>Password</label><input className="inp" type="password" value={pw} onChange={e => setPw(e.target.value)} required />
    <button className="btn" style={{ width: '100%' }}>Authenticate & Login</button>
  </form></div></>);
  return (<><style>{css}</style><div className="sh">
    <aside className="sd">
      <h2 style={{ color: '#2dd4bf', marginBottom: '.2rem' }}>VulnGuard</h2>
      <small style={{ color: '#5eead4', marginBottom: '1rem' }}>Scan • Analyze • Secure</small>
      {menus.map(m => (<button key={m} className={tb === m ? 'nv on' : 'nv'} style={m === 'Logout' ? { color: '#fb7185' } : {}} onClick={() => m === 'Logout' ? setAuth(false) : setTb(m)}>{m}</button>))}
      <div style={{ marginTop: 'auto', fontSize: '.75rem', color: '#99f6e4' }}>User: {user}</div>
    </aside>
    <main className="mn">
      <div className="top"><h4>Welcome back, {user}!</h4><span style={{ color: '#34d399', fontSize: '.8rem' }}>System Online</span></div>
      {tb === 'Dashboard' && <>
        <div className="bn"><h2>Vulnerability Management Dashboard</h2><small>Real-time web application auditing and automated risk scoring.</small></div>
        <div className="g4">
          <div className="k1"><small>Total Vulnerabilities</small><h2>{124 + vl.length}</h2></div>
          <div className="k2"><small>Critical Threats</small><h2>12</h2></div>
          <div className="k3"><small>High Risk</small><h2>26</h2></div>
          <div className="k4"><small>Resolved</small><h2>75</h2></div>
        </div>
        <div className="g2">
          <div className="bx"><h4>Quick Target Audit</h4><form onSubmit={e => { e.preventDefault(); runScan(u); }}><input className="inp" value={u} onChange={e => setU(e.target.value)} required /><button className="btn" style={{ width: '100%' }}>Execute Deep Scan</button></form></div>
          <div className="bx" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div><h4 style={{ color: '#2dd4bf' }}>Audit Completed!</h4><p style={{ fontSize: '.82rem', marginTop: '.4rem' }}>Target: {lu}<br />Tools: {tl}<br />Duration: 2.1s</p></div>
            <div className="ring" style={{ background: `conic-gradient(#14b8a6 ${sc}%, #1e293b 0)` }}><div className="rin"><b>{sc}%</b><span style={{ fontSize: '.6rem' }}>Score</span></div></div>
          </div>
        </div>
        <div className="g2">
          <div className="bx"><h4>Threat Detection Trends</h4><svg viewBox="0 0 300 90" style={{ width: '100%', height: '110px', marginTop: '.5rem' }}><polyline fill="none" stroke="#14b8a6" strokeWidth="3.5" points="10,72 80,50 150,35 220,22 290,12" /><polyline fill="none" stroke="#f59e0b" strokeWidth="3.5" points="10,80 80,66 150,52 220,40 290,28" /></svg></div>
          <div className="bx"><h4>Recent Vulnerabilities</h4>{vl.slice(0, 4).map(v => <div key={v.id} className="rw"><span>{v.n}</span><span style={{ color: '#2dd4bf' }}>{v.sv} ({v.st})</span></div>)}</div>
        </div>
      </>}
      {tb === 'QR Scanner' && <div className="bx"><h3>QR Code Scanner</h3><input className="inp" type="file" accept="image/*" onChange={e => setQr(e.target.files?.[0]?.name || 'qr.png')} />{qr && <p style={{ color: '#2dd4bf', marginBottom: '.8rem' }}>Loaded: {qr}</p>}<button className="btn" onClick={() => runScan('qr-gateway.in')}>Decode & Scan QR</button></div>}
      {tb === 'URL Scanner' && <div className="bx"><h3>Deep URL Scanner</h3><form onSubmit={e => { e.preventDefault(); runScan(u); }}><input className="inp" value={u} onChange={e => setU(e.target.value)} required /><button className="btn">Start Full Scan</button></form></div>}
      {tb === 'Scan History' && <div className="bx"><h3>Scan History</h3>{hs.map(h => <div key={h.id} className="rw"><span>{h.id} — {h.u} ({h.dt})</span><b>{h.s}</b></div>)}</div>}
      {tb === 'Vulnerabilities' && <div className="bx"><h3>All Vulnerabilities</h3>{vl.map(v => <div key={v.id} className="rw"><span>#{v.id} {v.n} ({v.dt})</span><span>{v.sv} — {v.st}</span></div>)}</div>}
      {tb === 'Analytics' && <div className="bx" style={{ textAlign: 'center' }}><h3>Risk Analytics</h3><div className="dnt"><div className="din">{124 + vl.length} Issues</div></div><p style={{ color: '#94a3b8' }}>Critical 15% • High 25% • Medium 30% • Low 30%</p></div>}
      {tb === 'Reports' && <div className="bx"><h3>Audit Reports</h3><p style={{ margin: '.6rem 0 1rem' }}>Analyst: {user} ({em}) | Target: {lu}</p><button className="btn" onClick={() => alert('PDF Downloaded')}>Export PDF Report</button></div>}
      {tb === 'Settings' && <div className="bx"><h3>Settings</h3><input className="inp" value={user} onChange={e => setUser(e.target.value)} /><input className="inp" value={tl} onChange={e => setTl(e.target.value)} /><button className="btn" onClick={() => alert('Saved')}>Save</button></div>}
    </main>
  </div></>);
}
