import React, { useState } from 'react';

const css = `
:root{--bg:#060818;--p:#0d122b;--c:#141b3d;--t:#ffffff;--m:#a5b4fc;--b:rgba(255,255,255,.12)}
*{box-sizing:border-box;margin:0;padding:0;font-family:'Segoe UI',sans-serif}body{background:var(--bg);color:var(--t)}
.sh{display:flex;min-height:100vh}.sd{width:240px;background:linear-gradient(180deg,#0f172a,#1e1b4b);border-right:1px solid rgba(168,85,247,.3);padding:1.2rem .85rem;display:flex;flex-direction:column}
.br{padding-bottom:.9rem;border-bottom:1px solid var(--b);margin-bottom:.8rem;text-align:center}
.nv{padding:.6rem .9rem;background:0 0;border:none;color:#cbd5e1;border-radius:10px;cursor:pointer;text-align:left;margin-bottom:.25rem;font-size:.86rem;transition:.2s}
.nv:hover{background:rgba(236,72,153,.2);color:#fff;transform:translateX(3px)}
.nv.on{background:linear-gradient(90deg,#06b6d4,#8b5cf6,#ec4899);color:#fff;font-weight:700;box-shadow:0 4px 15px rgba(236,72,153,.45)}
.mn{flex:1;padding:1.4rem 1.8rem;background:radial-gradient(circle at top right,#1e1b4b,#060818 60%)}
.top{display:flex;justify-content:space-between;align-items:center;margin-bottom:1.1rem}
.onl{background:linear-gradient(90deg,#059669,#10b981);color:#fff;padding:.3rem .85rem;border-radius:20px;font-size:.76rem;font-weight:600;box-shadow:0 0 12px rgba(16,185,129,.5)}
.bn{background:linear-gradient(120deg,#0284c7,#7c3aed,#db2777);border-radius:16px;padding:1.4rem;margin-bottom:1.2rem;box-shadow:0 10px 30px rgba(124,58,237,.4)}
.g4{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:.9rem;margin-bottom:1.2rem}
.k1{background:linear-gradient(135deg,#2563eb,#7c3aed);border-radius:14px;padding:1rem;box-shadow:0 6px 18px rgba(37,99,235,.35)}
.k2{background:linear-gradient(135deg,#dc2626,#db2777);border-radius:14px;padding:1rem;box-shadow:0 6px 18px rgba(220,38,38,.35)}
.k3{background:linear-gradient(135deg,#ea580c,#eab308);border-radius:14px;padding:1rem;box-shadow:0 6px 18px rgba(234,88,12,.35)}
.k4{background:linear-gradient(135deg,#059669,#06b6d4);border-radius:14px;padding:1rem;box-shadow:0 6px 18px rgba(5,150,105,.35)}
.g2{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1.1rem;margin-bottom:1.2rem}
.bx{background:var(--c);border:1px solid rgba(139,92,246,.3);border-radius:16px;padding:1.2rem;margin-bottom:1rem;box-shadow:0 8px 24px rgba(0,0,0,.35)}
.inp{width:100%;padding:.7rem;background:#090d20;border:1px solid #6366f1;border-radius:9px;color:#fff;margin:.5rem 0 .8rem;outline:none}
.btn{padding:.72rem 1.2rem;background:linear-gradient(90deg,#06b6d4,#8b5cf6,#ec4899);border:none;border-radius:9px;color:#fff;font-weight:700;cursor:pointer;box-shadow:0 4px 15px rgba(139,92,246,.4)}
.ring{width:92px;height:92px;border-radius:50%;display:flex;align-items:center;justify-content:center}
.rin{width:72px;height:72px;border-radius:50%;background:var(--c);display:flex;flex-direction:column;align-items:center;justify-content:center}
.dnt{width:150px;height:150px;border-radius:50%;background:conic-gradient(#ef4444 0 15%,#f97316 15% 40%,#eab308 40% 70%,#10b981 70% 100%);display:flex;align-items:center;justify-content:center;margin:1rem auto}
.din{width:96px;height:96px;border-radius:50%;background:var(--c);display:flex;align-items:center;justify-content:center;font-weight:bold}
.rw{display:flex;justify-content:space-between;align-items:center;padding:.65rem 0;border-bottom:1px solid var(--b);font-size:.84rem}
.tg{padding:.22rem .6rem;border-radius:6px;font-size:.72rem;font-weight:700}
.Critical{background:#ef4444;color:#fff}.High{background:#f97316;color:#fff}.Medium{background:#eab308;color:#000}.Low{background:#06b6d4;color:#000}
.qr{width:88px;height:88px;background:#fff;padding:6px;border-radius:9px;display:grid;grid-template-columns:repeat(4,1fr);gap:3px}
.lw{display:flex;justify-content:center;align-items:center;min-height:100vh;background:radial-gradient(circle,#312e81,#060818)}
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

  const menus = ['Dashboard', 'QR Scanner', 'URL Scanner', 'Scan History', 'Vulnerabilities', 'Analytics', 'Reports', 'Settings', 'Logout'];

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
      <h2 style={{ color: '#38bdf8', marginBottom: '.5rem' }}>Logged Out Safely</h2>
      <p style={{ color: '#cbd5e1', fontSize: '.85rem', marginBottom: '1.2rem' }}>Your VulnGuard session has ended.</p>
      <button className="btn" style={{ width: '100%' }} onClick={() => setTb('Dashboard')}>Re-Enter Dashboard</button>
    </div></div></>
  );

  return (
    <><style>{css}</style><div className="sh">
      <aside className="sd">
        <div className="br"><h2 style={{ background: 'linear-gradient(90deg,#38bdf8,#c084fc,#f472b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>VulnGuard</h2><small style={{ color: '#a5b4fc' }}>Scan • Analyze • Secure</small></div>
        {menus.map(m => (
          <button key={m} className={tb === m ? 'nv on' : 'nv'} style={m === 'Logout' ? { color: '#fb7185', fontWeight: '600' } : {}} onClick={() => setTb(m)}>{m}</button>
        ))}
      </aside>
      <main className="mn">
        <div className="top"><h4>Welcome back, Sindhuja!</h4><span className="onl">● System Online</span></div>
        {tb === 'Dashboard' && <>
          <div className="bn"><h2>Vulnerability Management Dashboard</h2><small>Identify and manage web vulnerabilities before they become threats.</small></div>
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
              <div className="ring" style={{ background: `conic-gradient(#10b981 ${sc}%, #1e293b 0)` }}><div className="rin"><b>{sc}%</b><span style={{ fontSize: '.6rem' }}>Score</span></div></div>
            </div>
          </div>
          <div className="g2">
            <div className="bx"><h4>Vulnerability Trends</h4><svg viewBox="0 0 300 90" style={{ width: '100%', height: '110px', marginTop: '.5rem' }}><polyline fill="none" stroke="#ec4899" strokeWidth="3.5" points="10,72 80,52 150,35 220,25 290,14" /><polyline fill="none" stroke="#06b6d4" strokeWidth="3.5" points="10,80 80,68 150,55 220,42 290,32" /></svg></div>
            <div className="bx"><h4>Recent Vulnerabilities</h4>{vl.slice(0, 4).map(v => <div key={v.id} className="rw"><span>{v.n}</span><span className={`tg ${v.sv}`}>{v.sv}</span></div>)}</div>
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
