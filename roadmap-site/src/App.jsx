import React, {useEffect, useState} from 'react'

function App(){
  const [tab, setTab] = useState('overview')
  const [md, setMd] = useState('Loading...')
  
  useEffect(()=>{
    fetch('/roadmap.md').then(r=>r.text()).then(t=>setMd(t)).catch(()=>setMd('Roadmap not available'))
  },[])

  const resources = {
    youtube: [
      'Java Brains (Java fundamentals & Spring)',
      'Amigoscode (Spring Boot, system design)',
      'Tushar Roy (DSA & algorithms)',
      'Traversy Media (Frontend & web dev)',
      'Web Dev Simplified (JavaScript, React)',
      'TechWorld with Nana (DevOps, Docker, CI/CD)',
      'Code With Harry (Hindi: Java + Web Dev)'
    ],
    courses: [
      'Oracle Java Tutorials (free official)',
      'JetBrains Academy (free + paid)',
      'Baeldung (Spring articles & guides)',
      'freeCodeCamp (comprehensive video courses)',
      'MDN Web Docs (frontend documentation)',
      'Mode SQL Tutorial (SQL practice)'
    ],
    platforms: [
      'LeetCode (algorithms, interview prep)',
      'HackerRank (placement practice)',
      'Codeforces (competitive programming)',
      'Frontend Mentor (UI/UX projects)',
      'GitHub (project hosting & portfolio)',
      'Postman (API testing)',
      'SQLZoo (SQL practice)'
    ],
    docs: [
      'docs.oracle.com (Java API docs)',
      'spring.io/docs (Spring Framework)',
      'reactjs.org (React documentation)',
      'dev.mysql.com/doc (MySQL docs)',
      'docs.docker.com (Docker guides)',
      'kubernetes.io (Kubernetes docs)'
    ]
  }

  const projects = {
    beginner: [
      {name: 'Calculator', desc: 'UI/CLI, tests, GitHub repo', duration: '1 week', tech: 'Java, Swing'},
      {name: 'To-Do App', desc: 'CRUD, localStorage, responsive UI', duration: '1 week', tech: 'HTML/CSS/JS'},
      {name: 'Student Management', desc: 'JDBC+JSP or Spring Boot, CRUD', duration: '2 weeks', tech: 'Java, MySQL, Servlets'}
    ],
    intermediate: [
      {name: 'Employee Management', desc: 'Spring Boot + React + Auth', duration: '3 weeks', tech: 'Spring Boot, React, JWT'},
      {name: 'Library Management', desc: 'Search, filter, file upload, roles', duration: '4 weeks', tech: 'Spring Boot, React, MySQL'},
      {name: 'Expense Tracker', desc: 'Charts, persistent DB, CSV export', duration: '3 weeks', tech: 'React, Node/Spring, Charts'}
    ],
    advanced: [
      {name: 'E-Commerce', desc: 'Products, cart, orders, payments', duration: '6 weeks', tech: 'Full stack, payments API'},
      {name: 'Social Media', desc: 'Feed, follow, notifications, uploads', duration: '8 weeks', tech: 'Full stack, WebSockets'},
      {name: 'Banking App', desc: 'Transactions, ACID, audit logs', duration: '8 weeks', tech: 'Spring Boot, security'},
      {name: 'Learning Management', desc: 'Courses, progress, assessments', duration: '10 weeks', tech: 'Full stack + analytics'}
    ],
    capstone: 'Pick one advanced project, add microservices, Docker, CI/CD, deploy to cloud'
  }

  const trackers = {
    daily: ['Study topic (4–6 hrs)', 'Solve 2 coding problems', 'Commit code to GitHub', 'Daily reflection (20 mins)'],
    weekly: ['Complete week topics', 'Merge 1 project feature', '2 mock problems (timed)', '1 behavioral mock', 'Update resume/GitHub'],
    monthly: ['Complete month topics', 'Release project milestone', '2 full mock interviews', 'Update resume & skills', 'Update LinkedIn']
  }

  const interviewTopics = {
    coreJava: ['OOP vs FP, memory model, GC', 'String immutability, classloader', 'Collections, equals/hashCode', 'Exception handling', 'Multithreading & concurrency', 'Java 8: lambdas, streams, Optional'],
    springBoot: ['Auto-config & starters', 'Dependency injection', 'Spring MVC request flow', 'JPA/Hibernate', 'Transactions & propagation', 'Spring Security & JWT'],
    sql: ['Joins (all types)', 'Window functions, CTEs', 'Indexing & optimization', 'Normalization', 'Transactions & ACID'],
    react: ['Lifecycle & hooks', 'Virtual DOM reconciliation', 'State management', 'Performance tuning', 'Testing (Jest, RTL)'],
    systemDesign: ['E-commerce platform', 'URL shortener', 'Chat service', 'Scalability & caching', 'CAP theorem, eventual consistency']
  }

  const resumeGuide = {
    m1: 'Java basics, HelloWorld, Git',
    m2: 'OOP, Collections, DSA, Student Management',
    m3: 'JDBC, DSA (trees/graphs), SQL, first project link',
    m4: 'Spring Framework, REST API, Employee Management',
    m5: 'Frontend skills, React, responsive design',
    m6: 'React advanced, Redux, 2–3 fullstack projects',
    m7: 'Docker, CI/CD, Deployment, AWS, intermediate projects',
    m8: '3 tailored versions, Capstone, ATS-optimized'
  }

  return (
    <div className="app">
      <header className="header">
        <h1>☕ Java Fullstack Developer Roadmap</h1>
        <p>Complete 6–8 month plan to job-ready status</p>
      </header>

      <nav className="tabs">
        {['overview', 'resources', 'projects', 'trackers', 'interview', 'career', 'roadmap'].map(t => (
          <button key={t} className={`tab ${tab===t?'active':''}`} onClick={()=>setTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </nav>

      <main className="content">
        {tab === 'overview' && (
          <section>
            <h2>📋 8-Month Overview</h2>
            <div className="months">
              <div className="month"><strong>M1 (Days 1–30):</strong> Java Core, OOP, basic DSA, Git & Linux</div>
              <div className="month"><strong>M2 (Days 31–60):</strong> Java Advanced, Collections, Exceptions, File I/O, Java 8, SQL</div>
              <div className="month"><strong>M3 (Days 61–90):</strong> DSA (trees/graphs/DP), JDBC, Servlets & JSP, Maven</div>
              <div className="month"><strong>M4 (Days 91–120):</strong> Spring, Spring Boot, REST APIs, JPA/Hibernate</div>
              <div className="month"><strong>M5 (Days 121–150):</strong> Frontend: HTML/CSS/JS/ES6, React fundamentals</div>
              <div className="month"><strong>M6 (Days 151–180):</strong> React advanced, Redux, Tailwind, fullstack integration</div>
              <div className="month"><strong>M7 (Days 181–210):</strong> Security, Microservices, Docker, CI/CD, AWS</div>
              <div className="month"><strong>M8 (Days 211–240):</strong> Capstone, deployment, resume/LinkedIn polish, interviews</div>
            </div>
            <div className="actions">
              <a className="button primary" href="/roadmap.md" download>📥 Download Full Roadmap (Markdown)</a>
            </div>
          </section>
        )}

        {tab === 'resources' && (
          <section>
            <h2>📚 Best Learning Resources</h2>
            <div className="resource-grid">
              <div className="resource-box">
                <h3>🎥 YouTube Channels</h3>
                <ul>{resources.youtube.map((c,i)=><li key={i}>{c}</li>)}</ul>
              </div>
              <div className="resource-box">
                <h3>🎓 Free Courses</h3>
                <ul>{resources.courses.map((c,i)=><li key={i}>{c}</li>)}</ul>
              </div>
              <div className="resource-box">
                <h3>⚙️ Practice Platforms</h3>
                <ul>{resources.platforms.map((c,i)=><li key={i}>{c}</li>)}</ul>
              </div>
              <div className="resource-box">
                <h3>📖 Official Docs</h3>
                <ul>{resources.docs.map((c,i)=><li key={i}>{c}</li>)}</ul>
              </div>
            </div>
          </section>
        )}

        {tab === 'projects' && (
          <section>
            <h2>🚀 Build Real Projects</h2>
            <div className="project-section">
              <h3>Beginner (1–3 weeks)</h3>
              <div className="project-grid">
                {projects.beginner.map((p,i)=>(
                  <div key={i} className="project-card">
                    <h4>{p.name}</h4>
                    <p>{p.desc}</p>
                    <small><strong>Duration:</strong> {p.duration} | <strong>Tech:</strong> {p.tech}</small>
                  </div>
                ))}
              </div>
            </div>
            <div className="project-section">
              <h3>Intermediate (3–6 weeks)</h3>
              <div className="project-grid">
                {projects.intermediate.map((p,i)=>(
                  <div key={i} className="project-card">
                    <h4>{p.name}</h4>
                    <p>{p.desc}</p>
                    <small><strong>Duration:</strong> {p.duration} | <strong>Tech:</strong> {p.tech}</small>
                  </div>
                ))}
              </div>
            </div>
            <div className="project-section">
              <h3>Advanced (6–10 weeks)</h3>
              <div className="project-grid">
                {projects.advanced.map((p,i)=>(
                  <div key={i} className="project-card">
                    <h4>{p.name}</h4>
                    <p>{p.desc}</p>
                    <small><strong>Duration:</strong> {p.duration} | <strong>Tech:</strong> {p.tech}</small>
                  </div>
                ))}
              </div>
            </div>
            <div className="project-section capstone">
              <h3>🏆 Capstone (8–12 weeks)</h3>
              <p>{projects.capstone}</p>
            </div>
          </section>
        )}

        {tab === 'trackers' && (
          <section>
            <h2>✅ Progress Trackers</h2>
            <div className="tracker-grid">
              <div className="tracker-box">
                <h3>Daily</h3>
                <ul>{trackers.daily.map((t,i)=><li key={i}>✓ {t}</li>)}</ul>
              </div>
              <div className="tracker-box">
                <h3>Weekly</h3>
                <ul>{trackers.weekly.map((t,i)=><li key={i}>✓ {t}</li>)}</ul>
              </div>
              <div className="tracker-box">
                <h3>Monthly</h3>
                <ul>{trackers.monthly.map((t,i)=><li key={i}>✓ {t}</li>)}</ul>
              </div>
            </div>
          </section>
        )}

        {tab === 'interview' && (
          <section>
            <h2>🎤 Interview Topics</h2>
            <div className="interview-grid">
              <div className="interview-box"><h3>Core Java</h3><ul>{interviewTopics.coreJava.map((q,i)=><li key={i}>{q}</li>)}</ul></div>
              <div className="interview-box"><h3>Spring Boot</h3><ul>{interviewTopics.springBoot.map((q,i)=><li key={i}>{q}</li>)}</ul></div>
              <div className="interview-box"><h3>SQL</h3><ul>{interviewTopics.sql.map((q,i)=><li key={i}>{q}</li>)}</ul></div>
              <div className="interview-box"><h3>React</h3><ul>{interviewTopics.react.map((q,i)=><li key={i}>{q}</li>)}</ul></div>
              <div className="interview-box"><h3>System Design</h3><ul>{interviewTopics.systemDesign.map((q,i)=><li key={i}>{q}</li>)}</ul></div>
            </div>
          </section>
        )}

        {tab === 'career' && (
          <section>
            <h2>💼 Resume, LinkedIn & GitHub</h2>
            <div className="career-box">
              <h3>📄 Resume Updates by Month</h3>
              <div className="resume-timeline">
                {Object.entries(resumeGuide).map(([m, desc]) => (
                  <div key={m} className="timeline-item">
                    <strong>{m.toUpperCase()}:</strong> {desc}
                  </div>
                ))}
              </div>
            </div>
            <div className="career-tips">
              <div className="tip">
                <h4>💬 LinkedIn Strategy</h4>
                <p><strong>Profile:</strong> "Java Full Stack Developer | Spring Boot | React"</p>
                <p><strong>Posts:</strong> Mon: learning note | Wed: project progress | Fri: snippet</p>
                <p><strong>Network:</strong> Recruiters, engineers, alumni</p>
              </div>
              <div className="tip">
                <h4>🐙 GitHub Optimization</h4>
                <p><strong>Pin 4 repos:</strong> capstone, e-commerce, library, student mgmt</p>
                <p><strong>Profile README:</strong> Summary, tech stack, featured projects</p>
                <p><strong>Commits:</strong> Atomic, meaningful messages, feature branches</p>
              </div>
            </div>
          </section>
        )}

        {tab === 'roadmap' && (
          <section>
            <h2>📅 Full Day-wise Roadmap (Days 1–240)</h2>
            <p style={{textAlign:'center', marginBottom:'20px', color:'#6b7280'}}>Download and review the complete 240-day plan below:</p>
            <pre className="md-preview">{md}</pre>
          </section>
        )}
      </main>

      <footer className="footer">
        <p>Follow this roadmap consistently for 6–8 months to become a job-ready Java Full Stack Developer.</p>
        <p><small>Created with ❤️ for aspiring developers | Study 4–6 hours daily</small></p>
      </footer>
    </div>
  )
}

export default App
