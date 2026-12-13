import React, { useState } from 'react';

const css = `
:root{--bg:#060918;--p:#0d122b;--c:#131a3a;--t:#fff;--b:rgba(139,92,246,.35)}
*{box-sizing:border-box;margin:0;padding:0;font-family:sans-serif}body{background:var(--bg);color:var(--t)}
.lw{display:flex;justify-content:center;align-items:center;min-height:100vh;background:radial-gradient(circle,#312e81,#060918);padding:1rem}
.lc{background:var(--p);padding:2rem;border-radius:16px;border:1px solid #8b5cf6;width:100%;max-width:350px;box-shadow:0 0 25px rgba(139,92,246,.3)}
.sh{display:flex;min-height:100vh}.sd{width:225px;background:linear-gradient(180deg,#0b1026,#1a1446);border-right:1px solid var(--b);padding:1rem .8rem;display:flex;flex-direction:column}
.nv{display:block;width:100%;padding:.52rem .8rem;background:0 0;border:none;color:#cbd5e1;border-radius:8px;cursor:pointer;text-align:left;margin-bottom:.2rem;font-size:.84rem}
.nv.on{background:linear-gradient(90deg,#06b6d4,#8b5cf6,#ec4899);color:#fff;font-weight:700}
.mn{flex:1;padding:1.2rem;background:radial-gradient(circle at top right,#1e1b4b,#060918 65%)}
.bx{background:var(--c);border:1px solid var(--b);border-radius:14px;padding:1rem;margin-bottom:1rem}
.inp{width:100%;padding:.65rem;background:#080c21;border:1px solid #6366f1;border-radius:8px;color:#fff;margin:.35rem 0 .75rem}
.btn{padding:.65rem 1.1rem;background:linear-gradient(90deg,#06b6d4,#8b5cf6,#ec4899);border:none;border-radius:8px;color:#fff;font-weight:700;cursor:pointer}
.g4{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:.8rem;margin-bottom:1rem}
.g2{display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:1rem;margin-bottom:1rem}
.ring{width:84px;height:84px;border-radius:50%;display:flex;align-items:center;justify-content:center}
.rin{width:64px;height:64px;border-radius:50%;background:var(--c);display:flex;flex-direction:column;align-items:center;justify-content:center}
.dnt{width:140px;height:140px;border-radius:50%;background:conic-gradient(#ef4444 0 15%,#f97316 15% 40%,#eab308 40% 70%,#10b981 70% 100%);display:flex;align-items:center;justify-content:center;margin:1rem auto}
.din{width:88px;height:88px;border-radius:50%;background:var(--c);display:flex;align-items:center;justify-content:center;font-weight:bold}
.rw{display:flex;justify-content:space-between;padding:.5rem 0;border-bottom:1px solid var(--b);font-size:.82rem}
.qr{width:78px;height:78px;background:#fff;padding:5px;border-radius:8px;display:grid;grid-template-columns:repeat(4,1fr);gap:2px}
@media(max-width:768px){.sh{flex-direction:column}.sd{width:100%}}
`;

export default function App() {
  const [auth, setAuth] = useState(false);
  const [pg, setPg] = useState('Dashboard');
  const [un, setUn] = useState('');
  const [pw, setPw] = useState('');
  const [url, setUrl] = useState('uakbank.in');
  const [sc, setSc] = useState(92);
  const [lu, setLu] = useState('uakbank.in');
  const [qr, setQr] = useState('');
  const [hs, setHs] = useState([{ id: 'SCN-101', u: 'uakbank.in', dt: '13 Dec 2026', s: '92%' }]);
  const [vl, setVl] = useState([
    { id: 1, n: 'SQL Injection', sv: 'Critical', st: 'Open' },
    { id: 2, n: 'Cross-Site Scripting', sv: 'High', st: 'Open' },
    { id: 3, n: 'Weak Password Policy', sv: 'Medium', st: 'Resolved' }
  ]);
  const menus = ['Dashboard', 'QR Scanner', 'URL Scanner', 'Scan History', 'Vulnerabilities', 'Analytics', 'Reports', 'Settings', 'Logout'];

  const go = (e) => {
    e.preventDefault();
    if (un.trim() !== '' && pw.trim() !== '') {
      setAuth(true);
      setPg('Dashboard');
    }
  };

  const scan = (t) => {
    const target = t || 'example.com';
    const ns = Math.floor(Math.random() * 12) + 86;
    setSc(ns); setLu(target);
    setHs([{ id: 'SCN-' + (101 + hs.length), u: target, dt: 'Now', s: ns + '%' }, ...hs]);
    setVl([{ id: vl.length + 1, n: 'Missing CSP Header', sv: 'Medium', st: 'Open' }, ...vl]);
    setPg('Dashboard');
  };

  if (!auth) return (<><style>{css}</style><div className="lw"><form className="lc" onSubmit={go}>
    <b style={{ color: '#c084fc', fontSize: '1.35rem', display: 'block', textAlign: 'center', marginBottom: '.8rem' }}>VulnGuard Login</b>
    <input className="inp" placeholder="Enter Your Name" value={un} onChange={e => setUn(e.target.value)} required />
    <input className="inp" type="password" placeholder="Enter Any Password" value={pw} onChange={e => setPw(e.target.value)} required />
    <button className="btn" style={{ width: '100%' }}>Access Dashboard</button>
  </form></div></>);

  return (<><style>{css}</style><div className="sh">
    <aside className="sd">
      <b style={{ color: '#c084fc', textAlign: 'center', fontSize: '1.2rem', marginBottom: '.8rem' }}>VulnGuard</b>
      {menus.map(m => (<button key={m} className={pg === m ? 'nv on' : 'nv'} style={m === 'Logout' ? { color: '#fb7185', fontWeight: '700' } : {}} onClick={() => m === 'Logout' ? (setAuth(false), setUn(''), setPw('')) : setPg(m)}>{m}</button>))}
    </aside>
    <main className="mn">
      <div className="bx" style={{ display: 'flex', justifyContent: 'space-between' }}><b>Welcome back, {un}!</b><span style={{ color: '#34d399', fontWeight: '700' }}>● System Online</span></div>
      {pg === 'Dashboard' && <>
        <div className="bx" style={{ background: 'linear-gradient(120deg,#1d4ed8,#7c3aed,#db2777)' }}><b>Vulnerability Management Dashboard</b><p style={{ fontSize: '.82rem', marginTop: '.3rem' }}>Identify and manage web vulnerabilities before impact.</p></div>
        <div className="g4">
          <div className="bx" style={{ background: 'linear-gradient(135deg,#1e3a8a,#4f46e5)' }}><small>Total</small><h2>{125 + vl.length}</h2></div>
          <div className="bx" style={{ background: 'linear-gradient(135deg,#7f1d1d,#e11d48)' }}><small>Critical</small><h2>12</h2></div>
          <div className="bx" style={{ background: 'linear-gradient(135deg,#7c2d12,#ea580c)' }}><small>High Risk</small><h2>26</h2></div>
          <div className="bx" style={{ background: 'linear-gradient(135deg,#064e3b,#059669)' }}><small>Resolved</small><h2>75</h2></div>
        </div>
        <div className="g2">
          <div className="bx"><b style={{ color: '#38bdf8' }}>Scan QR & URL</b>
            <div style={{ display: 'flex', gap: '.8rem', alignItems: 'center', marginTop: '.5rem' }}>
              <div className="qr">{[1,0,1,1,0,1,0,1,1,1,0,0,1,0,1,1].map((c, i) => <div key={i} style={{ background: '#0f172a', opacity: c ? 1 : .15 }} />)}</div>
              <form onSubmit={e => { e.preventDefault(); scan(url); }} style={{ flex: 1 }}><input className="inp" value={url} onChange={e => setUrl(e.target.value)} required /><button className="btn" style={{ width: '100%' }}>Scan Now</button></form>
            </div>
          </div>
          <div className="bx" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div><b style={{ color: '#34d399' }}>Scan Successful!</b><p style={{ fontSize: '.82rem', marginTop: '.4rem', lineHeight: '1.6' }}>Target: {lu}<br />Date: 13 Dec 2026<br />Duration: 2.8 sec</p></div>
            <div className="ring" style={{ background: `conic-gradient(#10b981 ${sc}%, #1e293b 0)` }}><div className="rin"><b>{sc}%</b><span style={{ fontSize: '.58rem' }}>Score</span></div></div>
          </div>
        </div>
        <div className="g2">
          <div className="bx"><b>Vulnerability Trends</b><svg viewBox="0 0 300 90" style={{ width: '100%', height: '95px', marginTop: '.4rem' }}><polyline fill="none" stroke="#ec4899" strokeWidth="3" points="10,70 80,50 150,35 220,22 290,12" /><polyline fill="none" stroke="#06b6d4" strokeWidth="3" points="10,80 80,66 150,52 220,40 290,28" /></svg></div>
          <div className="bx"><b>Recent Vulnerabilities</b>{vl.slice(0, 4).map(v => <div key={v.id} className="rw"><span>{v.n}</span><span style={{ color: '#c084fc' }}>{v.sv} ({v.st})</span></div>)}</div>
        </div>
      </>}
      {pg === 'QR Scanner' && <div className="bx"><b>QR Code Scanner</b><input className="inp" type="file" onChange={e => setQr(e.target.files?.[0]?.name || 'qr.png')} /><button className="btn" onClick={() => scan('qr-target.in')}>Scan QR ({qr || 'Upload Image'})</button></div>}
      {pg === 'URL Scanner' && <div className="bx"><b>Deep URL Scanner</b><form onSubmit={e => { e.preventDefault(); scan(url); }}><input className="inp" value={url} onChange={e => setUrl(e.target.value)} required /><button className="btn">Start Full Scan</button></form></div>}
      {pg === 'Scan History' && <div className="bx"><b>Scan History</b>{hs.map(h => <div key={h.id} className="rw"><span>{h.id} — {h.u} ({h.dt})</span><b>{h.s}</b></div>)}</div>}
      {pg === 'Vulnerabilities' && <div className="bx"><b>All Vulnerabilities</b>{vl.map(v => <div key={v.id} className="rw"><span>{v.n}</span><span>{v.sv} — {v.st}</span></div>)}</div>}
      {pg === 'Analytics' && <div className="bx" style={{ textAlign: 'center' }}><b>Security Risk Pie Chart</b><div className="dnt"><div className="din">{125 + vl.length} Issues</div></div><p style={{ color: '#cbd5e1' }}>Critical 15% • High 25% • Medium 30% • Low 30%</p></div>}
      {pg === 'Reports' && <div className="bx"><b>Executive Reports</b><p style={{ margin: '.5rem 0 1rem' }}>Analyst: {un} | Target: {lu} | Score: {sc}%</p><button className="btn" onClick={() => alert('PDF Downloaded!')}>Export PDF Report</button></div>}
      {pg === 'Settings' && <div className="bx"><b>Profile Settings</b><input className="inp" value={un} onChange={e => setUn(e.target.value)} /><button className="btn" onClick={() => alert('Saved!')}>Save</button></div>}
    </main>
  </div></>);
}
