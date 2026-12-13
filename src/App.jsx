import React, { useState } from 'react';

const css = `
:root{--bg:#060918;--p:#0d122b;--c:#131a3a;--t:#fff;--b:rgba(139,92,246,.35)}
*{box-sizing:border-box;margin:0;padding:0;font-family:sans-serif}body{background:var(--bg);color:var(--t)}
.lw{display:flex;justify-content:center;align-items:center;min-height:100vh;background:radial-gradient(circle,#312e81,#060918);padding:1rem}
.lc{background:var(--p);padding:2rem;border-radius:16px;border:1px solid #8b5cf6;width:100%;max-width:380px}
.sh{display:flex;min-height:100vh}.sd{width:230px;background:linear-gradient(180deg,#0b1026,#1a1446);border-right:1px solid var(--b);padding:1rem .8rem;display:flex;flex-direction:column;justify-content:space-between}
.nv{display:block;width:100%;padding:.52rem .8rem;background:0 0;border:none;color:#cbd5e1;border-radius:8px;cursor:pointer;text-align:left;margin-bottom:.2rem;font-size:.84rem}
.nv.on{background:linear-gradient(90deg,#06b6d4,#8b5cf6,#ec4899);color:#fff;font-weight:700}
.hk{background:rgba(139,92,246,.18);border:1px solid var(--b);border-radius:12px;padding:.7rem;text-align:center;margin-top:.5rem;font-size:.72rem}
.mn{flex:1;padding:1.2rem;background:radial-gradient(circle at top right,#1e1b4b,#060918 65%)}
.top{display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;background:var(--p);padding:.7rem 1rem;border-radius:10px;border:1px solid var(--b)}
.bn{background:linear-gradient(120deg,#1d4ed8,#7c3aed,#db2777);border-radius:14px;padding:1.1rem 1.4rem;margin-bottom:1rem;display:flex;justify-content:space-between;align-items:center}
.g4{display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:.8rem;margin-bottom:1rem}
.k1{background:linear-gradient(135deg,#1e3a8a,#4f46e5);border-radius:12px;padding:.85rem}
.k2{background:linear-gradient(135deg,#7f1d1d,#e11d48);border-radius:12px;padding:.85rem}
.k3{background:linear-gradient(135deg,#7c2d12,#ea580c);border-radius:12px;padding:.85rem}
.k4{background:linear-gradient(135deg,#064e3b,#059669);border-radius:12px;padding:.85rem}
.g2{display:grid;grid-template-columns:repeat(auto-fit,minmax(275px,1fr));gap:1rem;margin-bottom:1rem}
.bx{background:var(--c);border:1px solid var(--b);border-radius:14px;padding:1rem;margin-bottom:1rem}
.inp{width:100%;padding:.65rem;background:#080c21;border:1px solid #6366f1;border-radius:8px;color:#fff;margin:.35rem 0 .7rem}
.btn{padding:.65rem 1.1rem;background:linear-gradient(90deg,#06b6d4,#8b5cf6,#ec4899);border:none;border-radius:8px;color:#fff;font-weight:700;cursor:pointer}
.obtn{width:100%;padding:.6rem;background:#1e293b;border:1px solid #475569;border-radius:8px;color:#fff;cursor:pointer;margin-top:.5rem;font-size:.82rem}
.ring{width:84px;height:84px;border-radius:50%;display:flex;align-items:center;justify-content:center}
.rin{width:64px;height:64px;border-radius:50%;background:var(--c);display:flex;flex-direction:column;align-items:center;justify-content:center}
.dnt{width:135px;height:135px;border-radius:50%;background:conic-gradient(#ef4444 0 15%,#f97316 15% 40%,#eab308 40% 70%,#10b981 70% 100%);display:flex;align-items:center;justify-content:center;margin:1rem auto}
.din{width:85px;height:85px;border-radius:50%;background:var(--c);display:flex;align-items:center;justify-content:center;font-weight:bold}
.rw{display:flex;justify-content:space-between;padding:.5rem 0;border-bottom:1px solid var(--b);font-size:.82rem}
.qr{width:80px;height:80px;background:#fff;padding:5px;border-radius:8px;display:grid;grid-template-columns:repeat(4,1fr);gap:2px}
@media(max-width:768px){.sh{flex-direction:column}.sd{width:100%}}
`;

export default function App() {
  const [auth, setAuth] = useState(false);
  const [mode, setMode] = useState('login');
  const [pg, setPg] = useState('Dashboard');
  const [accs, setAccs] = useState([{ name: 'Security Admin', email: 'admin@vulnguard.io', pass: 'admin123' }]);
  const [user, setUser] = useState('');
  const [nm, setNm] = useState('');
  const [em, setEm] = useState('');
  const [pw, setPw] = useState('');
  const [err, setErr] = useState('');
  const [u, setU] = useState('uakbank.in');
  const [sc, setSc] = useState(92);
  const [lu, setLu] = useState('uakbank.in');
  const [qr, setQr] = useState('');
  const [hs, setHs] = useState([{ id: 'SCN-101', u: 'uakbank.in', dt: '13 Dec 2026', s: '92%' }]);
  const [vl, setVl] = useState([
    { id: 1, n: 'SQL Injection', sv: 'Critical', st: 'Open', dt: '13-12-2026' },
    { id: 2, n: 'Cross-Site Scripting', sv: 'High', st: 'Open', dt: '12-12-2026' },
    { id: 3, n: 'Weak Password Policy', sv: 'Medium', st: 'Resolved', dt: '11-12-2026' },
    { id: 4, n: 'Outdated SSL Certificate', sv: 'Low', st: 'Resolved', dt: '10-12-2026' }
  ]);
  const menus = ['Dashboard', 'QR Scanner', 'URL Scanner', 'Scan History', 'Vulnerabilities', 'Analytics', 'Reports', 'Settings', 'Logout'];

  const handleAuth = (e) => {
    e.preventDefault();
    setErr('');
    if (mode === 'register') {
      if (accs.find(a => a.email === em)) return setErr('Email already registered');
      setAccs([...accs, { name: nm, email: em, pass: pw }]);
      setUser(nm); setAuth(true); setPg('Dashboard');
    } else {
      const f = accs.find(a => a.email === em && a.pass === pw);
      if (!f) return setErr('Invalid static credentials! Use admin@vulnguard.io / admin123');
      setUser(f.name); setAuth(true); setPg('Dashboard');
    }
  };

  const oauthLogin = (prov) => {
    setUser(prov + ' Analyst'); setEm(prov.toLowerCase() + '@oauth.io');
    setAuth(true); setPg('Dashboard');
  };

  const runScan = (t) => {
    const target = t || 'example.com';
    const ns = Math.floor(Math.random() * 12) + 86;
    setSc(ns); setLu(target);
    setHs([{ id: 'SCN-' + (101 + hs.length), u: target, dt: 'Just Now', s: ns + '%' }, ...hs]);
    setVl([{ id: vl.length + 1, n: 'Missing CSP Header', sv: 'Medium', st: 'Open', dt: '13-12-2026' }, ...vl]);
    setPg('Dashboard');
  };

  if (!auth) return (<><style>{css}</style><div className="lw"><form className="lc" onSubmit={handleAuth}>
    <div style={{ color: '#c084fc', textAlign: 'center', fontSize: '1.35rem', fontWeight: 'bold', marginBottom: '.3rem' }}>VulnGuard Pro</div>
    <p style={{ color: '#94a3b8', textAlign: 'center', fontSize: '.78rem', marginBottom: '1rem' }}>{mode === 'login' ? 'Sign In to Security Console' : 'Create Analyst Account'}</p>
    {err && <div style={{ background: 'rgba(239,68,68,.2)', color: '#fca5a5', padding: '.5rem', borderRadius: '6px', fontSize: '.76rem', marginBottom: '.7rem' }}>{err}</div>}
    {mode === 'register' && <input className="inp" placeholder="Full Name" value={nm} onChange={e => setNm(e.target.value)} required />}
    <input className="inp" type="email" placeholder="Email (admin@vulnguard.io)" value={em} onChange={e => setEm(e.target.value)} required />
    <input className="inp" type="password" placeholder="Password (admin123)" value={pw} onChange={e => setPw(e.target.value)} required />
    <button className="btn" style={{ width: '100%' }}>{mode === 'login' ? 'Login' : 'Register & Enter'}</button>
    <button type="button" className="obtn" onClick={() => oauthLogin('Google')}>Continue with Google OAuth</button>
    <button type="button" className="obtn" onClick={() => oauthLogin('GitHub')}>Continue with GitHub OAuth</button>
    <div style={{ textAlign: 'center', marginTop: '.9rem', fontSize: '.8rem', color: '#94a3b8', cursor: 'pointer' }} onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setErr(''); }}>
      {mode === 'login' ? 'New Analyst? Register Here' : 'Already registered? Login Here'}
    </div>
  </form></div></>);

  return (<><style>{css}</style><div className="sh">
    <aside className="sd">
      <div><div style={{ color: '#c084fc', textAlign: 'center', fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '.8rem' }}>VulnGuard</div>
        {menus.map(m => (<button key={m} className={pg === m ? 'nv on' : 'nv'} style={m === 'Logout' ? { color: '#fb7185', fontWeight: '700' } : {}} onClick={() => m === 'Logout' ? (setAuth(false), setPw('')) : setPg(m)}>{m}</button>))}
      </div>
      <div className="hk"><div style={{ fontSize: '1.5rem' }}>🕵️‍♂️</div>Building a<br /><b style={{ color: '#38bdf8' }}>More Secure Tomorrow</b></div>
    </aside>
    <main className="mn">
      <div className="top"><b>Welcome back, {user}!</b><span style={{ color: '#34d399', fontSize: '.78rem', fontWeight: '700' }}>● System Online</span></div>
      {pg === 'Dashboard' && <>
        <div className="bn"><div><div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Vulnerability Management <span style={{ color: '#67e8f9' }}>Dashboard</span></div><small>Identify and manage threats before impact.</small></div><span style={{ fontSize: '1.8rem' }}>🔐</span></div>
        <div className="g4">
          <div className="k1"><small>Total Vulnerabilities</small><h2>{124 + vl.length}</h2></div>
          <div className="k2"><small>Critical Threats</small><h2>12</h2></div>
          <div className="k3"><small>High Risk</small><h2>26</h2></div>
          <div className="k4"><small>Resolved</small><h2>75</h2></div>
        </div>
        <div className="g2">
          <div className="bx"><div style={{ color: '#38bdf8', fontWeight: 'bold', marginBottom: '.5rem' }}>Scan QR Code & URL</div>
            <div style={{ display: 'flex', gap: '.8rem', alignItems: 'center' }}>
              <div className="qr">{[1,0,1,1,0,1,0,1,1,1,0,0,1,0,1,1].map((c, i) => <div key={i} style={{ background: '#0f172a', opacity: c ? 1 : .15 }} />)}</div>
              <form onSubmit={e => { e.preventDefault(); runScan(u); }} style={{ flex: 1 }}><input className="inp" value={u} onChange={e => setU(e.target.value)} required /><button className="btn" style={{ width: '100%' }}>Scan Now</button></form>
            </div>
          </div>
          <div className="bx" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: '.8rem', lineHeight: '1.6' }}><b style={{ color: '#34d399' }}>Scan Successful!
Target: {lu}
Date: 13 Dec 2026
Duration: 2.8 sec
<div className="ring" style={{ background: conic-gradient(#10b981 ${sc}%, #1e293b 0) }}>{sc}%<span style={{ fontSize: '.58rem' }}>Score



Vulnerability Trends<svg viewBox="0 0 300 90" style={{ width: '100%', height: '95px' }}>
Recent Vulnerabilities{vl.slice(0, 4).map(v => {v.n}<span style={{ color: '#c084fc' }}>{v.sv} ({v.st}))}

</>}
{pg === 'QR Scanner' && QR Code Scanner<input className="inp" type="file" accept="image/*" onChange={e => setQr(e.target.files?.[0]?.name || 'qr.png')} />{qr && <p style={{ color: '#34d399', marginBottom: '.6rem' }}>Loaded: {qr}}<button className="btn" onClick={() => runScan('qr-bank.in')}>Scan QR URL}
{pg === 'URL Scanner' && Deep URL Scanner<form onSubmit={e => { e.preventDefault(); runScan(u); }}><input className="inp" value={u} onChange={e => setU(e.target.value)} required />Start Scan}
{pg === 'Scan History' && Scan History{hs.map(h => {h.id} — {h.u} ({h.dt}){h.s})}}
{pg === 'Vulnerabilities' && All Vulnerabilities{vl.map(v => #{v.id} {v.n} ({v.dt}){v.sv} — {v.st})}}
{pg === 'Analytics' && <div className="bx" style={{ textAlign: 'center' }}>Risk Analytics{124 + vl.length} Issues<p style={{ color: '#94a3b8' }}>Critical 15% • High 25% • Medium 30% • Low 30%}
{pg === 'Reports' && Audit Reports<p style={{ margin: '.5rem 0 1rem' }}>Analyst: {user} ({em}) | Target: {lu} | Score: {sc}%<button className="btn" onClick={() => alert('PDF Downloaded')}>Export PDF}
{pg === 'Settings' && Profile Settings<input className="inp" value={user} onChange={e => setUser(e.target.value)} /><button className="btn" onClick={() => alert('Saved')}>Save}

</>);
}
