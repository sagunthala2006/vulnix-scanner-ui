import React, { useState } from 'react';

const css = `
:root{--bg:#070a19;--p:#0f142b;--c:#161c3a;--t:#f8fafc;--m:#94a3b8;--b:rgba(255,255,255,.1)}
*{box-sizing:border-box;margin:0;padding:0;font-family:'Segoe UI',sans-serif}body{background:var(--bg);color:var(--t)}
.sh{display:flex;min-height:100vh}.sd{width:235px;background:var(--p);border-right:1px solid var(--b);padding:1.2rem .8rem;display:flex;flex-direction:column}
.br{padding:.4rem .6rem 1rem;border-bottom:1px solid var(--b);margin-bottom:.8rem}
.nv{padding:.62rem .85rem;background:0 0;border:none;color:var(--m);border-radius:9px;cursor:pointer;text-align:left;margin-bottom:.22rem;font-size:.86rem;transition:.2s}
.nv:hover{background:rgba(139,92,246,.15);color:#fff}
.nv.on{background:linear-gradient(90deg,#6366f1,#ec4899);color:#fff;font-weight:600;box-shadow:0 4px 15px rgba(99,102,241,.4)}
.mn{flex:1;padding:1.4rem 1.8rem;overflow-y:auto}.top{display:flex;justify-content:space-between;align-items:center;margin-bottom:1.2rem}
.onl{background:rgba(16,185,129,.15);color:#34d399;padding:.3rem .8rem;border-radius:20px;font-size:.78rem;border:1px solid rgba(16,185,129,.4)}
.bn{background:linear-gradient(120deg,#312e81,#6d28d9,#be185d);border-radius:14px;padding:1.4rem;margin-bottom:1.2rem;box-shadow:0 8px 25px rgba(109,40,217,.35)}
.g4{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:.9rem;margin-bottom:1.2rem}
.k1{background:linear-gradient(135deg,#1e1b4b,#312e81);border:1px solid #6366f1;border-radius:12px;padding:1rem}
.k2{background:linear-gradient(135deg,#450a0a,#7f1d1d);border:1px solid #ef4444;border-radius:12px;padding:1rem}
.k3{background:linear-gradient(135deg,#431407,#7c2d12);border:1px solid #f97316;border-radius:12px;padding:1rem}
.k4{background:linear-gradient(135deg,#064e3b,#065f46);border:1px solid #10b981;border-radius:12px;padding:1rem}
.g2{display:grid;grid-template-columns:repeat(auto-fit,minmax(285px,1fr));gap:1rem;margin-bottom:1.2rem}
.bx{background:var(--c);border:1px solid var(--b);border-radius:14px;padding:1.2rem;margin-bottom:1rem;box-shadow:0 6px 20px rgba(0,0,0,.3)}
.inp{width:100%;padding:.7rem;background:#090d20;border:1px solid rgba(139,92,246,.35);border-radius:8px;color:#fff;margin:.5rem 0 .8rem;outline:none}
.btn{padding:.7rem 1.2rem;background:linear-gradient(90deg,#06b6d4,#6366f1,#ec4899);border:none;border-radius:8px;color:#fff;font-weight:600;cursor:pointer}
.ring{width:90px;height:90px;border-radius:50%;display:flex;align-items:center;justify-content:center}
.rin{width:70px;height:70px;border-radius:50%;background:var(--c);display:flex;flex-direction:column;align-items:center;justify-content:center}
.dnt{width:150px;height:150px;border-radius:50%;background:conic-gradient(#ef4444 0 15%,#f97316 15% 40%,#eab308 40% 70%,#10b981 70% 100%);display:flex;align-items:center;justify-content:center;margin:1rem auto}
.din{width:96px;height:96px;border-radius:50%;background:var(--c);display:flex;align-items:center;justify-content:center;font-weight:bold}
.rw{display:flex;justify-content:space-between;align-items:center;padding:.65rem 0;border-bottom:1px solid var(--b);font-size:.84rem}
.tg{padding:.2rem .55rem;border-radius:6px;font-size:.72rem;font-weight:600}
.Critical{background:rgba(239,68,68,.25);color:#fca5a5}.High{background:rgba(249,115,22,.25);color:#fdba74}
.Medium{background:rgba(234,179,8,.25);color:#fde047}.Low{background:rgba(6,182,212,.25);color:#67e8f9}
.qr{width:88px;height:88px;background:#fff;padding:6px;border-radius:8px;display:grid;grid-template-columns:repeat(4,1fr);gap:3px}
.lw{display:flex;justify-content:center;align-items:center;min-height:100vh;background:radial-gradient(circle,#1e1b4b,#070a19)}
@media(max-width:768px){.sh{flex-direction:column}.sd{width:100%}}
`;

export default function App() {
  const [tb, setTb] = useState('Dashboard');
  const [u, setU] = useState('uakbank.in');
  const [sc, setSc] = useState(92);
  const [lu, setLu] = useState('uakbank.in');
  const [qr, setQr] = useState('');
  const [tl, setTl] = useState('OWASP ZAP + Nmap + Nikto');
  const [hs, setHs] = useState([{ id: 'SCN-101', u: 'uakbank.in', dt: '13-12-2026', s: '92%' }]);
  const [vl, setVl] = useState([
    { id: 1, n: 'SQL Injection', sv: 'Critical', st: 'Open', dt: '13-12-2026' },
    { id: 2, n: 'Cross-Site Scripting (XSS)', sv: 'High', st: 'Open', dt: '12-12-2026' },
    { id: 3, n: 'Weak Password Policy', sv: 'Medium', st: 'Resolved', dt: '11-12-2026' },
    { id: 4, n: 'Outdated SSL Certificate', sv: 'Low', st: 'Resolved', dt: '10-12-2026' }
  ]);

  const runScan = (target) => {
    const t = target || 'example.com';
    const ns = Math.floor(Math.random() * 14) + 85;
    setSc(ns); setLu(t);
    setHs([{ id: 'SCN-' + (101 + hs.length), u: t, dt: 'Today', s: ns + '%' }, ...hs]);
    setVl([{ id: vl.length + 1, n: 'Missing CSP Header', sv: 'Medium', st: 'Open', dt: 'Today' }, ...vl]);
    setTb('Dashboard');
  };

  if (tb === 'Logout') return (
    <><style>{css}</style><div className="lw"><div className="bx" style={{ textAlign: 'center', maxWidth: '340px' }}>
      <h2 style={{ color: '#a78bfa', marginBottom: '.5rem' }}>Session Logged Out</h2>
      <p style={{ color: '#94a3b8', fontSize: '.85rem', marginBottom: '1.2rem' }}>You have securely exited VulnGuard.</p>
      <button className="btn" style={{ width: '100%' }} onClick={() => setTb('Dashboard')}>Back to Dashboard</button>
    </div></div></>
  );

  return (
    <><style>{css}</style><div className="sh">
      <aside className="sd">
        <div className="br"><h3 style={{ background: 'linear-gradient(90deg,#38bdf8,#a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>VulnGuard Pro</h3><small style={{ color: '#94a3b8' }}>Scan • Analyze • Secure</small></div>
        {['Dashboard', 'QR Scanner', 'URL Scanner', 'Scan History', 'Vulnerabilities', 'Analytics', 'Reports', 'Settings', 'Logout'].map(m => (
          <button key={m} className={tb === m ? 'nv on' : 'nv'} style={m === 'Logout' ? { color: '#f87171', marginTop: 'auto' } : {}} onClick={() => setTb(m)}>{m}</button>
        ))}
      </aside>
      <main className="mn">
        <div className="top"><h4>Welcome back, Sindhuja!</h4><span className="onl">● System Online</span></div>
        {tb === 'Dashboard' && <>
          <div className="bn"><h2>Vulnerability Management Dashboard</h2><small style={{ color: '#e2e8f0' }}>Identify and manage web vulnerabilities before they become threats.</small></div>
          <div className="g4">
            <div className="k1"><small>Total Vulnerabilities</small><h2>{124 + vl.length}</h2></div>
            <div className="k2"><small>Critical Risk</small><h2>12</h2></div>
            <div className="k3"><small>High Risk</small><h2>26</h2></div>
            <div className="k4"><small>Resolved</small><h2>75</h2></div>
          </div>
          <div className="g2">
            <div className="bx"><h4>Quick Target Scanner</h4><form onSubmit={e => { e.preventDefault(); runScan(u); }}><input className="inp" value={u} onChange={e => setU(e.target.value)} required /><button className="btn" style={{ width: '100%' }}>Launch Scan</button></form></div>
            <div className="bx" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div><h4 style={{ color: '#34d399' }}>Scan Successful!</h4><p style={{ fontSize: '.82rem', marginTop: '.4rem' }}>Target: {lu}<br />Tools: {tl}<br />Duration: 2.6 sec</p></div>
              <div className="ring" style={{ background: `conic-gradient(#10b981 ${sc}%, #262c52 0)` }}><div className="rin"><b>{sc}%</b><span style={{ fontSize: '.6rem' }}>Score</span></div></div>
            </div>
          </div>
          <div className="g2">
            <div className="bx"><h4>Vulnerability Trends</h4><svg viewBox="0 0 300 90" style={{ width: '100%', height: '110px', marginTop: '.5rem' }}><polyline fill="none" stroke="#ec4899" strokeWidth="3" points="10,72 80,52 150,35 220,25 290,14" /><polyline fill="none" stroke="#06b6d4" strokeWidth="3" points="10,80 80,68 150,55 220,42 290,32" /></svg></div>
            <div className="bx"><h4>Recent Vulnerabilities</h4>{vl.slice(0, 4).map(v => <div key={v.id} className="rw"><span>{v.n}</span><span className={`tg ${v.sv}`}>{v.sv} ({v.st})</span></div>)}</div>
          </div>
        </>}
        {tb === 'QR Scanner' && <div className="bx">
          <h3>QR Code Security Scanner</h3>
          <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'center', margin: '1rem 0' }}>
            <div className="qr">{[1,0,1,1,0,1,0,1,1,1,0,0,1,0,1,1].map((c, i) => <div key={i} style={{ background: '#0f172a', opacity: c ? 1 : .15 }} />)}</div>
            <div style={{ flex: 1 }}><input className="inp" type="file" accept="image/*" onChange={e => setQr(e.target.files?.[0]?.name || 'qr-target.png')} />{qr && <p style={{ color: '#34d399', fontSize: '.85rem' }}>Loaded: {qr}</p>}</div>
          </div>
          <button className="btn" onClick={() => runScan('qr-portal-secure.in')}>Extract & Scan QR URL</button>
        </div>}
        {tb === 'URL Scanner' && <div className="bx">
          <h3>Deep Website URL Scanner</h3>
          <form onSubmit={e => { e.preventDefault(); runScan(u); }}><input className="inp" value={u} onChange={e => setU(e.target.value)} required /><button className="btn">Start Full Vulnerability Scan</button></form>
        </div>}
        {tb === 'Scan History' && <div className="bx">
          <h3>Complete Scan History</h3>
          {hs.map(h => <div key={h.id} className="rw"><span><b>{h.id}</b> — {h.u} ({h.dt})</span><span style={{ color: '#34d399', fontWeight: 'bold' }}>Score: {h.s}</span></div>)}
        </div>}
        {tb === 'Vulnerabilities' && <div className="bx">
          <h3>Detected Vulnerabilities</h3>
          {vl.map(v => <div key={v.id} className="rw"><span><b>#{v.id}</b> {v.n} ({v.dt})</span><span className={`tg ${v.sv}`}>{v.sv} — {v.st}</span></div>)}
        </div>}
