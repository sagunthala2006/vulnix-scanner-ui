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
.g4{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:.8rem;margin-bottom:1rem}
.g2{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1rem;margin-bottom:1rem}
.ring{width:80px;height:80px;border-radius:50%;display:flex;align-items:center;justify-content:center}
.rin{width:62px;height:62px;border-radius:50%;background:var(--c);display:flex;align-items:center;justify-content:center;font-weight:bold}
.dnt{width:135px;height:135px;border-radius:50%;background:conic-gradient(#ef4444 0 15%,#f97316 15% 40%,#eab308 40% 70%,#10b981 70% 100%);display:flex;align-items:center;justify-content:center;margin:1rem auto}
.din{width:85px;height:85px;border-radius:50%;background:var(--c);display:flex;align-items:center;justify-content:center;font-weight:bold}
.rw{display:flex;justify-content:space-between;padding:.5rem 0;border-bottom:1px solid var(--b);font-size:.82rem}
@media(max-width:768px){.sh{flex-direction:column}.sd{width:100%}}
`;

export default function App() {
  const [auth, setAuth] = useState(false);
  const [pg, setPg] = useState('Dashboard');
  const [fn, setFn] = useState('');
  const [un, setUn] = useState('');
  const [pw, setPw] = useState('');
  const [err, setErr] = useState('');
  const [url, setUrl] = useState('uakbank.in');
  const [sc, setSc] = useState(92);
  const [lu, setLu] = useState('uakbank.in');
  const [qr, setQr] = useState('');
  const [hs, setHs] = useState([{ id: 'SCN-101', u: 'uakbank.in', s: '92%' }]);
  const [vl, setVl] = useState([{ id: 1, n: 'SQL Injection', sv: 'Critical' }, { id: 2, n: 'XSS Attack', sv: 'High' }]);
  const menus = ['Dashboard', 'QR Scanner', 'URL Scanner', 'Scan History', 'Vulnerabilities', 'Analytics', 'Reports', 'Settings', 'Logout'];

  const go = (e) => {
    e.preventDefault();
    if (!fn.trim()) return setErr('Enter First Name');
    if (un.trim().length <= 8) return setErr('Username must be > 8 chars');
    if (pw.trim().length <= 8) return setErr('Password must be > 8 chars');
    setErr(''); setAuth(true); setPg('Dashboard');
  };

  const scan = (t) => {
    const ns = Math.floor(Math.random() * 12) + 86;
    setSc(ns); setLu(t || 'example.com');
    setHs([{ id: 'SCN-' + (101 + hs.length), u: t || 'example.com', s: ns + '%' }, ...hs]);
    setPg('Dashboard');
  };

  if (!auth) return (<><style>{css}</style><div className="lw"><form className="lc" onSubmit={go}>
    <b style={{ color: '#c084fc', fontSize: '1.3rem', display: 'block', textAlign: 'center', marginBottom: '.8rem' }}>VulnGuard Login</b>
    {err && <div style={{ color: '#fca5a5', fontSize: '.78rem', marginBottom: '.5rem', textAlign: 'center' }}>{err}</div>}
    <input className="inp" placeholder="First Name" value={fn} onChange={e => setFn(e.target.value)} required />
    <input className="inp" placeholder="Username (> 8 chars)" value={un} onChange={e => setUn(e.target.value)} required />
    <input className="inp" type="password" placeholder="Password (> 8 chars)" value={pw} onChange={e => setPw(e.target.value)} required />
    <button className="btn" style={{ width: '100%' }}>Login Now</button>
  </form></div></>);

  return (<><style>{css}</style><div className="sh">
    <aside className="sd">
      <b style={{ color: '#c084fc', textAlign: 'center', marginBottom: '.8rem' }}>VulnGuard</b>
      {menus.map(m => (<button key={m} className={pg === m ? 'nv on' : 'nv'} onClick={() => m === 'Logout' ? (setAuth(false), setFn(''), setUn(''), setPw('')) : setPg(m)}>{m}</button>))}
    </aside>
    <main className="mn">
      <div className="bx" style={{ display: 'flex', justifyContent: 'space-between' }}><b>Welcome back, {fn}!</b><span style={{ color: '#34d399' }}>Online</span></div>
      {pg === 'Dashboard' && <>
        <div className="g4">
          <div className="bx" style={{ background: '#1e3a8a' }}><small>Total</small><h2>128</h2></div>
          <div className="bx" style={{ background: '#7f1d1d' }}><small>Critical</small><h2>12</h2></div>
          <div className="bx" style={{ background: '#7c2d12' }}><small>High Risk</small><h2>26</h2></div>
          <div className="bx" style={{ background: '#064e3b' }}><small>Resolved</small><h2>75</h2></div>
        </div>
        <div className="g2">
          <div className="bx"><b>Quick URL Scan</b><form onSubmit={e => { e.preventDefault(); scan(url); }}><input className="inp" value={url} onChange={e => setUrl(e.target.value)} /><button className="btn">Scan Now</button></form></div>
          <div className="bx" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div><b style={{ color: '#34d399' }}>Scan Report</b><p style={{ fontSize: '.82rem', marginTop: '.4rem' }}>Target: {lu}</p></div>
            <div className="ring" style={{ background: `conic-gradient(#10b981 ${sc}%, #1e293b 0)` }}><div className="rin">{sc}%</div></div>
          </div>
        </div>
        <div className="g2">
          <div className="bx"><b>Vulnerability Trends</b><svg viewBox="0 0 300 80" style={{ width: '100%', height: '85px', marginTop: '.4rem' }}><polyline fill="none" stroke="#ec4899" strokeWidth="3" points="10,65 80,45 150,30 220,20 290,10" /><polyline fill="none" stroke="#06b6d4" strokeWidth="3" points="10,75 80,60 150,48 220,35 290,25" /></svg></div>
          <div className="bx"><b>Recent Issues</b>{vl.map(v => <div key={v.id} className="rw"><span>{v.n}</span><span style={{ color: '#c084fc' }}>{v.sv}</span></div>)}</div>
        </div>
      </>}
      {pg === 'QR Scanner' && <div className="bx"><b>QR Scanner</b><input className="inp" type="file" onChange={e => setQr(e.target.files?.[0]?.name || 'qr.png')} /><button className="btn" onClick={() => scan('qr-target.in')}>Scan QR ({qr})</button></div>}
      {pg === 'URL Scanner' && <div className="bx"><b>URL Scanner</b><form onSubmit={e => { e.preventDefault(); scan(url); }}><input className="inp" value={url} onChange={e => setUrl(e.target.value)} /><button className="btn">Start Scan</button></form></div>}
      {pg === 'Scan History' && <div className="bx"><b>History</b>{hs.map(h => <div key={h.id} className="rw"><span>{h.id} - {h.u}</span><b>{h.s}</b></div>)}</div>}
      {pg === 'Vulnerabilities' && <div className="bx"><b>Vulnerabilities</b>{vl.map(v => <div key={v.id} className="rw"><span>{v.n}</span><span>{v.sv}</span></div>)}</div>}
      {pg === 'Analytics' && <div className="bx" style={{ textAlign: 'center' }}><b>Risk Pie Chart</b><div className="dnt"><div className="din">128 Issues</div></div><p>Critical 15% | High 25% | Medium 30% | Low 30%</p></div>}
      {pg === 'Reports' && <div className="bx"><b>Reports</b><p style={{ margin: '.5rem 0' }}>Analyst: {fn} | Target: {lu}</p><button className="btn" onClick={() => alert('PDF Exported')}>Export PDF</button></div>}
      {pg === 'Settings' && <div className="bx"><b>Settings</b><input className="inp" value={fn} onChange={e => setFn(e.target.value)} /><button className="btn" onClick={() => alert('Saved')}>Save</button></div>}
    </main>
  </div></>);
}
