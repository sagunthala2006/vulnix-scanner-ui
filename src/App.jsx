import React, { useState } from 'react';

const css = `
:root{--bg:#060918;--p:#0d122b;--c:#131a3a;--t:#ffffff;--m:#94a3b8;--b:rgba(139,92,246,.28)}
*{box-sizing:border-box;margin:0;padding:0;font-family:'Segoe UI',sans-serif}body{background:var(--bg);color:var(--t)}
.lw{display:flex;justify-content:center;align-items:center;min-height:100vh;background:radial-gradient(circle at top,#312e81,#060918 70%);padding:1rem}
.lc{background:var(--p);padding:2.2rem;border-radius:18px;border:1px solid #8b5cf6;width:100%;max-width:400px;box-shadow:0 0 40px rgba(139,92,246,.35)}
.sh{display:flex;min-height:100vh}.sd{width:250px;background:linear-gradient(180deg,#0b1026,#1a1446);border-right:1px solid var(--b);padding:1rem .85rem;display:flex;flex-direction:column;justify-content:space-between}
.nv{display:flex;align-items:center;width:100%;padding:.58rem .85rem;background:0 0;border:none;color:#cbd5e1;border-radius:10px;cursor:pointer;text-align:left;margin-bottom:.2rem;font-size:.85rem;transition:.2s}
.nv:hover{background:rgba(236,72,153,.2);color:#fff;transform:translateX(3px)}
.nv.on{background:linear-gradient(90deg,#06b6d4,#8b5cf6,#ec4899);color:#fff;font-weight:700;box-shadow:0 4px 15px rgba(236,72,153,.4)}
.hk{background:linear-gradient(135deg,rgba(99,102,241,.2),rgba(236,72,153,.15));border:1px solid var(--b);border-radius:14px;padding:.85rem;text-align:center;margin-top:.6rem}
.mn{flex:1;padding:1.2rem 1.6rem;background:radial-gradient(circle at top right,#1e1b4b,#060918 65%);overflow-y:auto}
.top{display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;background:var(--p);padding:.75rem 1.2rem;border-radius:12px;border:1px solid var(--b)}
.onl{background:linear-gradient(90deg,#059669,#10b981);color:#fff;padding:.28rem .8rem;border-radius:20px;font-size:.75rem;font-weight:700}
.bn{background:linear-gradient(120deg,#1d4ed8,#7c3aed,#db2777);border-radius:16px;padding:1.2rem 1.6rem;margin-bottom:1.1rem;display:flex;justify-content:space-between;align-items:center;box-shadow:0 10px 30px rgba(124,58,237,.4)}
.g4{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:.85rem;margin-bottom:1.1rem}
.k1{background:linear-gradient(135deg,#1e3a8a,#4f46e5);border:1px solid #60a5fa;border-radius:14px;padding:.95rem}
.k2{background:linear-gradient(135deg,#7f1d1d,#e11d48);border:1px solid #fb7185;border-radius:14px;padding:.95rem}
.k3{background:linear-gradient(135deg,#7c2d12,#ea580c);border:1px solid #fbbf24;border-radius:14px;padding:.95rem}
.k4{background:linear-gradient(135deg,#064e3b,#059669);border:1px solid #34d399;border-radius:14px;padding:.95rem}
.g2{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:1rem;margin-bottom:1.1rem}
.bx{background:var(--c);border:1px solid var(--b);border-radius:16px;padding:1.15rem;box-shadow:0 8px 24px rgba(0,0,0,.4);margin-bottom:1rem}
.inp{width:100%;padding:.65rem .85rem;background:#080c21;border:1px solid #6366f1;border-radius:9px;color:#fff;margin:.4rem 0 .75rem;outline:none}
.btn{padding:.68rem 1.2rem;background:linear-gradient(90deg,#06b6d4,#8b5cf6,#ec4899);border:none;border-radius:9px;color:#fff;font-weight:700;cursor:pointer;box-shadow:0 4px 15px rgba(139,92,246,.4)}
.ring{width:94px;height:94px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.rin{width:74px;height:74px;border-radius:50%;background:var(--c);display:flex;flex-direction:column;align-items:center;justify-content:center}
.dnt{width:155px;height:155px;border-radius:50%;background:conic-gradient(#ef4444 0 15%,#f97316 15% 40%,#eab308 40% 70%,#10b981 70% 100%);display:flex;align-items:center;justify-content:center;margin:1rem auto}
.din{width:98px;height:98px;border-radius:50%;background:var(--c);display:flex;align-items:center;justify-content:center;font-weight:bold}
.rw{display:flex;justify-content:space-between;align-items:center;padding:.58rem 0;border-bottom:1px solid var(--b);font-size:.83rem}
.tg{padding:.2rem .55rem;border-radius:6px;font-size:.7rem;font-weight:700}
.Critical{background:#ef4444;color:#fff}.High{background:#f97316;color:#fff}.Medium{background:#eab308;color:#000}.Low{background:#06b6d4;color:#000}
.qr{width:90px;height:90px;background:#fff;padding:6px;border-radius:10px;display:grid;grid-template-columns:repeat(4,1fr);gap:3px;flex-shrink:0}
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
  const [tl, setTl] = useState('OWASP ZAP + Nmap + Nikto + SSL Labs');
  const [hs, setHs] = useState([
    { id: 'SCN-102', u: 'uakbank.in', dt: '13 Dec 2026, 03:15 PM', s: '92%' },
    { id: 'SCN-101', u: 'vulnweb.com', dt: '12 Dec 2026, 11:20 AM', s: '74%' }
  ]);
  const [vl, setVl] = useState([
    { id: 1, n: 'SQL Injection', sv: 'Critical', st: 'Open', dt: '13-12-2026' },
    { id: 2, n: 'Cross-Site Scripting (XSS)', sv: 'High', st: 'Open', dt: '12-12-2026' },
    { id: 3, n: 'Weak Password Policy', sv: 'Medium', st: 'Resolved', dt: '11-12-2026' },
    { id: 4, n: 'Outdated SSL Certificate', sv: 'Low', st: 'Resolved', dt: '10-12-2026' }
  ]);
  const menus = ['Dashboard', 'QR Scanner', 'URL Scanner', 'Scan History', 'Vulnerabilities', 'Analytics', 'Reports', 'Settings', 'Logout'];
  const runScan = (target) => {
    const t = target || 'example.com';
    const ns = Math.floor(Math.random() * 12) + 86;
    setSc(ns); setLu(t);
    setHs([{ id: 'SCN-' + (101 + hs.length), u: t, dt: 'Just Now', s: ns + '%' }, ...hs]);
    setVl([{ id: vl.length + 1, n: 'Missing CSP Security Header', sv: 'Medium', st: 'Open', dt: '13-12-2026' }, ...vl]);
    setTb('Dashboard');
  };
  if (!auth) return (<><style>{css}</style><div className="lw"><form className="lc" onSubmit={e => { e.preventDefault(); setAuth(true); setTb('Dashboard'); }}>
    <h2 style={{ color: '#c084fc', textAlign: 'center', marginBottom: '.3rem' }}>VulnGuard Pro</h2>
    <p style={{ color: '#94a3b8', textAlign: 'center', fontSize: '.8rem', marginBottom: '1.2rem' }}>Scan • Analyze • Secure</p>
    <label style={{ fontSize: '.8rem' }}>Analyst Name</label><input className="inp" value={user} onChange={e => setUser(e.target.value)} required />
    <label style={{ fontSize: '.8rem' }}>Email Address</label><input className="inp" type="email" value={em} onChange={e => setEm(e.target.value)} required />
    <label style={{ fontSize: '.8rem' }}>Security Password</label><input className="inp" type="password" placeholder="Enter password" value={pw} onChange={e => setPw(e.target.value)} required />
    <button className="btn" style={{ width: '100%' }}>Access Security Dashboard</button>
  </form></div></>);
  return (<><style>{css}</style><div className="sh">
    <aside className="sd">
      <div>
        <div style={{ textAlign: 'center', paddingBottom: '.8rem', borderBottom: '1px solid var(--b)', marginBottom: '.7rem' }}>
          <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2"><path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3z"/><rect x="9" y="10" width="6" height="5" rx="1" fill="#a855f7"/><path d="M10 10V8a2 2 0 114 0v2"/></svg>
          <h3 style={{ background: 'linear-gradient(90deg,#38bdf8,#c084fc,#f472b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>VulnGuard</h3>
          <small style={{ color: '#94a3b8', fontSize: '.7rem' }}>Scan • Analyze • Secure</small>
        </div>
        {menus.map(m => (<button key={m} className={tb === m ? 'nv on' : 'nv'} style={m === 'Logout' ? { color: '#fb7185', fontWeight: '700' } : {}} onClick={() => m === 'Logout' ? setAuth(false) : setTb(m)}>{m}</button>))}
      </div>
      <div className="hk">
        <svg width="54" height="54" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#1e1b4b" stroke="#8b5cf6" strokeWidth="2"/><path d="M16 52c2-12 30-12 32 0" fill="#4f46e5"/><path d="M20 26c0-9 24-9 24 0l2 12H18l2-12z" fill="#312e81"/><circle cx="32" cy="28" r="7" fill="#0f172a"/><rect x="27" y="26" width="10" height="3" rx="1.5" fill="#38bdf8"/></svg>
        <div style={{ fontSize: '.74rem', color: '#e2e8f0', marginTop: '.3rem' }}>Building a<br /><b style={{ color: '#38bdf8' }}>More Secure Tomorrow</b></div>
      </div>
    </aside>
    <main className="mn">
      <div className="top"><div><h4>Welcome back, {user}!</h4><small style={{ color: '#94a3b8' }}>Monitor. Detect. Protect. • Active Node: Chennai</small></div><span className="onl">● System Online</span></div>
      {tb === 'Dashboard' && <>
        <div className="bn">
          <div><h2>Vulnerability Management <span style={{ color: '#67e8f9' }}>Dashboard</span></h2><small style={{ color: '#f1f5f9' }}>Identify and manage web vulnerabilities before they become threats.</small></div>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><circle cx="12" cy="12" r="10" fill="rgba(255,255,255,.15)"/><rect x="8" y="11" width="8" height="6" rx="1.5" fill="#38bdf8"/><path d="M9.5 11V8.5a2.5 2.5 0 015 0V11"/></svg>
        </div>
        <div className="g4">
          <div className="k1"><small>Total Vulnerabilities</small><h2>{124 + vl.length}</h2></div>
          <div className="k2"><small>Critical Threats</small><h2>12</h2></div>
          <div className="k3"><small>High Risk</small><h2>26</h2></div>
          <div className="k4"><small>Resolved</small><h2>75</h2></div>
        </div>
        <div className="g2">
          <div className="bx">
            <h4 style={{ marginBottom: '.6rem', color: '#38bdf8' }}>Scan QR Code & Target URL</h4>
            Audit Reports & Export
Analyst: {user} ({em}) | Target: {lu} | Score: {sc}%
<button className="btn" onClick={() => alert('Generating Signed PDF Report for ' + lu)}>Download Executive PDF Report
}
{tb === 'Settings' && 
<h3 style={{ color: '#38bdf8', marginBottom: '.6rem' }}>Analyst Profile & Scanner Settings
Analyst Name
<input className="inp" value={user} onChange={e => setUser(e.target.value)} />
Email Address
<input className="inp" value={em} onChange={e => setEm(e.target.value)} />
Enabled Security Engines
<input className="inp" value={tl} onChange={e => setTl(e.target.value)} />
<button className="btn" onClick={() => alert('All Settings Saved Successfully!')}>Save Configuration
}

</>);
}
