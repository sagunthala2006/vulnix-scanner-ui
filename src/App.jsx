import React, { useState } from 'react';

const css = `
:root{--bg:#040d12;--p:#081820;--c:#0d232e;--t:#f8fafc;--m:#94a3b8;--b:rgba(45,212,191,.18)}
*{box-sizing:border-box;margin:0;padding:0;font-family:'Segoe UI',sans-serif}body{background:var(--bg);color:var(--t)}
.lw{display:flex;justify-content:center;align-items:center;min-height:100vh;background:radial-gradient(circle at top,#115e59,#040d12 70%);padding:1rem}
.lc{background:var(--p);padding:2.2rem;border-radius:18px;border:1px solid #14b8a6;width:100%;max-width:390px;box-shadow:0 0 35px rgba(20,184,166,.25)}
.sh{display:flex;min-height:100vh}.sd{width:245px;background:linear-gradient(180deg,#06141b,#0f2936);border-right:1px solid var(--b);padding:1.2rem .85rem;display:flex;flex-direction:column}
.br{padding-bottom:.9rem;border-bottom:1px solid var(--b);margin-bottom:.8rem;text-align:center}
.nv{padding:.6rem .9rem;background:0 0;border:none;color:#cbd5e1;border-radius:10px;cursor:pointer;text-align:left;margin-bottom:.25rem;font-size:.86rem;transition:.2s}
.nv:hover{background:rgba(20,184,166,.18);color:#fff;transform:translateX(3px)}
.nv.on{background:linear-gradient(90deg,#0d9488,#0284c7,#f59e0b);color:#fff;font-weight:700;box-shadow:0 4px 15px rgba(13,148,136,.45)}
.mn{flex:1;padding:1.4rem 1.8rem;background:radial-gradient(circle at top right,#0f2936,#040d12 65%)}
.top{display:flex;justify-content:space-between;align-items:center;margin-bottom:1.1rem;flex-wrap:wrap;gap:.5rem}
.onl{background:linear-gradient(90deg,#059669,#10b981);color:#fff;padding:.3rem .85rem;border-radius:20px;font-size:.76rem;font-weight:600}
.bn{background:linear-gradient(120deg,#0f766e,#0369a1,#d97706);border-radius:16px;padding:1.4rem;margin-bottom:1.2rem;box-shadow:0 10px 30px rgba(3,105,161,.35)}
.g4{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:.9rem;margin-bottom:1.2rem}
.k1{background:linear-gradient(135deg,#0d9488,#0284c7);border-radius:14px;padding:1rem}
.k2{background:linear-gradient(135deg,#be123c,#e11d48);border-radius:14px;padding:1rem}
.k3{background:linear-gradient(135deg,#d97706,#f59e0b);border-radius:14px;padding:1rem;color:#000}
.k4{background:linear-gradient(135deg,#059669,#34d399);border-radius:14px;padding:1rem;color:#000}
.g2{display:grid;grid-template-columns:repeat(auto-fit,minmax(285px,1fr));gap:1.1rem;margin-bottom:1.2rem}
.bx{background:var(--c);border:1px solid var(--b);border-radius:16px;padding:1.2rem;margin-bottom:1rem;box-shadow:0 8px 24px rgba(0,0,0,.4)}
.inp{width:100%;padding:.7rem;background:#051016;border:1px solid #14b8a6;border-radius:9px;color:#fff;margin:.4rem 0 .8rem;outline:none}
.btn{padding:.72rem 1.2rem;background:linear-gradient(90deg,#14b8a6,#0ea5e9,#f59e0b);border:none;border-radius:9px;color:#fff;font-weight:700;cursor:pointer}
.ring{width:92px;height:92px;border-radius:50%;display:flex;align-items:center;justify-content:center}
.rin{width:72px;height:72px;border-radius:50%;background:var(--c);display:flex;flex-direction:column;align-items:center;justify-content:center}
.dnt{width:150px;height:150px;border-radius:50%;background:conic-gradient(#e11d48 0 15%,#f59e0b 15% 40%,#0ea5e9 40% 70%,#10b981 70% 100%);display:flex;align-items:center;justify-content:center;margin:1rem auto}
.din{width:96px;height:96px;border-radius:50%;background:var(--c);display:flex;align-items:center;justify-content:center;font-weight:bold}
.rw{display:flex;justify-content:space-between;align-items:center;padding:.65rem 0;border-bottom:1px solid var(--b);font-size:.84rem}
.tg{padding:.22rem .6rem;border-radius:6px;font-size:.72rem;font-weight:700}
.Critical{background:#e11d48;color:#fff}.High{background:#f59e0b;color:#000}.Medium{background:#0ea5e9;color:#000}.Low{background:#10b981;color:#000}
.qr{width:88px;height:88px;background:#fff;padding:6px;border-radius:9px;display:grid;grid-template-columns:repeat(4,1fr);gap:3px}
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
  const [tl, setTl] = useState('OWASP ZAP + Nmap + Nikto + SSL Labs');
  const [hs, setHs] = useState([
    { id: 'SCN-102', u: 'uakbank.in', dt: '13-12-2026 06:00 PM', s: '94%' },
    { id: 'SCN-101', u: 'https://vulnweb.com', dt: '12-12-2026 11:30 AM', s: '68%' }
  ]);
  const [vl, setVl] = useState([
    { id: 1, n: 'SQL Injection (Auth Bypass)', sv: 'Critical', st: 'Open', dt: '13-12-2026' },
    { id: 2, n: 'Stored Cross-Site Scripting', sv: 'High', st: 'Open', dt: '12-12-2026' },
    { id: 3, n: 'Missing HSTS & CSP Headers', sv: 'Medium', st: 'Resolved', dt: '11-12-2026' },
    { id: 4, n: 'Weak TLS 1.1 Cipher Suite', sv: 'Low', st: 'Resolved', dt: '10-12-2026' }
  ]);

  const menus = ['Dashboard', 'QR Scanner', 'URL Scanner', 'Scan History', 'Vulnerabilities', 'Analytics', 'Reports', 'Settings', 'Logout'];

  const runScan = (target) => {
    const t = target || 'example.com';
    const ns = Math.floor(Math.random() * 12) + 86;
    setSc(ns); setLu(t);
    setHs([{ id: 'SCN-' + (101 + hs.length), u: t, dt: 'Just Now', s: ns + '%' }, ...hs]);
    setVl([{ id: vl.length + 1, n: 'Unencrypted Cookie Flag', sv: 'Medium', st: 'Open', dt: '13-12-2026' }, ...vl]);
    setTb('Dashboard');
  };

  if (!auth) return (
    <><style>{css}</style><div className="lw"><form className="lc" onSubmit={e => { e.preventDefault(); setUser(em.split('@')[0] || 'Analyst'); setAuth(true); setTb('Dashboard'); }}>
      <h2 style={{ color: '#2dd4bf', textAlign: 'center', marginBottom: '.3rem' }}>VulnGuard Cyber Suite</h2>
      <p style={{ color: '#94a3b8', textAlign: 'center', fontSize: '.82rem', marginBottom: '1.2rem' }}>Enterprise Threat Intelligence & Scanner</p>
      <label style={{ fontSize: '.8rem' }}>Analyst Name</label><input className="inp" value={user} onChange={e => setUser(e.target.value)} required />
      <label style={{ fontSize: '.8rem' }}>Security Email</label><input className="inp" type="email" value={em} onChange={e => setEm(e.target.value)} required />
      <label style={{ fontSize: '.8rem' }}>Access Key / Password</label><input className="inp" type="password" placeholder="Enter security key" value={pw} onChange={e => setPw(e.target.value)} required />
      <button className="btn" style={{ width: '100%' }}>Authenticate & Enter Console</button>
    </form></div></>
  );

  return (
    <><style>{css}</style><div className="sh">
      <aside className="sd">
        <div className="br"><h2 style={{ background: 'linear-gradient(90deg,#2dd4bf,#38bdf8,#fbbf24)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>VulnGuard</h2><small style={{ color: '#5eead4' }}>Scan • Analyze • Secure</small></div>
        {menus.map(m => (
          <button key={m} className={tb === m ? 'nv on' : 'nv'} style={m === 'Logout' ? { color: '#fb7185', fontWeight: '700' } : {}} onClick={() => m === 'Logout' ? setAuth(false) : setTb(m)}>{m}</button>
        ))}
        <div style={{ marginTop: 'auto', padding: '.7rem', background: 'rgba(20,184,166,.1)', borderRadius: '10px', fontSize: '.74rem', color: '#99f6e4' }}>
          Active Session: {user}<br />Role: Security Analyst
        </div>
      </aside>
      <main className="mn">
        <div className="top"><div><h4>Welcome back, {user}!</h4><small style={{ color: '#94a3b8' }}>Session ID: VG-9942 • Chennai Node</small></div><span className="onl">● Engine Online (TLS 1.3)</span></div>
        {tb === 'Dashboard' && <>
          <div className="bn"><h2>Cyber Threat & Vulnerability Command Center</h2><small>Real-time web application auditing, port inspection & automated risk scoring.</small></div>
          <div className="g4">
            <div className="k1"><small>Total Vulnerabilities</small><h2>{124 + vl.length}</h2><small>+14% this week</small></div>
            <div className="k2"><small>Critical Threats</small><h2>12</h2><small>Immediate fix</small></div>
            <div className="k3"><small>High Risk Issues</small><h2>26</h2><small>Under review</small></div>
            <div className="k4"><small>Patched & Resolved</small><h2>75</h2><small>98.2% SLA</small></div>
          </div>
          <div className="g2">
            <div className="bx"><h4>Quick Target Audit</h4><form onSubmit={e => { e.preventDefault(); runScan(u); }}><input className="inp" value={u} onChange={e => setU(e.target.value)} required /><button className="btn" style={{ width: '100%' }}>Execute Deep Scan</button></form></div>
            <div className="bx" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div><h4 style={{ color: '#2dd4bf' }}>Audit Completed!</h4><p style={{ fontSize: '.82rem', marginTop: '.4rem' }}>Target: {lu}<br />Modules: {tl}<br />Firewall: WAF Active • Latency: 2.1s</p></div>
              <div className="ring" style={{ background: `conic-gradient(#14b8a6 ${sc}%, #1e293b 0)` }}><div className="rin"><b>{sc}%</b><span style={{ fontSize: '.6rem' }}>Trust Score</span></div></div>
            </div>
          </div>
          <div className="g2">
            <div className="bx"><h4>Threat Detection Velocity</h4><svg viewBox="0 0 300 90" style={{ width: '100%', height: '110px', marginTop: '.5rem' }}><polyline fill="none" stroke="#14b8a6" strokeWidth="3.5" points="10,72 80,50 150,35 220,22 290,12" /><polyline fill="none" stroke="#f59e0b" strokeWidth="3.5" points="10,80 80,66 150,52 220,40 290,28" /></svg></div>
            <div className="bx"><h4>Live Vulnerability Feed</h4>{vl.slice(0, 4).map(v => <div key={v.id} className="rw"><span>{v.n}</span><span className={`tg ${v.sv}`}>{v.sv}</span></div>)}</div>
          </div>
