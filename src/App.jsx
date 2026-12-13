import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Shield, LayoutDashboard, ScanLine, Globe, History, Bug, ChartNoAxesCombined,
  FileText, Settings, LogOut, Bell, Search, Menu, X, LockKeyhole, Activity,
  AlertTriangle, CheckCircle2, ShieldCheck, ArrowUpRight, Download, ExternalLink,
  QrCode, Link2, Clock3, Server, Fingerprint, Eye, ChevronDown, Zap, UserRound,
  RefreshCw, Filter, CircleHelp, Cpu, Radar, CircleDot, Plus, Trash2
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { Html5QrcodeScanner } from "html5-qrcode";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  BarChart, Bar, PieChart, Pie, Cell, Legend
} from "recharts";
import "./App.css";

const initialFindings = [
  { id:"VG-2041", title:"SQL Injection", asset:"portal.demo-company.com/login", severity:"Critical", status:"Open", date:"13 Dec 2026", detail:"A user input field may be vulnerable to unsanitized database queries.", fix:"Use parameterized queries and server-side input validation." },
  { id:"VG-2040", title:"Cross-Site Scripting (XSS)", asset:"app.demo-company.com/search", severity:"High", status:"Open", date:"12 Dec 2026", detail:"Untrusted content may be rendered without context-aware output encoding.", fix:"Encode output and apply a restrictive Content Security Policy." },
  { id:"VG-2039", title:"Missing HTTP Security Headers", asset:"docs.demo-company.com", severity:"Medium", status:"In Review", date:"11 Dec 2026", detail:"One or more recommended browser security headers are missing.", fix:"Review HSTS, CSP, X-Content-Type-Options and frame protections." },
  { id:"VG-2038", title:"Outdated TLS Configuration", asset:"api.demo-company.com", severity:"Low", status:"Resolved", date:"10 Dec 2026", detail:"The demo report flags a legacy TLS configuration for review.", fix:"Disable legacy protocol versions and prefer modern cipher suites." },
  { id:"VG-2037", title:"Weak Password Policy", asset:"portal.demo-company.com", severity:"Medium", status:"Resolved", date:"09 Dec 2026", detail:"Password policy settings may not meet the organization's baseline.", fix:"Adopt strong password and multi-factor authentication policies." },
  { id:"VG-2036", title:"Exposed Debug Information", asset:"staging.demo-company.com", severity:"High", status:"Open", date:"08 Dec 2026", detail:"Diagnostic details should not be publicly exposed in production.", fix:"Disable debug output and restrict diagnostic endpoints." }
];

const trendData = [
  {month:"Aug",critical:18,high:36,medium:54,low:31},
  {month:"Sep",critical:22,high:44,medium:61,low:38},
  {month:"Oct",critical:16,high:52,medium:72,low:45},
  {month:"Nov",critical:12,high:48,medium:83,low:51},
  {month:"Dec",critical:9,high:41,medium:91,low:58}
];

const nav = [
  {label:"Dashboard", icon:LayoutDashboard},
  {label:"QR Scanner", icon:QrCode},
  {label:"URL Scanner", icon:Globe},
  {label:"Vulnerability Logs", icon:Bug},
  {label:"Analytics", icon:ChartNoAxesCombined},
  {label:"Reports", icon:FileText},
  {label:"Settings", icon:Settings}
];

function BrandMark({small=false}) {
  return <div className={`brand-mark ${small ? "small" : ""}`}><div className="brand-orbit"><Shield size={small?25:39} strokeWidth={1.7}/><LockKeyhole className="brand-lock" size={small?12:17}/></div></div>;
}
function Pill({children, tone="slate"}) { return <span className={`pill ${tone}`}>{children}</span>; }
function StatCard({title,value,change,icon:Icon,tone,caption}) {
  return <div className={`stat-card ${tone}`}><div className="stat-top"><span>{title}</span><span className="stat-icon"><Icon size={19}/></span></div><div className="stat-value">{value}</div><div className="stat-foot"><span className="positive">{change}</span><span>{caption}</span></div><div className="sparkline"><i/><i/><i/><i/><i/><i/><i/></div></div>;
}
function Panel({title,subtitle,action,children,className=""}) {
  return <section className={`panel ${className}`}><div className="panel-head"><div><h3>{title}</h3>{subtitle && <p>{subtitle}</p>}</div>{action}</div>{children}</section>;
}
function App() {
  const [page,setPage] = useState("Dashboard");
  const [sidebarOpen,setSidebarOpen] = useState(false);
  const [user,setUser] = useState("Sindhuja");
  const [loggedIn,setLoggedIn] = useState(true);
  const [url,setUrl] = useState("https://demo-company.com");
  const [lastUrl,setLastUrl] = useState("https://demo-company.com");
  const [score,setScore] = useState(92);
  const [scanning,setScanning] = useState(false);
  const [scanMessage,setScanMessage] = useState("Demo scan ready");
  const [findings,setFindings] = useState(initialFindings);
  const [filter,setFilter] = useState("All");
  const [query,setQuery] = useState("");
  const [qrText,setQrText] = useState("https://demo-company.com");
  const [showProfile,setShowProfile] = useState(false);
  const [toast,setToast] = useState("");
  const [settings,setSettings] = useState({notifications:true,weekly:true,twoFactor:true});

  const counts = useMemo(()=>({
    total:findings.length,
    critical:findings.filter(x=>x.severity==="Critical" && x.status!=="Resolved").length,
    high:findings.filter(x=>x.severity==="High" && x.status!=="Resolved").length,
    resolved:findings.filter(x=>x.status==="Resolved").length
  }),[findings]);

  const notify = (msg) => { setToast(msg); window.setTimeout(()=>setToast(""),2600); };
  const runDemoScan = (target) => {
    const clean = target.trim();
    if(!clean) return notify("Enter a URL to continue.");
    let parsed;
    try { parsed = new URL(clean.includes("://") ? clean : `https://${clean}`); }
    catch { return notify("Please enter a valid URL."); }
    if(!["http:","https:"].includes(parsed.protocol)) return notify("Only HTTP/HTTPS URLs are supported.");
    setScanning(true); setScanMessage("Running local demonstration workflow…");
    window.setTimeout(()=>{
      const newScore = 86 + Math.floor(Math.random()*12);
      setScore(newScore); setLastUrl(parsed.origin);
      setFindings(prev=>[{id:`VG-${2042+prev.length}`,title:"Demo security observation",asset:parsed.hostname,severity:"Medium",status:"Open",date:"Just now",detail:"Illustrative finding generated by the frontend demo. It is not the result of a real network scan.",fix:"Connect an authorized scanner backend to validate and remediate this observation."},...prev]);
      setScanning(false); setScanMessage("Demo workflow completed — no live testing performed.");
      notify("Demo scan completed. Results are illustrative.");
      setPage("Dashboard");
    },1300);
  };
  const exportCSV = () => {
    const rows=[["ID","Vulnerability","Asset","Severity","Status","Date"],...findings.map(v=>[v.id,v.title,v.asset,v.severity,v.status,v.date])];
    const csv=rows.map(r=>r.map(x=>`"${String(x).replaceAll('"','""')}"`).join(",")).join("\n");
    const blob=new Blob([csv],{type:"text/csv;charset=utf-8;"});
    const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download="vulnguard-vulnerability-report.csv"; a.click(); URL.revokeObjectURL(a.href);
    notify("CSV report exported.");
  };
  const filtered=findings.filter(v=>(filter==="All"||v.severity===filter||v.status===filter)&&(`${v.title} ${v.asset} ${v.id}`.toLowerCase().includes(query.toLowerCase())));
  const changeStatus=(id,status)=>setFindings(prev=>prev.map(v=>v.id===id?{...v,status}:v));

  if(!loggedIn) return <div className="login-screen"><div className="login-card"><BrandMark/><div className="eyebrow">VULNGUARD SECURITY PLATFORM</div><h1>Welcome back</h1><p>Sign in to your vulnerability command center.</p><label>Analyst name</label><input value={user} onChange={e=>setUser(e.target.value)} placeholder="Your name"/><label>Email address</label><input type="email" defaultValue="analyst@vulnguard.dev"/><label>Access password</label><input type="password" placeholder="Enter password"/><button className="primary full" onClick={()=>setLoggedIn(true)}> <LockKeyhole size={16}/> Sign in securely</button><small className="muted center">Demo interface · Authentication is not connected to a server.</small></div></div>;

  return <div className="app-shell">
    <aside className={`sidebar ${sidebarOpen?"open":""}`}>
      <div className="brand"><BrandMark/><div><b>Vuln<span>Guard</span></b><small>SCAN · ANALYZE · SECURE</small></div><button className="mobile-close" onClick={()=>setSidebarOpen(false)}><X/></button></div>
      <div className="workspace-label">WORKSPACE <span>● ACTIVE</span></div>
      <nav>{nav.map(item=><button key={item.label} className={`nav-item ${page===item.label?"active":""}`} onClick={()=>{setPage(item.label);setSidebarOpen(false)}}><item.icon size={18}/><span>{item.label}</span>{item.label==="Vulnerability Logs"&&<em>{counts.total}</em>}</button>)}</nav>
      <div className="sidebar-spacer"/>
      <div className="side-illustration"><div className="cyber-grid"/><div className="hood"><div className="hood-face"/></div><div className="laptop"><span>⌘</span></div><div className="side-ill-text"><b>Stay one step ahead.</b><small>Security is a continuous process.</small></div></div>
      <div className="side-status"><span className="status-dot"/> All systems operational</div>
      <button className="logout" onClick={()=>setLoggedIn(false)}><LogOut size={17}/> Sign out</button>
      <div className="sidebar-bottom"><ShieldCheck size={20}/><span>Building a more secure tomorrow</span></div>
    </aside>

    <main className="main-area">
      <header className="topbar">
        <div className="top-left"><button className="menu-toggle" onClick={()=>setSidebarOpen(!sidebarOpen)}><Menu/></button><div><div className="welcome">Welcome back, {user} <span className="wave">✦</span></div><small>Monitor. Detect. Protect.</small></div></div>
        <div className="top-actions"><span className="system-online"><i/> System Online</span><button className="icon-btn" onClick={()=>notify("You're all caught up.")}><Bell size={18}/><i/></button><button className="profile-btn" onClick={()=>setShowProfile(!showProfile)}><span className="avatar">S</span><span>{user}</span><ChevronDown size={14}/></button>{showProfile&&<div className="profile-menu"><b>{user}</b><small>Security Analyst</small><button onClick={()=>{setPage("Settings");setShowProfile(false)}}>Account settings</button><button onClick={()=>setLoggedIn(false)}>Sign out</button></div>}</div>
      </header>

      <div className="content">
        {page==="Dashboard" && <>
          <section className="hero-banner"><div className="hero-copy"><div className="eyebrow"><span className="live-pulse"/> SECURITY OVERVIEW / 2026</div><h1>Vulnerability Management <span>Dashboard</span></h1><p>Identify, prioritize and manage security risks before they become threats.</p><div className="hero-tags"><span><ShieldCheck size={14}/> Proactive defense</span><span><Radar size={14}/> Risk intelligence</span><span><Zap size={14}/> Faster response</span></div></div><div className="hero-art"><div className="hero-ring ring-a"/><div className="hero-ring ring-b"/><div className="hero-shield"><Shield size={112} strokeWidth={1.2}/><LockKeyhole size={43} className="hero-lock"/></div><div className="orbit-dot dot-a"/><div className="orbit-dot dot-b"/></div></section>

          <div className="stats-grid">
            <StatCard title="Total Vulnerabilities" value={counts.total+122} change="↑ 12.8%" caption="vs last month" icon={Bug} tone="purple"/>
            <StatCard title="Critical Threats" value={counts.critical+9} change="↓ 8.2%" caption="priority actions" icon={AlertTriangle} tone="red"/>
            <StatCard title="High Risk Issues" value={counts.high+21} change="↑ 4.5%" caption="under review" icon={Activity} tone="orange"/>
            <StatCard title="Resolved Issues" value={counts.resolved+73} change="↑ 18.4%" caption="successfully fixed" icon={CheckCircle2} tone="green"/>
          </div>

          <div className="dashboard-grid">
            <Panel title="Quick URL Assessment" subtitle="Start a demo assessment for an authorized target." action={<Pill tone="purple">QUICK ACTION</Pill>}>
              <form className="scan-form" onSubmit={e=>{e.preventDefault();runDemoScan(url)}}><div className="input-wrap"><Link2 size={17}/><input value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://your-authorized-domain.com"/></div><button className="primary" disabled={scanning}>{scanning?<RefreshCw className="spin" size={16}/>:<ScanLine size={16}/>} {scanning?"Processing…":"Start demo scan"}</button></form>
              <div className="scan-note"><span className="note-icon"><CircleHelp size={15}/></span><span>{scanMessage}</span></div>
              <div className="scan-modules"><span><CheckCircle2/> URL format check</span><span><CheckCircle2/> Demo risk workflow</span><span><CheckCircle2/> Report preview</span></div>
            </Panel>
            <Panel title="Latest Assessment" subtitle="Most recent activity" action={<button className="text-action" onClick={()=>setPage("Reports")}>View report <ArrowUpRight size={14}/></button>}>
              <div className="latest-row"><div className="success-icon"><ShieldCheck size={27}/></div><div><b>Assessment workflow complete</b><small>{lastUrl}</small><Pill tone="green">DEMO RESULT</Pill></div></div>
              <div className="latest-meta"><div><Globe/> <span>Target</span><b>{lastUrl.replace("https://","")}</b></div><div><Clock3/><span>Last activity</span><b>Just now</b></div><div><Server/><span>Mode</span><b>Frontend simulation</b></div></div>
              <div className="score-row"><div><small>Illustrative security score</small><strong>{score}<small>/100</small></strong><span className="score-good">Good security posture</span></div><div className="score-ring" style={{"--score":`${score}%`}}><div>{score}%</div></div></div>
            </Panel>
          </div>

          <div className="dashboard-grid lower-grid">
            <Panel title="Vulnerability Trends" subtitle="Illustrative findings by severity over time" action={<span className="chart-period">Last 5 months⌄</span>}>
              <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={trendData}><defs><linearGradient id="purpleFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#9b7bff" stopOpacity={.28}/><stop offset="100%" stopColor="#9b7bff" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="#29304c" strokeDasharray="3 5" vertical={false}/><XAxis dataKey="month" stroke="#7e89a9" tickLine={false} axisLine={false}/><YAxis stroke="#7e89a9" tickLine={false} axisLine={false}/><Tooltip contentStyle={{background:"#11172e",border:"1px solid #393c67",borderRadius:10,color:"#fff"}}/><Area type="monotone" dataKey="medium" stroke="#9b7bff" fill="url(#purpleFill)" strokeWidth={2.5}/><Area type="monotone" dataKey="high" stroke="#ff9f43" fill="none" strokeWidth={2}/><Area type="monotone" dataKey="critical" stroke="#ff5477" fill="none" strokeWidth={2}/><Area type="monotone" dataKey="low" stroke="#27d6ad" fill="none" strokeWidth={2}/></AreaChart></ResponsiveContainer></div>
              <div className="legend"><span><i className="lg-purple"/>Medium</span><span><i className="lg-orange"/>High</span><span><i className="lg-red"/>Critical</span><span><i className="lg-green"/>Low</span></div>
            </Panel>
            <Panel title="Recent Vulnerabilities" subtitle="Latest detected and tracked items" action={<button className="text-action" onClick={()=>setPage("Vulnerability Logs")}>View all <ArrowUpRight size={14}/></button>}>
              <div className="mini-table"><div className="mini-head"><span>VULNERABILITY</span><span>SEVERITY</span><span>STATUS</span></div>{findings.slice(0,4).map(v=><div className="mini-row" key={v.id}><div><b>{v.title}</b><small>{v.asset}</small></div><Pill tone={v.severity.toLowerCase()}>{v.severity}</Pill><Pill tone={v.status==="Resolved"?"green":v.status==="In Review"?"blue":"red"}>{v.status}</Pill></div>)}</div>
            </Panel>
          </div>
          <div className="footer-note"><Shield size={14}/> VulnGuard Security Suite <span>·</span> Frontend demonstration data <span>·</span> © 2026</div>
        </>}

        {page==="QR Scanner" && <><PageHeading eyebrow="QUICK ACCESS" title="QR Code Center" desc="Generate a QR code for an authorized URL or open the camera scanner."/><div className="two-col"><Panel title="Generate QR Code" subtitle="Create a scannable code for a URL or text."><label className="field-label">URL or text</label><input className="field" value={qrText} onChange={e=>setQrText(e.target.value)} placeholder="Enter URL or text"/><div className="qr-preview"><div className="qr-white"><QRCodeSVG value={qrText||"https://example.com"} size={190} level="H" includeMargin/></div><b>VulnGuard Secure Link</b><small>{qrText}</small></div><button className="primary full" onClick={()=>{const svg=document.querySelector(".qr-white svg");if(!svg)return;const blob=new Blob([new XMLSerializer().serializeToString(svg)],{type:"image/svg+xml"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="vulnguard-qr.svg";a.click();URL.revokeObjectURL(a.href);notify("QR code downloaded.")}}><Download size={16}/> Download QR code</button></Panel><Panel title="Scan QR Code" subtitle="Camera scanning can be connected through a QR scanning library."><QRReader onResult={(value)=>{setUrl(value);setQrText(value);notify("QR code decoded. Review the URL before continuing.");}}/><button className="secondary full" onClick={()=>{setPage("URL Scanner");notify("Destination copied to URL scanner.")}}>Continue to URL scanner <ArrowUpRight size={15}/></button></Panel></div></>}

        {page==="URL Scanner" && <><PageHeading eyebrow="ATTACK SURFACE REVIEW" title="URL Assessment" desc="Prepare a target for an authorized security assessment. This interface currently runs in demo mode."/><div className="two-col"><Panel title="Target configuration" subtitle="Only assess systems you own or have permission to test."><label className="field-label">Target URL</label><input className="field" value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://example.com"/><div className="scope-box"><ShieldCheck/><div><b>Authorization reminder</b><small>Confirm written permission and define scope before connecting a live scanner.</small></div></div><div className="module-list"><div><CheckCircle2/> URL and protocol validation <Pill tone="green">Enabled</Pill></div><div><CheckCircle2/> Demo risk scoring <Pill tone="green">Enabled</Pill></div><div><CircleDot/> OWASP ZAP integration <Pill>Backend required</Pill></div><div><CircleDot/> Port and service checks <Pill>Backend required</Pill></div></div><button className="primary full" disabled={scanning} onClick={()=>runDemoScan(url)}>{scanning?<RefreshCw className="spin"/>:<ScanLine/>}{scanning?"Processing…":"Run demo assessment"}</button></Panel><Panel title="Assessment workflow" subtitle="How a production scan should be handled."><div className="workflow">{["Verify ownership and written authorization","Define target scope and testing window","Run approved scanner from a secure backend","Validate findings and remove false positives","Prioritize remediation and retest"].map((x,i)=><div className="workflow-step" key={x}><span>{String(i+1).padStart(2,"0")}</span><p>{x}</p></div>)}</div></Panel></div></>}

        {page==="Vulnerability Logs" && <><PageHeading eyebrow="THREAT INVENTORY" title="Vulnerability Logs" desc="Review findings, prioritize risk and track remediation progress."/><Panel title="Finding inventory" subtitle={`${filtered.length} records shown`} action={<button className="secondary" onClick={exportCSV}><Download size={15}/> Export CSV</button>}><div className="table-tools"><div className="searchbox"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search findings or assets…"/></div><div className="filterbox"><Filter size={15}/><select value={filter} onChange={e=>setFilter(e.target.value)}><option>All</option><option>Critical</option><option>High</option><option>Medium</option><option>Low</option><option>Open</option><option>In Review</option><option>Resolved</option></select></div></div><div className="table-scroll"><table><thead><tr><th>FINDING</th><th>ASSET</th><th>SEVERITY</th><th>STATUS</th><th>DETECTED</th><th>ACTION</th></tr></thead><tbody>{filtered.map(v=><tr key={v.id}><td><b>{v.title}</b><small>{v.id}</small></td><td>{v.asset}</td><td><Pill tone={v.severity.toLowerCase()}>{v.severity}</Pill></td><td><Pill tone={v.status==="Resolved"?"green":v.status==="In Review"?"blue":"red"}>{v.status}</Pill></td><td>{v.date}</td><td><select className="status-select" value={v.status} onChange={e=>changeStatus(v.id,e.target.value)}><option>Open</option><option>In Review</option><option>Resolved</option></select></td></tr>)}</tbody></table>{filtered.length===0&&<div className="empty">No findings match your search.</div>}</div></Panel></>}

        {page==="Analytics" && <><PageHeading eyebrow="SECURITY INTELLIGENCE" title="Risk Analytics" desc="Understand vulnerability distribution and remediation performance."/><div className="stats-grid"><StatCard title="Risk score" value="78/100" change="↑ 6.4%" caption="overall posture" icon={ShieldCheck} tone="purple"/><StatCard title="Mean time to resolve" value="3.2 days" change="↓ 1.1d" caption="improving" icon={Clock3} tone="green"/><StatCard title="Assets monitored" value="24" change="↑ 3" caption="this quarter" icon={Server} tone="blue"/><StatCard title="Open findings" value={counts.total-counts.resolved} change="Needs review" caption="current inventory" icon={AlertTriangle} tone="orange"/></div><div className="dashboard-grid"><Panel title="Findings by severity" subtitle="Current sample inventory"><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={[{name:"Critical",value:12},{name:"High",value:26},{name:"Medium",value:38},{name:"Low",value:24}]} dataKey="value" nameKey="name" innerRadius={58} outerRadius={92} paddingAngle={4}>{["#ff5477","#ff9f43","#9b7bff","#27d6ad"].map(c=><Cell fill={c} key={c}/>)}</Pie><Tooltip/><Legend/></PieChart></ResponsiveContainer></div></Panel><Panel title="Monthly remediation" subtitle="Illustrative resolved finding count"><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><BarChart data={[{month:"Aug",fixed:12},{month:"Sep",fixed:18},{month:"Oct",fixed:15},{month:"Nov",fixed:24},{month:"Dec",fixed:29}]}><CartesianGrid stroke="#29304c" strokeDasharray="3 5" vertical={false}/><XAxis dataKey="month" stroke="#7e89a9"/><YAxis stroke="#7e89a9"/><Tooltip contentStyle={{background:"#11172e",border:"1px solid #393c67",borderRadius:10}}/><Bar dataKey="fixed" fill="#8b72ff" radius={[7,7,0,0]}/></BarChart></ResponsiveContainer></div></Panel></div></>}

        {page==="Reports" && <><PageHeading eyebrow="DOCUMENTATION CENTER" title="Security Reports" desc="Export the current finding inventory and review assessment summaries."/><div className="report-card"><div className="report-icon"><FileText size={30}/></div><div className="report-info"><Pill tone="purple">LATEST REPORT</Pill><h2>Vulnerability Assessment Summary</h2><p>Includes finding IDs, assets, severity, status and detection dates from the local demo dataset.</p><small>Generated from current frontend state · CSV format</small></div><button className="primary" onClick={exportCSV}><Download size={16}/> Export CSV</button></div><Panel title="Report contents" subtitle="Fields included in the exported report"><div className="report-fields">{["Finding identifier","Vulnerability title","Affected asset / URL","Severity classification","Remediation status","Detection date"].map((x,i)=><div key={x}><CheckCircle2/>{x}</div>)}</div></Panel></>}

        {page==="Settings" && <><PageHeading eyebrow="PREFERENCES & ACCESS" title="Settings" desc="Manage your local dashboard preferences and analyst profile."/><div className="two-col"><Panel title="Analyst profile" subtitle="Local demo profile"><label className="field-label">Display name</label><input className="field" value={user} onChange={e=>setUser(e.target.value)}/><label className="field-label">Role</label><input className="field" value="Security Analyst" disabled/><label className="field-label">Workspace</label><input className="field" value="VulnGuard Demo Workspace" disabled/><button className="primary" onClick={()=>notify("Profile preferences saved locally.")}>Save changes</button></Panel><Panel title="Notifications & security" subtitle="These preferences are stored only in this browser session">{[["notifications","Security notifications","Receive alerts for new findings."],["weekly","Weekly summary","Show a weekly security summary."],["twoFactor","Two-factor authentication","Demo preference only; no authentication provider connected."]].map(([k,t,d])=><div className="setting-row" key={k}><div><b>{t}</b><small>{d}</small></div><button className={`toggle ${settings[k]?"enabled":""}`} onClick={()=>setSettings(s=>({...s,[k]:!s[k]}))}><i/></button></div>)}</Panel></div></>}
      </div>
    </main>
    {toast&&<div className="toast"><CheckCircle2 size={17}/>{toast}</div>}
  </div>;
}
function PageHeading({eyebrow,title,desc}) { return <div className="page-heading"><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{desc}</p></div>; }

export default App;
