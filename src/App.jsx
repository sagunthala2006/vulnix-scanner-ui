import React, { useState } from 'react';

const css = `
:root{--bg:#060918;--p:#0d122b;--c:#131a3a;--t:#fff;--b:rgba(139,92,246,.35)}
*{box-sizing:border-box;margin:0;padding:0;font-family:sans-serif}body{background:var(--bg);color:var(--t)}
.lw{display:flex;justify-content:center;align-items:center;min-height:100vh;background:radial-gradient(circle,#312e81,#060918);padding:1rem}
.lc{background:var(--p);padding:2rem;border-radius:16px;border:1px solid #8b5cf6;width:100%;max-width:350px}
.sh{display:flex;min-height:100vh}.sd{width:220px;background:#0b1026;border-right:1px solid var(--b);padding:1rem .8rem;display:flex;flex-direction:column}
.nv{display:block;width:100%;padding:.5rem .8rem;background:0 0;border:none;color:#cbd5e1;border-radius:8px;cursor:pointer;text-align:left;margin-bottom:.2rem}
.nv.on{background:linear-gradient(90deg,#06b6d4,#8b5cf6,#ec4899);color:#fff;font-weight:700}
.mn{flex:1;padding:1.2rem}.bx{background:var(--c);border:1px solid var(--b);border-radius:12px;padding:1rem;margin-bottom:1rem}
.inp{width:100%;padding:.6rem;background:#080c21;border:1px solid #6366f1;border-radius:8px;color:#fff;margin:.35rem 0 .7rem}
.btn{padding:.6rem 1rem;background:linear-gradient(90deg,#06b6d4,#8b5cf6,#ec4899);border:none;border-radius:8px;color:#fff;font-weight:700;cursor:pointer}
.ob{width:100%;padding:.5rem;background:#1e293b;border:1px solid #475569;border-radius:8px;color:#fff;cursor:pointer;margin-top:.4rem}
.g4{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:.8rem;margin-bottom:1rem}
.rw{display:flex;justify-content:space-between;padding:.5rem 0;border-bottom:1px solid var(--b);font-size:.82rem}
@media(max-width:768px){.sh{flex-direction:column}.sd{width:100%}}
`;

export default function App() {
  const [auth, setAuth] = useState(false);
  const [md, setMd] = useState('login');
  const [pg, setPg] = useState('Dashboard');
  const [accs, setAccs] = useState([{ name: 'Admin', email: 'admin@vulnguard.io', pass: 'admin123' }]);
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
  const [vl, setVl] = useState([{ id: 1, n: 'SQL Injection', sv: 'Critical', st: 'Open' }, { id: 2, n: 'XSS Attack', sv: 'High', st: 'Open' }]);
  const menus = ['Dashboard', 'QR Scanner', 'URL Scanner', 'Scan History', 'Vulnerabilities', 'Analytics', 'Reports', 'Settings', 'Logout'];

  const go = (e) => {
    e.preventDefault(); setErr('');
    if (md === 'reg') {
      setAccs([...accs, { name: nm, email: em, pass: pw }]); setUser(nm); setAuth(true);
    } else {
      const f = accs.find(a => a.email === em && a.pass === pw);
      if (!f) return setErr('Use admin@vulnguard.io / admin123');
      setUser(f.name); setAuth(true);
    }
  };

  const scan = (t) => {
    const ns = Math.floor(Math.random() * 12) + 86;
    setSc(ns); setLu(t || 'example.com');
    setHs([{ id: 'SCN-' + (101 + hs.length), u: t || 'example.com', dt: 'Now', s: ns + '%' }, ...hs]);
    setPg('Dashboard');
  };

  if (!auth) return (<><style>{css}</style><div className="lw"><form className="lc" onSubmit={go}>
    <b style={{ color: '#c084fc', fontSize: '1.3rem', display: 'block', textAlign: 'center', marginBottom: '.8rem' }}>VulnGuard {md === 'login' ? 'Login' : 'Register'}</b>
    {err && <div style={{ color: '#fca5a5', fontSize: '.78rem', marginBottom: '.5rem' }}>{err}</div>}
    {md === 'reg' && <input className="inp" placeholder="Full Name" value={nm} onChange={e => setNm(e.target.value)} required />}
    <input className="inp" type="email" placeholder="Email (admin@vulnguard.io)" value={em} onChange={e => setEm(e.target.value)} required />
    <input className="inp" type="password" placeholder="Password (admin123)" value={pw} onChange={e => setPw(e.target.value)} required />
    <button className="btn" style={{ width: '100%' }}>{md === 'login' ? 'Login' : 'Register'}</button>
    <button type="button" className="ob" onClick={() => { setUser('Google OAuth'); setAuth(true); }}>Google OAuth</button>
    <button type="button" className="ob" onClick={() => { setUser('GitHub OAuth'); setAuth(true); }}>GitHub OAuth</button>
    <div style={{ textAlign: 'center', marginTop: '.8rem', fontSize: '.8rem', color: '#38bdf8', cursor: 'pointer' }} onClick={() => setMd(md === 'login' ? 'reg' : 'login')}>{md === 'login' ? 'New User? Register' : 'Back to Login'}</div>
  </form></div></>);

  return (<><style>{css}</style><div className="sh">
    <aside className="sd">
      <b style={{ color: '#c084fc', textAlign: 'center', marginBottom: '.8rem' }}>VulnGuard</b>
      {menus.map(m => (<button key={m} className={pg === m ? 'nv on' : 'nv'} onClick={() => m === 'Logout' ? setAuth(false) : setPg(m)}>{m}</button>))}
    </aside>
    <main className="mn">
      <div className="bx" style={{ display: 'flex', justifyContent: 'space-between' }}><b>Welcome, {user}!</b><span style={{ color: '#34d399' }}>Online</span></div>
      {pg === 'Dashboard' && <>
        <div className="g4">
          <div className="bx" style={{ background: '#1e3a8a' }}><small>Total</small><h2>128</h2></div>
          <div className="bx" style={{ background: '#7f1d1d' }}><small>Critical</small><h2>12</h2></div>
          <div className="bx" style={{ background: '#7c2d12' }}><small>High Risk</small><h2>26</h2></div>
          <div className="bx" style={{ background: '#064e3b' }}><small>Resolved</small><h2>75</h2></div>
        </div>
        <div className="bx"><b>Quick URL Scan</b><form onSubmit={e => { e.preventDefault(); scan(u); }}><input className="inp" value={u} onChange={e => setU(e.target.value)} /><button className="btn">Scan Now</button></form></div>
        <div className="bx"><b>Latest Report:</b> {lu} — Score: <b>{sc}%</b></div>
      </>}
      {pg === 'QR Scanner' && <div className="bx"><b>QR Scanner</b><input className="inp" type="file" onChange={e => setQr(e.target.files?.[0]?.name || 'qr.png')} /><button className="btn" onClick={() => scan('qr-target.in')}>Scan QR ({qr})</button></div>}
      {pg === 'URL Scanner' && <div className="bx"><b>URL Scanner</b><form onSubmit={e => { e.preventDefault(); scan(u); }}><input className="inp" value={u} onChange={e => setU(e.target.value)} /><button className="btn">Start Scan</button></form></div>}
      {pg === 'Scan History' && <div className="bx"><b>History</b>{hs.map(h => <div key={h.id} className="rw"><span>{h.id} - {h.u}</span><b>{h.s}</b></div>)}</div>}
      {pg === 'Vulnerabilities' && <div className="bx"><b>Vulnerabilities</b>{vl.map(v => <div key={v.id} className="rw"><span>{v.n}</span><span>{v.sv} ({v.st})</span></div>)}</div>}
      {pg === 'Analytics' && <div className="bx"><b>Analytics</b><p style={{ marginTop: '.5rem' }}>Critical 15% | High 25% | Medium 30% | Low 30%</p></div>}
      {pg === 'Reports' && <div className="bx"><b>Reports</b><br /><button className="btn" style={{ marginTop: '.5rem' }} onClick={() => alert('PDF Downloaded')}>Export PDF</button></div>}
      {pg === 'Settings' && <div className="bx"><b>Settings</b><input className="inp" value={user} onChange={e => setUser(e.target.value)} /><button className="btn" onClick={() => alert('Saved')}>Save</button></div>}
    </main>
  </div></>);
}
