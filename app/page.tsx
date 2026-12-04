"use client";

import { useMemo, useState } from "react";

type Status = "Applied" | "Screening" | "Interview" | "Offer" | "Rejected";
type Application = { company: string; role: string; status: Status; date: string; logo: string };

const applications: Application[] = [
  { company: "Northwind Labs", role: "Software Development Intern", status: "Interview", date: "Oct 19", logo: "N" },
  { company: "Bluepeak Systems", role: "Software Engineering Intern", status: "Screening", date: "Oct 17", logo: "B" },
  { company: "Orbit Cloud", role: "Frontend Developer Intern", status: "Applied", date: "Oct 15", logo: "O" },
  { company: "Lattice Works", role: "Software Engineer Intern", status: "Applied", date: "Oct 12", logo: "L" },
  { company: "Cedar Analytics", role: "Full Stack Development Intern", status: "Applied", date: "Oct 21", logo: "C" },
];

const roadmap = [
  { name: "Frontend Engineering", progress: 92, skills: "React · Next.js · TypeScript" },
  { name: "Backend & APIs", progress: 78, skills: "Node.js · REST · Prisma" },
  { name: "Databases", progress: 72, skills: "SQL · PostgreSQL · Data modeling" },
  { name: "AI & GenAI", progress: 61, skills: "Python · LLMs · RAG" },
  { name: "Cloud & Deployment", progress: 44, skills: "Git · Vercel · AWS" },
];

function Icon({ name }: { name: string }) {
  const paths: Record<string, string> = {
    grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
    briefcase: "M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M4 7h16v12H4zM4 12h16",
    file: "M7 3h7l4 4v14H7zM14 3v5h5M10 13h5M10 17h5",
    target: "M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0zM16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM12 10v2l1.5 1.5",
    calendar: "M6 3v4M18 3v4M4 9h16M5 5h14a1 1 0 0 1 1 1v14H4V6a1 1 0 0 1 1-1zM8 13h3M8 17h5",
    folder: "M3 6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
    chart: "M4 19V5M4 19h17M8 16v-4M12 16V8M16 16V6M20 16v-9",
    settings: "M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM19 12a7 7 0 0 0-.1-1.2l2-1.5-2-3.4-2.3 1a8 8 0 0 0-2-1.2L14.3 3h-4.6l-.4 2.7a8 8 0 0 0-2 1.2L5 5.9 3 9.3l2 1.5A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.5 2 3.4 2.3-1a8 8 0 0 0 2 1.2l.4 2.7h4.6l.4-2.7a8 8 0 0 0 2-1.2l2.3 1 2-3.4-2-1.5c.1-.4.1-.8.1-1.2z",
    search: "m20 20-4.5-4.5M9.5 17a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15z",
    bell: "M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 22h4",
    spark: "m12 3 1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6zM19 17l.7 2.3L22 20l-2.3.7L19 23l-.7-2.3L16 20l2.3-.7z",
    arrow: "M5 12h14M13 6l6 6-6 6",
  };
  return <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name] ?? paths.grid} /></svg>;
}

export default function Home() {
  const [active, setActive] = useState("Dashboard");
  const [showDemo, setShowDemo] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => applications.filter(a => `${a.company} ${a.role}`.toLowerCase().includes(search.toLowerCase())), [search]);

  const nav = [
    ["Dashboard", "grid"], ["Applications", "briefcase"], ["Resume AI", "file"], ["Career Roadmap", "target"],
    ["Interviews", "calendar"], ["Projects", "folder"], ["Analytics", "chart"],
  ];

  const title = active === "Dashboard" ? "Good evening, Shreya" : active;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark">C</div><div><b>CareerFlow</b><span>AI</span></div></div>
        <div className="workspace">CAREER WORKSPACE</div>
        <nav>{nav.map(([label, icon]) => <button key={label} onClick={() => setActive(label)} className={active === label ? "nav-item active" : "nav-item"}><Icon name={icon} /><span>{label}</span>{label === "Resume AI" && <em>AI</em>}</button>)}</nav>
        <div className="sidebar-bottom"><button className="nav-item"><Icon name="settings"/><span>Settings</span></button><div className="profile-mini"><div className="avatar">SS</div><div><b>Shreya Sudhakar</b><small>Student · CSE</small></div><span>⋯</span></div></div>
      </aside>

      <main className="main">
        <header className="topbar"><div className="mobile-brand"><div className="brand-mark">C</div><b>CareerFlow <span>AI</span></b></div><div className="top-actions"><span className="ai-pill" title="All figures on this page are sample data">Demo data</span><div className="search"><Icon name="search"/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search applications..."/></div><button className="circle"><Icon name="bell"/></button><button className="top-avatar">SS</button></div></header>

        <div className="content">
          <section className="page-head"><div><div className="eyebrow">CAREER COMMAND CENTER</div><h1>{title} <span>👋</span></h1><p>Here&apos;s your career progress at a glance.</p></div><button className="primary" onClick={() => setShowDemo(true)}>+ Add Application</button></section>

          {active === "Dashboard" && <>
            <section className="stats-grid">
              <Stat label="Applications" value="18" change="+4 this month" icon="briefcase" />
              <Stat label="Active Applications" value="7" change="2 interviews ahead" icon="target" />
              <Stat label="Interviews" value="3" change="Next: Tomorrow" icon="calendar" />
              <Stat label="Offers" value="1" change="Keep going!" icon="spark" highlight />
            </section>

            <section className="grid-two">
              <div className="card chart-card"><div className="card-head"><div><h2>Application activity</h2><p>Applications submitted over the last 8 weeks</p></div><button className="ghost">Last 8 weeks ▾</button></div><div className="chart"><div className="y-labels"><span>12</span><span>8</span><span>4</span><span>0</span></div><div className="chart-area"><div className="gridline g1"/><div className="gridline g2"/><div className="gridline g3"/><svg viewBox="0 0 700 230" preserveAspectRatio="none"><defs><linearGradient id="fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopOpacity=".18"/><stop offset="100%" stopOpacity="0"/></linearGradient></defs><path d="M0 188 C55 180 65 160 105 168 S155 184 195 130 S250 148 285 120 S335 96 370 122 S425 90 455 110 S510 72 545 86 S610 45 700 55 L700 230 L0 230Z" fill="url(#fill)"/><path d="M0 188 C55 180 65 160 105 168 S155 184 195 130 S250 148 285 120 S335 96 370 122 S425 90 455 110 S510 72 545 86 S610 45 700 55" fill="none" stroke="currentColor" strokeWidth="3" vectorEffect="non-scaling-stroke"/></svg><div className="x-labels"><span>Sep 1</span><span>Sep 15</span><span>Oct 1</span><span>Oct 15</span><span>Oct 21</span></div></div></div></div>

              <div className="card resume-card"><div className="card-head"><div><h2>Resume health</h2><p>Last analyzed today</p></div><span className="ai-pill"><Icon name="spark"/> AI</span></div><div className="score-wrap"><div className="score-ring"><div><strong>84</strong><small>/100</small></div></div><div><b>Strong resume</b><p>Your resume is competitive for software engineering roles.</p></div></div><div className="meter-row"><span>ATS compatibility</span><b>91%</b><div className="meter"><i style={{width:"91%"}}/></div></div><div className="meter-row"><span>Technical skills</span><b>87%</b><div className="meter"><i style={{width:"87%"}}/></div></div><button className="outline" onClick={() => setActive("Resume AI")}>View AI analysis <Icon name="arrow"/></button></div>
            </section>

            <section className="grid-two lower"><div className="card"><div className="card-head"><div><h2>Recent applications</h2><p>Keep your pipeline moving</p></div><button className="text-btn" onClick={() => setActive("Applications")}>View all <Icon name="arrow"/></button></div><div className="application-list">{filtered.slice(0,5).map(a => <ApplicationRow key={a.company} app={a}/>)}</div></div><div className="card roadmap-card"><div className="card-head"><div><h2>Career roadmap</h2><p>Full Stack / AI Engineer</p></div><button className="text-btn" onClick={() => setActive("Career Roadmap")}>View <Icon name="arrow"/></button></div><div className="overall"><div><strong>68%</strong><span>overall progress</span></div><div className="big-meter"><i style={{width:"68%"}}/></div></div>{roadmap.slice(0,3).map(r => <div className="road-row" key={r.name}><div><b>{r.name}</b><small>{r.skills}</small></div><strong>{r.progress}%</strong></div>)}</div></section>
          </>}

          {active === "Applications" && <ApplicationsPage filtered={filtered} onAdd={() => setShowDemo(true)} />}
          {active === "Resume AI" && <ResumePage />}
          {active === "Career Roadmap" && <RoadmapPage />}
          {active === "Interviews" && <InterviewsPage />}
          {active === "Projects" && <ProjectsPage />}
          {active === "Analytics" && <AnalyticsPage />}

          <footer>CareerFlow AI <span>·</span> Built for ambitious students and early-career professionals</footer>
        </div>
      </main>

      {showDemo && <div className="modal-backdrop" onClick={() => setShowDemo(false)}><div className="modal" onClick={e => e.stopPropagation()}><div className="modal-icon"><Icon name="briefcase"/></div><h2>Add a new application</h2><p>Demo mode is enabled. Your application tracker is ready for the full database connection.</p><input placeholder="Company name"/><input placeholder="Role / position"/><div className="modal-actions"><button className="ghost" onClick={() => setShowDemo(false)}>Cancel</button><button className="primary" onClick={() => setShowDemo(false)}>Save application</button></div></div></div>}
    </div>
  );
}

function Stat({label,value,change,icon,highlight=false}:{label:string,value:string,change:string,icon:string,highlight?:boolean}){return <div className={`stat card ${highlight?"highlight":""}`}><div className="stat-top"><div className="stat-icon"><Icon name={icon}/></div><span>↗</span></div><strong>{value}</strong><b>{label}</b><small>{change}</small></div>}
function ApplicationRow({app}:{app:Application}){return <div className="app-row"><div className="company-logo">{app.logo}</div><div className="app-info"><b>{app.company}</b><span>{app.role}</span></div><span className={`status ${app.status.toLowerCase()}`}>{app.status}</span><time>{app.date}</time></div>}
function ApplicationsPage({filtered,onAdd}:{filtered:Application[],onAdd:()=>void}){return <section className="card full-page"><div className="page-card-head"><div><h2>Application pipeline</h2><p>Track every opportunity from application to offer.</p></div><button className="primary" onClick={onAdd}>+ Add Application</button></div><div className="kanban">{(["Applied","Screening","Interview","Offer"] as Status[]).map(status=><div className="kanban-col" key={status}><div className="kanban-title"><b>{status}</b><span>{filtered.filter(a=>a.status===status).length}</span></div>{filtered.filter(a=>a.status===status).map(a=><div className="job-card" key={a.company}><div className="company-logo">{a.logo}</div><b>{a.company}</b><span>{a.role}</span><small>{a.date}</small></div>)}{filtered.filter(a=>a.status===status).length===0&&<div className="empty">No applications</div>}</div>)}</div></section>}
function ResumePage(){return <section className="resume-layout"><div className="card upload-card"><div className="upload-icon"><Icon name="file"/></div><h2>Analyze your resume with AI</h2><p>Upload your resume and paste a job description to get a role-specific analysis.</p><div className="dropzone">Drop your PDF here<br/><small>or click to browse · PDF up to 5MB</small></div><textarea placeholder="Paste the job description here..."/><button className="primary wide">✦ Analyze Resume</button></div><div className="card analysis-card"><div className="card-head"><div><h2>Latest analysis</h2><p>Software Engineering Intern</p></div><span className="ai-pill"><Icon name="spark"/> AI-powered</span></div><div className="analysis-score"><strong>84</strong><span>/100</span><b>Strong match</b></div><div className="analysis-grid"><div><b>91%</b><span>ATS compatibility</span></div><div><b>87%</b><span>Technical skills</span></div><div><b>82%</b><span>Projects</span></div><div><b>76%</b><span>Impact</span></div></div><h3>AI recommendations</h3><ul className="recommendations"><li><b>Quantify your impact</b><span>Add measurable results to 2 project descriptions.</span></li><li><b>Strengthen backend keywords</b><span>Highlight REST APIs, PostgreSQL and authentication.</span></li><li><b>Add deployment experience</b><span>Mention your Vercel/cloud deployment work.</span></li></ul></div></section>}
function RoadmapPage(){return <section className="card full-page"><div className="page-card-head"><div><h2>Your career roadmap</h2><p>Target: Full Stack / AI Engineer · Personalized to your current skills</p></div><div className="road-score"><strong>68%</strong><span>complete</span></div></div><div className="timeline">{roadmap.map((r,i)=><div className="timeline-item" key={r.name}><div className="timeline-dot">{i+1}</div><div className="timeline-body"><div className="road-title"><div><h3>{r.name}</h3><p>{r.skills}</p></div><b>{r.progress}%</b></div><div className="big-meter"><i style={{width:`${r.progress}%`}}/></div><div className="task-line">✓ Build one project demonstrating {r.name.toLowerCase()} <span>Completed</span></div></div></div>)}</div></section>}
function InterviewsPage(){return <section className="card full-page"><div className="page-card-head"><div><h2>Interview center</h2><p>Stay prepared for every conversation.</p></div><button className="primary">+ Add Interview</button></div><div className="interview-grid"><Interview company="Northwind Labs" role="SDE Intern" date="Tomorrow · 10:30 AM" type="Technical"/><Interview company="Orbit Cloud" role="Frontend Intern" date="Oct 27 · 2:00 PM" type="Technical"/><Interview company="Bluepeak Systems" role="SWE Intern" date="Oct 31 · 11:00 AM" type="Recruiter"/></div><div className="prep"><Icon name="spark"/><div><b>AI interview prep</b><p>Generate role-specific questions, review your projects, and practice concise STAR answers.</p></div><button className="outline">Start practice <Icon name="arrow"/></button></div></section>}
function Interview({company,role,date,type}:{company:string,role:string,date:string,type:string}){return <div className="interview-card"><div className="company-logo">{company[0]}</div><span className="interview-type">{type}</span><h3>{company}</h3><p>{role}</p><b>{date}</b><button className="text-btn">Prepare with AI <Icon name="arrow"/></button></div>}
function ProjectsPage(){return <section className="card full-page"><div className="page-card-head"><div><h2>Project portfolio</h2><p>Your strongest proof of technical ability.</p></div><button className="primary">+ Add Project</button></div><div className="project-grid"><Project name="CareerFlow AI" desc="AI-powered career and internship management platform." tags="Next.js · TypeScript · PostgreSQL · AI" live="Live demo"/><Project name="SmartRoute AI" desc="Reinforcement learning and generative path optimization for autonomous navigation." tags="Python · RL · Generative AI · Geospatial" live="Research"/><Project name="Diet Planner" desc="Full-stack meal planning application with database-backed nutrition tracking." tags="Next.js · Prisma · SQL · APIs" live="GitHub"/></div></section>}
function Project({name,desc,tags,live}:{name:string,desc:string,tags:string,live:string}){return <div className="project-card"><div className="project-art"><span>✦</span><small>{live}</small></div><div className="project-content"><h3>{name}</h3><p>{desc}</p><div className="tags">{tags.split(" · ").map(t=><span key={t}>{t}</span>)}</div><button className="text-btn">View project <Icon name="arrow"/></button></div></div>}
function AnalyticsPage(){return <section className="analytics-grid"><div className="card big-analytics"><div className="card-head"><div><h2>Career analytics</h2><p>Your application funnel and momentum.</p></div></div><div className="funnel"><div><span>Applications</span><b>18</b><i style={{width:"100%"}}/></div><div><span>Screening</span><b>7</b><i style={{width:"70%"}}/></div><div><span>Interviews</span><b>3</b><i style={{width:"42%"}}/></div><div><span>Offers</span><b>1</b><i style={{width:"22%"}}/></div></div></div><div className="card insight"><span className="ai-pill"><Icon name="spark"/> AI insight</span><h2>Your strongest signal</h2><p>Your project portfolio is your biggest competitive advantage. Roles mentioning React, Next.js and AI have the highest match with your current profile.</p><button className="outline">Improve my profile <Icon name="arrow"/></button></div></section>}
