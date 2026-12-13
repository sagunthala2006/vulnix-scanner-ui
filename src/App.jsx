import React, { useState } from 'react';

const css = `
:root{--bg:#0b0e1f;--p:#13172e;--c:#191e3a;--t:#f8fafc;--m:#94a3b8;--b:rgba(255,255,255,.08)}
*{box-sizing:border-box;margin:0;padding:0;font-family:sans-serif}body{background:var(--bg);color:var(--t)}
.sh{display:flex;min-height:100vh}.sd{width:230px;background:var(--p);border-right:1px solid var(--b);padding:1.2rem .8rem;display:flex;flex-direction:column}
.nv{padding:.75rem .9rem;background:0 0;border:none;color:var(--m);border-radius:8px;cursor:pointer;text-align:left;margin-bottom:.3rem;font-size:.9rem}
.nv.on{background:linear-gradient(90deg,#6366f1,#8b5cf6);color:#fff;font-weight:600}
.mn{flex:1;padding:1.4rem}.top{display:flex;justify-content:space-between;align-items:center;margin-bottom:1.2rem}
.bn{background:linear-gradient(90deg,#1e1b4b,#312e81);border-radius:14px;padding:1.3rem;margin-bottom:1.2rem}
.g4{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:.9rem;margin-bottom:1.2rem}
.g2{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1rem;margin-bottom:1.2rem}
.bx{background:var(--c);border:1px solid var(--b);border-radius:12px;padding:1.2rem;margin-bottom:1rem}
.inp{width:100%;padding:.7rem;background:#0f1326;border:1px solid var(--b);border-radius:8px;color:#fff;margin:.5rem 0 .8rem}
.btn{padding:.7rem 1.2rem;background:linear-gradient(90deg,#6366f1,#8b5cf6);border:none;border-radius:8px;color:#fff;font-weight:600;cursor:pointer}
.ring{width:88px;height:88px;border-radius:50%;display:flex;align-items:center;justify-content:center}
.rin{width:68px;height:68px;border-radius:50%;background:var(--c);display:flex;flex-direction:column;align-items:center;justify-content:center}
.rw{display:flex;justify-content:space-between;padding:.65rem 0;border-bottom:1px solid var(--b);font-size:.85rem}
.qr{width:90px;height:90px;background:#fff;padding:6px;border-radius:8px;display:grid;grid-template-columns:repeat(4,1fr);gap:3px}
@media(max-width:768px){.sh{flex-direction:column}.sd{width:100%}}
`;

export default function App() {
  const [tb, setTb] = useState('Dashboard');
  const [u, setU] = useState('uakbank.in');
  const [sc, setSc] = useState(92);
  const [lu, setLu] = useState('uakbank.in');
  const [qr, setQr] = useState('');
  const [vl, setVl] = useState([
    { id: 1, n: 'SQL Injection', sv: 'Critical', st: 'Open', dt: '13-12-2026' },
    { id: 2, n: 'Cross-Site Scripting (XSS)', sv: 'High', st: 'Open', dt: '12-12-2026' },
    { id: 3, n: 'Weak Password Policy', sv: 'Medium', st: 'Resolved', dt: '11-12-2026' },
    { id: 4, n: 'Outdated SSL Certificate', sv: 'Low', st: 'Resolved', dt: '10-12-2026' }
  ]);

  const runScan = (target) => {
    setSc(Math.floor(Math.random() * 14) + 85);
    setLu(target || 'example.com');
    setVl([{ id: vl.length + 1, n: 'Missing CSP Header', sv: 'Medium', st: 'Open', dt: '13-12-2026' }, ...vl]);
    setTb('Dashboard');
  };

  return (
    <><style>{css}</style><div className="sh">
      <aside className="sd">
        <h3 style={{ color: '#a78bfa', marginBottom: '.2rem' }}>VulnGuard</h3>
        <small style={{ color: '#94a3b8', marginBottom: '1.2rem' }}>Scan • Analyze • Secure</small>
        {['Dashboard', 'Scan QR Code', 'Generate Report', 'Vulnerability Logs'].map(m => (
          <button key={m} className={tb === m ? 'nv on' : 'nv'} onClick={() => setTb(m)}>{m}</button>
        ))}
        <p style={{ marginTop: 'auto', fontSize: '.75rem', color: '#94a3b8' }}>Building a More Secure Tomorrow</p>
      </aside>
      <main className="mn">
        <div className="top"><h4>Welcome back, Sindhuja!</h4><span style={{ color: '#10b981', fontSize: '.8rem' }}>System Online</span></div>
        {tb === 'Dashboard' && <>
          <div className="bn"><h2>Vulnerability Management <span style={{ color: '#a78bfa' }}>Dashboard</span></h2><small style={{ color: '#cbd5e1' }}>Identify and manage vulnerabilities before they become threats.</small></div>
          <div className="g4">
            <div className="bx" style={{ borderColor: '#6366f1' }}><small>Total Vulnerabilities</small><h2>{124 + vl.length}</h2></div>
            <div className="bx" style={{ borderColor: '#ef4444' }}><small>Critical</small><h2 style={{ color: '#f87171' }}>12</h2></div>
            <div className="bx" style={{ borderColor: '#f97316' }}><small>High Risk</small><h2 style={{ color: '#fb923c' }}>26</h2></div>
            <div className="bx" style={{ borderColor: '#10b981' }}><small>Resolved</small><h2 style={{ color: '#34d399' }}>75</h2></div>
          </div>
          <div className="g2">
            <div className="bx">
              <h4>Quick URL Scanner</h4>
              <form onSubmit={e => { e.preventDefault(); runScan(u); }}><input className="inp" value={u} onChange={e => setU(e.target.value)} required /><button className="btn" style={{ width: '100%' }}>Scan Now</button></form>
            </div>
            <div className="bx" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div><h4 style={{ color: '#34d399' }}>Scan Successful!</h4><p style={{ fontSize: '.8rem', marginTop: '.4rem' }}>Target: {lu}<br />Date: 13 Dec 2026<br />Duration: 2.8 sec</p></div>
              <div className="ring" style={{ background: `conic-gradient(#10b981 ${sc}%, #262c52 0)` }}><div className="rin"><b>{sc}%</b><span style={{ fontSize: '.6rem' }}>Score</span></div></div>
            </div>
          </div>
          <div className="g2">
            <div className="bx"><h4>Vulnerability Trends</h4><svg viewBox="0 0 300 90" style={{ width: '100%', height: '110px', marginTop: '.5rem' }}><polyline fill="none" stroke="#6366f1" strokeWidth="3" points="10,70 80,50 150,35 220,25 290,15" /><polyline fill="none" stroke="#f97316" strokeWidth="3" points="10,78 80,68 150,58 220,45 290,38" /></svg></div>
            <div className="bx"><h4>Recent Vulnerabilities</h4>{vl.slice(0, 4).map(v => <div key={v.id} className="rw"><span>{v.n}</span><span style={{ color: '#a78bfa' }}>{v.sv} ({v.st})</span></div>)}</div>
          </div>
        </>}
        {tb === 'Scan QR Code' && <div className="bx">
          <h3>QR Code Security Scanner</h3>
          <p style={{ color: '#94a3b8', fontSize: '.85rem', margin: '.5rem 0 1rem' }}>Upload a QR code image to decode and scan the embedded URL.</p>
          <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'center', marginBottom: '1rem' }}>
            <div className="qr">{[1,0,1,1,0,1,0,1,1,1,0,0,1,0,1,1].map((c, i) => <div key={i} style={{ background: '#0f172a', opacity: c ? 1 : .15 }} />)}</div>
            <div style={{ flex: 1 }}><input className="inp" type="file" accept="image/*" onChange={e => setQr(e.target.files?.[0]?.name || 'qr-code.png')} />{qr && <p style={{ color: '#34d399', fontSize: '.85rem' }}>Selected: {qr}</p>}</div>
          </div>
          <button className="btn" onClick={() => run('qr-verified-target.in')}>Extract & Scan QR URL</button>
        </div>}
        {tb === 'Generate Report' && <div className="bx">
          <h3>Generate Audit Report</h3>
          <p style={{ color: '#94a3b8', fontSize: '.85rem', margin: '.5rem 0 1rem' }}>Latest Target: <b>{lu}</b> | Security Score: <b>{sc}%</b> | Total Issues: <b>{vl.length}</b></p>
          <button className="btn" onClick={() => alert('Downloading Security Audit PDF Report for ' + lu)}>Download PDF Report</button>
        </div>}
        {tb === 'Vulnerability Logs' && <div className="bx">
          <h3>Complete Vulnerability Logs</h3>
          {vl.map(v => <div key={v.id} className="rw"><span><b>#{v.id}</b> {v.n} ({v.dt})</span><span style={{ color: '#a78bfa' }}>{v.sv} — {v.st}</span></div>)}
        </div>}
      </main>
    </div></>
  );
}
