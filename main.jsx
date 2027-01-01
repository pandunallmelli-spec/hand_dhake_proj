import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Search, Home, BriefcaseBusiness, CalendarDays, MessageCircle, UserRound,
  Bell, ChevronDown, MapPin, Clock3, Bookmark, BookmarkCheck, SlidersHorizontal,
  Sparkles, CheckCircle2, CircleAlert, X, ArrowRight, GraduationCap, Menu
} from 'lucide-react';
import './styles.css';

const jobs = [
  {
    id: 1, company: 'Northstar Labs', role: 'Frontend Engineering Intern',
    location: 'Bengaluru, India · Hybrid', type: 'Internship', stipend: '₹35,000 / month',
    match: 92, skills: ['React', 'JavaScript', 'CSS', 'Git'], missing: ['Testing Library'],
    description: 'Build accessible product experiences with a small team of engineers. You will ship features, review code, and learn through mentorship.',
    posted: '2 days ago', category: 'Engineering', logo: 'N', tone: 'navy'
  },
  {
    id: 2, company: 'BrightPath Technologies', role: 'Software Developer Intern',
    location: 'Pune, India · On-site', type: 'Internship', stipend: '₹25,000 / month',
    match: 84, skills: ['JavaScript', 'SQL', 'Problem solving'], missing: ['Node.js', 'REST APIs'],
    description: 'Work on internal web tools and APIs. Pair with developers to understand production workflows and deliver small improvements.',
    posted: '1 day ago', category: 'Engineering', logo: 'B', tone: 'orange'
  },
  {
    id: 3, company: 'Orbit Analytics', role: 'Data Analyst Intern',
    location: 'Remote · India', type: 'Internship', stipend: '₹20,000 / month',
    match: 71, skills: ['SQL', 'Excel', 'Communication'], missing: ['Python', 'Power BI'],
    description: 'Help transform business questions into useful dashboards and reports. Ideal for someone who enjoys finding patterns in data.',
    posted: '4 days ago', category: 'Data & Analytics', logo: 'O', tone: 'purple'
  },
  {
    id: 4, company: 'GreenGrid Energy', role: 'Graduate Software Trainee',
    location: 'Mumbai, India · Hybrid', type: 'Full-time', stipend: '₹6–8 LPA',
    match: 63, skills: ['JavaScript', 'Git'], missing: ['Java', 'Data structures', 'Unit testing'],
    description: 'Join a rotational graduate programme and contribute to software projects supporting clean-energy operations.',
    posted: '5 days ago', category: 'Engineering', logo: 'G', tone: 'green'
  }
];

const studentSkills = ['React', 'JavaScript', 'CSS', 'Git', 'SQL', 'Problem solving', 'Communication', 'Excel'];

function App() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All jobs');
  const [saved, setSaved] = useState([3]);
  const [selected, setSelected] = useState(jobs[0]);
  const [showDetail, setShowDetail] = useState(false);
  const [applied, setApplied] = useState([]);
  const [notice, setNotice] = useState('');
  const [mobileNav, setMobileNav] = useState(false);

  const filteredJobs = useMemo(() => jobs.filter(job => {
    const q = query.toLowerCase();
    const matchesQuery = !q || `${job.role} ${job.company} ${job.location} ${job.skills.join(' ')}`.toLowerCase().includes(q);
    const matchesFilter = filter === 'All jobs' || (filter === 'High match' && job.match >= 80) || (filter === 'Saved' && saved.includes(job.id));
    return matchesQuery && matchesFilter;
  }), [query, filter, saved]);

  const toggleSaved = (id) => setSaved(current => current.includes(id) ? current.filter(x => x !== id) : [...current, id]);
  const openJob = (job) => { setSelected(job); setShowDetail(true); };
  const apply = (job) => {
    setApplied(current => current.includes(job.id) ? current : [...current, job.id]);
    setNotice(`Application started for ${job.role}. This is a demo action.`);
    window.setTimeout(() => setNotice(''), 3200);
  };

  return (
    <div className="app-shell">
      <div className="prototype-strip"><span className="dot" /> Prototype with made-up data <span className="strip-note">Independent student feature concept</span></div>
      <header className="topbar">
        <button className="mobile-menu icon-button" onClick={() => setMobileNav(!mobileNav)} aria-label="Toggle navigation"><Menu size={20}/></button>
        <div className="brand"><span className="brand-mark">h</span><span>Handshake</span></div>
        <div className="top-search"><Search size={18}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search jobs, employers, or keywords" /></div>
        <div className="top-actions"><button className="icon-button" aria-label="Notifications"><Bell size={19}/><i/></button><div className="avatar">AS</div><span className="profile-name">Aarav Shah</span><ChevronDown size={15}/></div>
      </header>

      <div className="layout">
        <aside className={`sidebar ${mobileNav ? 'show' : ''}`}>
          <div className="nav-group">
            <div className="nav-label">YOUR MENU</div>
            <a className="nav-item" href="#home"><Home size={18}/> Home</a>
            <a className="nav-item active" href="#jobs"><BriefcaseBusiness size={18}/> Jobs <span className="nav-pill">New</span></a>
            <a className="nav-item" href="#events"><CalendarDays size={18}/> Events</a>
            <a className="nav-item" href="#messages"><MessageCircle size={18}/> Messages</a>
            <a className="nav-item" href="#profile"><UserRound size={18}/> My profile</a>
          </div>
          <div className="sidebar-card">
            <div className="side-card-icon"><Sparkles size={17}/></div>
            <strong>Make your next move</strong>
            <p>Complete your profile to help employers get to know you.</p>
            <a href="#profile">Review profile <ArrowRight size={14}/></a>
          </div>
          <div className="sidebar-footer">© 2027 Handshake · Prototype</div>
        </aside>

        <main className="main-content">
          <div className="breadcrumb">Home <span>/</span> Jobs</div>
          <div className="page-heading">
            <div><div className="eyebrow">CAREER DISCOVERY</div><h1>Find your next opportunity</h1><p>Explore roles that fit your skills and where you want to go.</p></div>
            <div className="profile-completion"><div className="completion-ring">80%</div><div><strong>Profile strength</strong><span>Good start — keep building</span></div></div>
          </div>

          <section className="match-banner">
            <div className="match-spark"><Sparkles size={21}/></div>
            <div className="match-copy"><h2>Job matches, made clearer.</h2><p>See how your current skills line up before you apply — and what to learn next.</p></div>
            <div className="match-stat"><strong>{jobs.filter(j => j.match >= 80).length}</strong><span>strong matches</span></div>
          </section>

          <div className="content-grid">
            <section className="jobs-column">
              <div className="section-heading"><div><h2>Recommended for you</h2><p>Based on your skills and interests</p></div><button className="filter-button"><SlidersHorizontal size={16}/> Filters</button></div>
              <div className="filter-tabs">
                {['All jobs', 'High match', 'Saved'].map(item => <button key={item} className={filter === item ? 'tab active-tab' : 'tab'} onClick={() => setFilter(item)}>{item}{item === 'Saved' && saved.length > 0 ? ` (${saved.length})` : ''}</button>)}
              </div>
              <div className="job-list">
                {filteredJobs.map(job => <article key={job.id} className={`job-card ${selected.id === job.id ? 'selected-card' : ''}`} onClick={() => openJob(job)}>
                  <div className={`company-logo ${job.tone}`}>{job.logo}</div>
                  <div className="job-main">
                    <div className="job-topline"><span className="company-name">{job.company}</span><span className="posted">{job.posted}</span></div>
                    <h3>{job.role}</h3>
                    <div className="job-meta"><span><MapPin size={14}/>{job.location}</span><span><Clock3 size={14}/>{job.type}</span></div>
                    <div className="job-bottom"><span className="stipend">{job.stipend}</span><span className="skill-count">{job.skills.length} matching skills</span></div>
                  </div>
                  <div className="job-right"><div className={`match-score ${job.match >= 80 ? 'strong' : 'medium'}`}><strong>{job.match}%</strong><span>match</span></div><button className="save-button" onClick={e => {e.stopPropagation(); toggleSaved(job.id);}} aria-label="Save job">{saved.includes(job.id) ? <BookmarkCheck size={19} fill="#e8f4ed"/> : <Bookmark size={19}/>}</button></div>
                </article>)}
                {filteredJobs.length === 0 && <div className="empty-state"><Search size={24}/><strong>No jobs found</strong><span>Try another search or switch filters.</span></div>}
              </div>
              <div className="made-up-footnote"><span className="dot"/> All students, employers and listings shown here are fictional.</div>
            </section>

            <aside className="insight-column">
              <div className="insight-card">
                <div className="insight-heading"><div className="insight-icon"><GraduationCap size={18}/></div><div><h3>Your skill snapshot</h3><p>Skills listed on your profile</p></div></div>
                <div className="skill-cloud">{studentSkills.map(skill => <span key={skill}>{skill}</span>)}</div>
                <div className="skill-progress"><div><span>Profile skill coverage</span><strong>8 of 10</strong></div><div className="progress-track"><span/></div></div>
                <button className="text-button" onClick={() => setNotice('Skill editing is represented as a demo in this prototype.')}>Manage my skills <ArrowRight size={14}/></button>
              </div>
              <div className="insight-card tip-card">
                <div className="tip-title"><Sparkles size={17}/> MATCH TIP</div>
                <h3>Small steps can make a difference.</h3>
                <p>Adding one in-demand skill to your profile can help you discover more relevant opportunities.</p>
                <button onClick={() => {setSelected(jobs[1]); setShowDetail(true);}}>Explore a skill gap <ArrowRight size={14}/></button>
              </div>
              <div className="privacy-note"><CheckCircle2 size={16}/><span>Your matches are a guide, not a hiring decision. Employers make their own selections.</span></div>
            </aside>
          </div>
        </main>
      </div>

      {showDetail && selected && <div className="modal-backdrop" onClick={() => setShowDetail(false)}>
        <div className="detail-panel" onClick={e => e.stopPropagation()}>
          <div className="detail-header"><span>JOB DETAILS</span><button className="icon-button" onClick={() => setShowDetail(false)} aria-label="Close details"><X size={20}/></button></div>
          <div className="detail-company"><div className={`company-logo large ${selected.tone}`}>{selected.logo}</div><div><strong>{selected.company}</strong><span>{selected.location}</span></div></div>
          <h2>{selected.role}</h2><div className="detail-meta">{selected.type} <span>·</span> {selected.stipend}</div>
          <div className={`match-explainer ${selected.match >= 80 ? 'good' : ''}`}><div className="match-big">{selected.match}%</div><div><strong>Your skill match</strong><p>Based on the skills listed on your profile and this job description.</p></div></div>
          <h3 className="detail-section-title">Skills you already have</h3>
          <div className="detail-skills">{selected.skills.map(s => <span className="have" key={s}><CheckCircle2 size={14}/>{s}</span>)}</div>
          <h3 className="detail-section-title">Skills to strengthen</h3>
          <p className="missing-intro">These are listed in the role but not in your current profile.</p>
          <div className="detail-skills">{selected.missing.map(s => <span className="missing" key={s}><CircleAlert size={14}/>{s}</span>)}</div>
          <h3 className="detail-section-title">About the role</h3><p className="role-description">{selected.description}</p>
          <div className="detail-actions"><button className="secondary-button" onClick={() => toggleSaved(selected.id)}>{saved.includes(selected.id) ? <BookmarkCheck size={16}/> : <Bookmark size={16}/>} {saved.includes(selected.id) ? 'Saved' : 'Save job'}</button><button className="primary-button" onClick={() => apply(selected)}>{applied.includes(selected.id) ? 'Application started' : 'Start application'} <ArrowRight size={16}/></button></div>
          <p className="demo-disclaimer">Demo only — this does not submit a real application or contact an employer.</p>
        </div>
      </div>}
      {notice && <div className="toast"><CheckCircle2 size={17}/>{notice}</div>}
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
