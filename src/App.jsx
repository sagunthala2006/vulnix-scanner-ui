import React, { useState } from 'react';

const css = `
:root{--bg:#060918;--p:#0d122b;--c:#131a3a;--t:#ffffff;--m:#94a3b8;--b:rgba(139,92,246,.3)}
*{box-sizing:border-box;margin:0;padding:0;font-family:sans-serif}body{background:var(--bg);color:var(--t)}
.lw{display:flex;justify-content:center;align-items:center;min-height:100vh;background:radial-gradient(circle,#312e81,#060918 70%);padding:1rem}
.lc{background:var(--p);padding:2rem;border-radius:16px;border:1px solid #8b5cf6;width:100%;max-width:380px}
.sh{display:flex;min-height:100vh}.sd{width:240px;background:linear-gradient(180deg,#0b1026,#1a1446);border-right:1px solid var(--b);padding:1rem .8rem;display:flex;flex-direction:column;justify-content:space-between}
.nv{display:block;width:100%;padding:.56rem .85rem;background:0 0;border:none;color:#cbd5e1;border-radius:9px;cursor:pointer;text-align:left;margin-bottom:.2rem;font-size:.85rem}
.nv.on{background:linear-gradient(90deg,#06b6d4,#8b5cf6,#ec4899);color:#fff;font-weight:700}
.hk{background:rgba(139,92,246,.15);border:1px solid var(--b);border-radius:12px;padding:.75rem;text-align:center;margin-top:.5rem}
.mn{flex:1;padding:1.2rem 1.5rem;background:radial-gradient(circle at top right,#1e1b4b,#060918 65%);overflow-y:auto}
.top{display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;background:var(--p);padding:.7rem 1rem;border-radius:11px;border:1px solid var(--b)}
.bn{background:linear-gradient(120deg,#1d4ed8,#7c3aed,#db2777);border-radius:14px;padding:1.2rem 1.5rem;margin-bottom:1rem;display:flex;justify-content:space-between;align-items:center}
.g4{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:.85rem;margin-bottom:1rem}
.k1{background:linear-gradient(135deg,#1e3a8a,#4f46e5);border-radius:12px;padding:.9rem}
.k2{background:linear-gradient(135deg,#7f1d1d,#e11d48);border-radius:12px;padding:.9rem}
.k3{background:linear-gradient(135deg,#7c2d12,#ea580c);border-radius:12px;padding:.9rem}
.k4{background:linear-gradient(135deg,#064e3b,#059669);border-radius:12px;padding:.9rem}
.g2{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:1rem;margin-bottom:1rem}
.bx{background:var(--c);border:1px solid var(--b);border-radius:14px;padding:1.1rem;margin-bottom:1rem}
.inp{width:100%;padding:.65rem;background:#080c21;border:1px solid #6366f1;border-radius:8px;color:#fff;margin:.4rem 0 .7rem}
.btn{padding:.68rem 1.2rem;background:linear-gradient(90deg,#06b6d4,#8b5cf6,#ec4899);border:none;border-radius:8px;color:#fff;font-weight:700;cursor:pointer}
.ring{width:90px;height:90px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.rin{width:70px;height:70px;border-radius:50%;background:var(--c);display:flex;flex-direction:column;align-items:center;justify-content:center}
.dnt{width:145px;height:145px;border-radius:50%;background:conic-gradient(#ef4444 0 15%,#f97316 15% 40%,#eab308 40% 70%,#10b981 70% 100%);display:flex;align-items:center;justify-content:center;margin:1rem auto}
.din{width:92px;height:92px;border-radius:50%;background:var(--c);display:flex;align-items:center;justify-content:center;font-weight:bold}
.rw{display:flex;justify-content:space-between;padding:.55rem 0;border-bottom:1px solid var(--b);font-size:.82rem}
.qr{width:86px;height:86px;background:#fff;padding:6px;border-radius:8px;display:grid;grid-template-columns:repeat(4,1fr);gap:3px;flex-shrink:0}
@media(max-width:768px){.sh{flex-direction:column}.sd{width:100%}}
`;

export default function App() {
  const [auth, setAuth] = useState(true);
  const [tb, setTb] = useState('Dashboard');
  const [user, setUser] = useState('Sindhuja');
  const [em, setEm] = useState('sindhuja@vulnguard.io');
  const [pw, setPw] = useState('');
  const [u, setU] = useState('uakbank.in');
  const [sc, setSc] = useState(92);
  const [lu, setLu] = useState('uakbank.in');
  const [qr, setQr] = useState('');
  const [tl, setTl] = useState('OWASP ZAP + Nmap + Nikto');
  const [hs, setHs] = useState([{ id: 'SCN-101', u: 'uakbank.in', dt: '13 Dec 2026', s: '92%' }]);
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
    setHs([{ id: 'SCN-' + (101 + hs.length), u: t, dt: 'Just Now', s: ns + '%' }, ...hs]);
    setVl([{ id: vl.length + 1, n: 'Missing CSP Header', sv: 'Medium', st: 'Open', dt: '13-12-2026' }, ...vl]);
    setTb('Dashboard');
  };
  if (!auth) return (<><style>{css}</style><div className="lw"><form className="lc" onSubmit={e => { e.preventDefault(); setAuth(true); setTb('Dashboard'); }}>
    <h2 style={{ color: '#c084fc', textAlign: 'center', marginBottom: '.4rem' }}>VulnGuard Pro</h2>
    <label style={{ fontSize: '.8rem' }}>Analyst Name</label><input className="inp" value={user} onChange={e => setUser(e.target.value)} required />
    <label style={{ fontSize: '.8rem' }}>Email</label><input className="inp" type="email" value={em} onChange={e => setEm(e.target.value)} required />
    <label style={{ fontSize: '.8rem' }}>Password</label><input className="inp" type="password" value={pw} onChange={e => setPw(e.target.value)} required />
    <button className="btn" style={{ width: '100%' }}>Access Security Portal</button>
  </form></div></>);
  return (<><style>{css}</style><div className="sh">
    <aside className="sd">
      <div>
        <div style={{ textAlign: 'center', paddingBottom: '.7rem', borderBottom: '1px solid var(--b)', marginBottom: '.6rem' }}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2"><path d="M12 2L4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5l-8-3z"/><rect x="9" y="10" width="6" height="5" rx="1" fill="#a855f7"/></svg>
          <h3 style={{ color: '#c084fc' }}>VulnGuard</h3>
          <small style={{ color: '#94a3b8', fontSize: '.68rem' }}>Scan • Analyze • Secure</small>
        </div>
        {menus.map(m => (<button key={m} className={tb === m ? 'nv on' : 'nv'} style={m === 'Logout' ? { color: '#fb7185', fontWeight: '700' } : {}} onClick={() => m === 'Logout' ? setAuth(false) : setTb(m)}>{m}</button>))}
      </div>
      <div className="hk">
        <svg width="46" height="46" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#1e1b4b" stroke="#8b5cf6" strokeWidth="2"/><path d="M16 52c2-12 30-12 32 0" fill="#4f46e5"/><circle cx="32" cy="28" r="8" fill="#0f172a"/><rect x="27" y="26" width="10" height="3" fill="#38bdf8"/></svg>
        <div style={{ fontSize: '.7rem', color: '#e2e8f0' }}>Building a<br /><b style={{ color: '#38bdf8' }}>More Secure Tomorrow</b></div>
      </div>
    </aside>
    <main className="mn">
      <div className="top"><div><h4>Welcome back, {user}!</h4><small style={{ color: '#94a3b8' }}>Monitor. Detect. Protect.</small></div><span style={{ color: '#34d399', fontSize: '.78rem', fontWeight: '700' }}>● System Online</span></div>
      {tb === 'Dashboard' && <>
        <div className="bn">
          <div><h2>Vulnerability Management <span style={{ color: '#67e8f9' }}>Dashboard</span></h2><small>Identify and manage web vulnerabilities before they become threats.</small></div>
          <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><circle cx="12" cy="12" r="10"/><rect x="8" y="11" width="8" height="6" rx="1" fill="#38bdf8"/><path d="M9.5 11V8.5a2.5 2.5 0 015 0V11"/></svg>
        </div>
        <div className="g4">
          <div className="k1"><small>Total Vulnerabilities</small><h2>{124 + vl.length}</h2></div>
          <div className="k2"><small>Critical Threats</small><h2>12</h2></div>
          <div className="k3"><small>High Risk</small><h2>26</h2></div>
          <div className="k4"><small>Resolved</small><h2>75</h2></div>
        </div>
        <div className="g2">
          <div className="bx">
            <h4 style={{ marginBottom: '.6rem', color: '#38bdf8' }}>Scan QR Code & URL</h4>
            <div style={{ display: 'flex', gap: '.9rem', alignItems: 'center' }}>
              <div className="qr">{[1,0,1,1,0,1,0,1,1,1,0,0,1,0,1,1].map((c, i) => <div key={i} style={{ background: '#0f172a', opacity: c ? 1 : .15 }} />)}</div>
              <form onSubmit={e => { e.preventDefault(); runScan(u); }} style={{ flex: 1 }}><input className="inp" value={u} onChange={e => setU(e.target.value)} required /><button className="btn" style={{ width: '100%' }}>Scan Now</button></form>
            </div>
          </div>
          <div className="bx" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: '.8rem', lineHeight: '1.6' }}><h4 style={{ color: '#34d399' }}>Scan Successful!</h4>Target: {lu}<br />Date: 13 Dec 2026<br />Duration: 2.8 sec</div>
            <div className="ring" style={{ background: `conic-gradient(#10b981 ${sc}%, #1e293b 0)` }}><div className="rin"><b>{sc}%</b><span style={{ fontSize: '.58rem' }}>Score</span></div></div>
          </div>
        </div>
        <div className="g2">
          <div className="bx"><h4>Vulnerability Trends</h4><svg viewBox="0 0 300 90" style={{ width: '100%', height: '105px', marginTop: '.4rem' }}><polyline fill="none" stroke="#ec4899" strokeWidth="3" points="10,70 80,50 150,35 220,22 290,12" /><polyline fill="none" stroke="#06b6d4" strokeWidth="3" points="10,80 80,66 150,52 220,40 290,28" /></svg></div>
          Recent Vulnerabilities{vl.slice(0, 4).map(v => {v.n}<span style={{ color: '#c084fc' }}>{v.sv} ({v.st}))}

</>}
{tb === 'QR Scanner' && QR Code Scanner<input className="inp" type="file" accept="image/*" onChange={e => setQr(e.target.files?.[0]?.name || 'qr.png')} />{qr && <p style={{ color: '#34d399', marginBottom: '.8rem' }}>Loaded: {qr}}<button className="btn" onClick={() => runScan('qr-bank.in')}>Decode & Scan QR}
{tb === 'URL Scanner' && Deep URL Scanner<form onSubmit={e => { e.preventDefault(); runScan(u); }}><input className="inp" value={u} onChange={e => setU(e.target.value)} required />Start Full Scan}
{tb === 'Scan History' && Scan History{hs.map(h => {h.id} — {h.u} ({h.dt}){h.s})}}
{tb === 'Vulnerabilities' && All Vulnerabilities{vl.map(v => #{v.id} {v.n} ({v.dt}){v.sv} — {v.st})}}
{tb === 'Analytics' && <div className="bx" style={{ textAlign: 'center' }}>Risk Analytics{124 + vl.length} Issues<p style={{ color: '#94a3b8' }}>Critical 15% • High 25% • Medium 30% • Low 30%}
{tb === 'Reports' && Audit Reports<p style={{ margin: '.6rem 0 1rem' }}>Analyst: {user} | Target: {lu} | Score: {sc}%<button className="btn" onClick={() => alert('PDF Downloaded')}>Export PDF Report}
{tb === 'Settings' && Settings<input className="inp" value={user} onChange={e => setUser(e.target.value)} /><input className="inp" value={tl} onChange={e => setTl(e.target.value)} /><button className="btn" onClick={() => alert('Saved')}>Save}

</>);
}
