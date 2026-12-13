import React, { useState } from 'react';

const css = `
:root{--bg:#0b0e1f;--p:#13172e;--c:#191e3a;--t:#f8fafc;--m:#94a3b8;--b:rgba(255,255,255,.08)}
*{box-sizing:border-box;margin:0;padding:0;font-family:sans-serif}body{background:var(--bg);color:var(--t)}
.lw{display:flex;justify-content:center;align-items:center;min-height:100vh;padding:1rem}
.lc{background:var(--p);padding:2rem;border-radius:16px;border:1px solid var(--b);width:100%;max-width:360px}
.inp{width:100%;padding:.7rem;background:#0f1326;border:1px solid var(--b);border-radius:8px;color:#fff;margin:.4rem 0 1rem}
.btn{padding:.7rem 1.2rem;background:linear-gradient(90deg,#6366f1,#8b5cf6);border:none;border-radius:8px;color:#fff;font-weight:600;cursor:pointer}
.sh{display:flex;min-height:100vh}.sd{width:220px;background:var(--p);border-right:1px solid var(--b);padding:1.2rem .8rem;display:flex;flex-direction:column}
.nv{padding:.65rem .8rem;background:0 0;border:none;color:var(--m);border-radius:8px;cursor:pointer;text-align:left;margin-bottom:.2rem}
.nv.on{background:linear-gradient(90deg,#6366f1,#8b5cf6);color:#fff;font-weight:600}
.mn{flex:1;padding:1.5rem}.top{display:flex;justify-content:space-between;align-items:center;margin-bottom:1.2rem}
.bn{background:linear-gradient(90deg,#1e1b4b,#312e81);border-radius:14px;padding:1.3rem;margin-bottom:1.2rem;display:flex;justify-content:space-between;align-items:center}
.g4{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:.9rem;margin-bottom:1.2rem}
.g2{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1rem;margin-bottom:1.2rem}
.bx{background:var(--c);border:1px solid var(--b);border-radius:12px;padding:1.1rem;margin-bottom:1rem}
.ring{width:85px;height:85px;border-radius:50%;display:flex;align-items:center;justify-content:center}
.rin{width:66px;height:66px;border-radius:50%;background:var(--c);display:flex;flex-direction:column;align-items:center;justify-content:center}
.dnt{width:140px;height:140px;border-radius:50%;background:conic-gradient(#ef4444 0 15%,#f97316 15% 40%,#eab308 40% 70%,#10b981 70% 100%);display:flex;align-items:center;justify-content:center;margin:1rem auto}
.din{width:90px;height:90px;border-radius:50%;background:var(--c);display:flex;align-items:center;justify-content:center;font-weight:bold}
table{width:100%;border-collapse:collapse;font-size:.82rem;margin-top:.6rem}th,td{padding:.6rem .4rem;border-bottom:1px solid var(--b);text-align:left}
.tg{padding:.2rem .5rem;border-radius:5px;font-size:.7rem;font-weight:600}
.Critical,.Open{background:rgba(239,68,68,.2);color:#f87171}.High{background:rgba(249,115,22,.2);color:#fb923c}
.Medium{background:rgba(234,179,8,.2);color:#facc15}.Low{background:rgba(59,130,246,.2);color:#60a5fa}.Resolved{background:rgba(16,185,129,.2);color:#34d399}
@media(max-width:768px){.sh{flex-direction:column}.sd{width:100%}}
`;

export default function App() {
  const [ok, setOk] = useState(false);
  const [tb, setTb] = useState('Dashboard');
  const [em, setEm] = useState('');
  const [pw, setPw] = useState('');
  const [u, setU] = useState('');
  const [sc, setSc] = useState(92);
  const [lu, setLu] = useState('uakbank.in');
  const [qr, setQr] = useState('');
  const [hs, setHs] = useState([{ id: 'SCN-101', u: 'uakbank.in', d: '13-12-2026', s: '92%' }]);
  const [vl, setVl] = useState([
    { id: 1, n: 'SQL Injection', sv: 'Critical', st: 'Open', d: '13-12-2026' },
    { id: 2, n: 'Cross-Site Scripting', sv: 'High', st: 'Open', d: '12-12-2026' },
    { id: 3, n: 'Weak Password Policy', sv: 'Medium', st: 'Resolved', d: '11-12-2026' },
    { id: 4, n: 'Outdated SSL', sv: 'Low', st: 'Resolved', d: '10-12-2026' }
  ]);

  const run = (t) => {
    const target = t || 'example.com';
    const ns = Math.floor(Math.random() * 14) + 85;
    setSc(ns); setLu(target);
    setHs([{ id: 'SCN-' + (101 + hs.length), u: target, d: 'Today', s: ns + '%' }, ...hs]);
    setVl([{ id: vl.length + 1, n: 'Missing CSP Header', sv: 'Medium', st: 'Open', d: 'Today' }, ...vl]);
    setTb('Dashboard');
  };

  if (!ok) return (
    <><style>{css}</style><div className="lw"><form className="lc" onSubmit={e => { e.preventDefault(); setOk(true); }}>
      <h2 style={{ color: '#a78bfa', textAlign: 'center', marginBottom: '.4rem' }}>VulnGuard</h2>
      <p style={{ color: '#94a3b8', textAlign: 'center', fontSize: '.8rem', marginBottom: '1rem' }}>Scan • Analyze • Secure</p>
      <label style={{ fontSize: '.8rem' }}>Email</label><input className="inp" type="email" value={em} onChange={e => setEm(e.target.value)} required />
      <label style={{ fontSize: '.8rem' }}>Password</label><input className="inp" type="password" value={pw} onChange={e => setPw(e.target.value)} required />
      <button className="btn" style={{ width: '100%' }}>Access Security Portal</button>
    </form></div></>
  );

  return (
    <><style>{css}</style><div className="sh">
      <aside className="sd">
        <h3 style={{ color: '#a78bfa', marginBottom: '1rem' }}>VulnGuard</h3>
        {['Dashboard', 'QR Scanner', 'URL Scanner', 'Scan History', 'Vulnerabilities', 'Analytics', 'Reports'].map(m => (
          <button key={m} className={tb === m ? 'nv on' : 'nv'} onClick={() => setTb(m)}>{m}</button>
        ))}
        <button className="nv" style={{ color: '#f87171', marginTop: 'auto' }} onClick={() => setOk(false)}>Logout</button>
      </aside>
      <main className="mn">
        <div className="top"><h4>Welcome back, Analyst!</h4><span style={{ color: '#10b981', fontSize: '.8rem' }}>System Online</span></div>
        {tb === 'Dashboard' && <>
          <div className="bn"><div><h3>Vulnerability Management <span style={{ color: '#a78bfa' }}>Dashboard</span></h3><small style={{ color: '#cbd5e1' }}>Identify and manage vulnerabilities before they become threats.</small></div></div>
          <div className="g4">
            <div className="bx"><small style={{ color: '#94a3b8' }}>Total Vulnerabilities</small><h2>{124 + vl.length}</h2></div>
            <div className="bx"><small style={{ color: '#94a3b8' }}>Critical</small><h2 style={{ color: '#f87171' }}>12</h2></div>
            <div className="bx"><small style={{ color: '#94a3b8' }}>High Risk</small><h2 style={{ color: '#fb923c' }}>26</h2></div>
            <div className="bx"><small style={{ color: '#94a3b8' }}>Resolved</small><h2 style={{ color: '#34d399' }}>75</h2></div>
          </div>
          <div className="g2">
            <div className="bx"><h4>Scan URL / QR Target</h4><form onSubmit={e => { e.preventDefault(); run(u); }}><input className="inp" placeholder="Enter target domain" value={u} onChange={e => setU(e.target.value)} required /><button className="btn" style={{ width: '100%' }}>Scan Now</button></form></div>
            <div className="bx" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div><h4 style={{ color: '#34d399' }}>Scan Successful!</h4><p style={{ fontSize: '.8rem', marginTop: '.4rem' }}>Target: {lu}<br />Duration: 2.8 sec</p></div>
              <div className="ring" style={{ background: `conic-gradient(#10b981 ${sc}%, #262c52 0)` }}><div className="rin"><b>{sc}%</b><span style={{ fontSize: '.6rem' }}>Score</span></div></div>
            </div>
          </div>
          <div className="g2">
            <div className="bx"><h4>Vulnerability Trends</h4><svg viewBox="0 0 300 90" style={{ width: '100%', height: '110px', marginTop: '.5rem' }}><polyline fill="none" stroke="#6366f1" strokeWidth="3" points="10,70 80,50 150,35 220,25 290,15" /><polyline fill="none" stroke="#f97316" strokeWidth="3" points="10,78 80,68 150,58 220,45 290,38" /></svg></div>
            <div className="bx"><h4>Recent Vulnerabilities</h4><table><thead><tr><th>Issue</th><th>Severity</th><th>Status</th></tr></thead><tbody>{vl.slice(0, 4).map(v => <tr key={v.id}><td>{v.n}</td><td><span className={`tg ${v.sv}`}>{v.sv}</span></td><td><span className={`tg ${v.st}`}>{v.st}</span></td></tr>)}</tbody></table></div>
          </div>
        </>}
        {tb === 'QR Scanner' && <div className="bx"><h3>QR Code Scanner</h3><input className="inp" type="file" accept="image/*" onChange={e => setQr(e.target.files?.[0]?.name || 'qr.png')} />{qr && <p style={{ color: '#34d399', marginBottom: '.8rem' }}>Loaded: {qr}</p>}<button className="btn" onClick={() => run('qr-scanned-site.in')}>Extract & Scan QR</button></div>}
        {tb === 'URL Scanner' && <div className="bx"><h3>Deep URL Scanner</h3><form onSubmit={e => { e.preventDefault(); run(u); }}><input className="inp" placeholder="Enter target domain" value={u} onChange={e => setU(e.target.value)} required /><button className="btn">Launch Full Scan</button></form></div>}
        {tb === 'Scan History' && <div className="bx"><h3>Scan History</h3><table><thead><tr><th>ID</th><th>Target</th><th>Date</th><th>Score</th></tr></thead><tbody>{hs.map(h => <tr key={h.id}><td>{h.id}</td><td>{h.u}</td><td>{h.d}</td><td>{h.s}</td></tr>)}</tbody></table></div>}
        {tb === 'Vulnerabilities' && <div className="bx"><h3>All Vulnerabilities</h3><table><thead><tr><th>#</th><th>Name</th><th>Severity</th><th>Status</th><th>Date</th></tr></thead><tbody>{vl.map(v => <tr key={v.id}><td>{v.id}</td><td>{v.n}</td><td><span className={`tg ${v.sv}`}>{v.sv}</span></td><td><span className={`tg ${v.st}`}>{v.st}</span></td><td>{v.d}</td></tr>)}</tbody></table></div>}
        {tb === 'Analytics' && <div className="bx" style={{ textAlign: 'center' }}><h3>Security Analytics</h3><div className="dnt"><div className="din">128 Issues</div></div><p style={{ fontSize: '.85rem', color: '#94a3b8' }}>Critical 15% • High 25% • Medium 30% • Low 30%</p></div>}
        {tb === 'Reports' && <div className="bx"><h3>Reports</h3><button className="btn" onClick={() => alert('PDF Downloaded')}>Generate PDF</button></div>}
      </main>
    </div></>
  );
}
