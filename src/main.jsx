import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Github, Linkedin,
  Mail, Menu, X, Code2, Database, Server, Globe, Terminal, GraduationCap,
  BriefcaseBusiness, FileText, MapPin, Layers3,
  Smartphone, Cloud, ChevronUp, Sparkles
} from 'lucide-react'
import './style.css'

const links = [
  ['About', '#about'], ['Experience', '#experience'], ['Skills', '#skills'],
  ['Projects', '#projects'], ['Education', '#education'], ['Resume', '#resume'], ['Contact', '#contact'],
]

const skills = [
  { title: 'Frontend', icon: Code2, items: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Responsive UI'] },
  { title: 'Backend', icon: Server, items: ['Node.js', 'Express.js', 'REST APIs', 'Nodemailer', 'OTP Authentication'] },
  { title: 'Database', icon: Database, items: ['MongoDB', 'SQL', 'MySQL'] },
  { title: 'Tools & deployment', icon: Cloud, items: ['Git & GitHub', 'Domain setup', 'Deployment', 'Cloudinary'] },
  { title: 'Programming', icon: Terminal, items: ['Java', 'Python', 'Data Structures'] },
  { title: 'Foundations', icon: Layers3, items: ['DBMS', 'Operating Systems', 'Computer Networks'] },
]

const projects = [
  {
    number: '01', name: 'Internship Task Tracker', type: 'Full-stack web application',
    description: 'A task management platform designed around admin-led task assignment and employee task tracking, with authentication and profile support.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Nodemailer', 'Cloudinary'],
    href: 'https://github.com/Sankalp2921/internship-task-tracker', label: 'GitHub profile', icon: Layers3,
  },
  {
    number: '02', name: 'Agrolytics', type: 'Smart agriculture concept',
    description: 'An agriculture-focused solution exploring crop insights and data-assisted decisions for farmers.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Machine Learning'],
    href: 'https://github.com/Sankalp2921/agrolytics', label: 'View repository', icon: Sparkles,
  },
  {
    number: '03', name: 'PG Finder', type: 'Accommodation platform',
    description: 'A PG and hostel discovery and management application focused on helping users explore accommodation options.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    href: 'https://github.com/Sankalp2921/PGFinder', label: 'View repository', icon: Smartphone,
  },
]

function SectionHeading({ eyebrow, title, text }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const revealTargets = document.querySelectorAll(
      '.section-heading, .about-lead, .about-detail, .experience-card, .skill-card, .project-card, .timeline-item, .resume-panel, .contact-panel'
    )
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          revealObserver.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' })
    revealTargets.forEach((el, index) => {
      el.classList.add('reveal')
      el.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 85}ms`)
      revealObserver.observe(el)
    })

    const onScroll = () => {
      setShowTop(window.scrollY > 500)
      const ids = ['home', 'about', 'experience', 'skills', 'projects', 'education', 'resume', 'contact']
      const current = ids.filter(id => {
        const el = document.getElementById(id)
        return el && el.getBoundingClientRect().top <= 150
      }).pop()
      if (current) setActive(current)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => { window.removeEventListener('scroll', onScroll); revealObserver.disconnect() }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return <>
    <header className="site-header">
      <nav className="nav wrap" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={closeMenu}>SK<span>.</span></a>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {links.map(([label, href]) => <a key={href} className={active === href.slice(1) ? 'active' : ''} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
        </div>
      </nav>
    </header>

    <main>
      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="pulse"/> MERN STACK DEVELOPER INTERN</div>
          <p className="hero-kicker">Hello, I'm</p>
          <h1>Sankalp<br/><span>Khade.</span></h1>
          <div className="hero-role">I build <span>web experiences</span><i>.</i></div>
          <p className="hero-intro">Computer Science student and MERN Stack Developer focused on building responsive, practical web applications — from thoughtful interfaces to dependable backend systems.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button button-quiet" href="#contact">Get in touch <ArrowDownRight size={17}/></a>
          </div>
          <div className="hero-socials">
            <a href="https://github.com/Sankalp2921" target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a>
            <a href="https://www.linkedin.com/in/sankalp-khade-4b26a0318" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a>
            <a href="mailto:sankalpkhade2@gmail.com" aria-label="Email"><Mail/></a>
            <span className="social-rule"/> <span className="social-caption">Based in Maharashtra, India</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
          <div className="photo-frame"><img src={`${import.meta.env.BASE_URL}assets/profile.jpg`} alt="Sankalp Khade" /></div>
          <div className="floating-note note-code"><Code2 size={17}/><span>Full-stack<br/>development</span></div>
          <div className="floating-note note-stack"><span className="note-dot"/> React · Node · MongoDB</div>
          <div className="hero-index">01 <span>/ 08</span></div>
        </div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
      </section>

      <section className="about section wrap" id="about">
        <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Curious mind.<br/><em>Builder's mindset.</em></>} />
        <div className="about-grid">
          <div className="about-lead"><span className="big-quote">“</span><p>I enjoy turning ideas into useful digital products — learning how each layer of an application works and bringing them together.</p></div>
          <div className="about-detail"><p>I'm pursuing a B.Tech in Computer Science and Engineering at Sanjay Ghodawat University. My current focus is full-stack web development with the MERN stack, authentication workflows, database integration and deployment.</p><p>Alongside development, I'm strengthening my computer science fundamentals and preparing for <strong>GATE 2027</strong>.</p><div className="facts"><div><span>EDUCATION</span><strong>B.Tech · CSE</strong></div><div><span>CGPA</span><strong>7.89 / 10</strong></div><div><span>FOCUS</span><strong>Full-stack web</strong></div></div></div>
        </div>
      </section>

      <section className="experience section" id="experience"><div className="wrap">
        <SectionHeading eyebrow="WHERE I'M GROWING" title="Experience" text="Learning by contributing, building and solving real development problems."/>
        <article className="experience-card">
          <div className="experience-mark"><BriefcaseBusiness/></div>
          <div className="experience-main"><div className="experience-top"><div><span className="eyebrow">INTERNSHIP</span><h3>MERN Stack Developer Intern</h3><p className="company">Imperative Bussiness Ventures Limited </p></div><span className="current-tag"><i/> Internship</span></div>
            <p className="experience-copy">Working in a full-stack development environment with the MERN ecosystem. Building practical experience across frontend development, backend APIs, database integration and application workflows.</p>
            <div className="tag-row"><span>MongoDB</span><span>Express.js</span><span>React</span><span>Node.js</span></div>
          </div>
        </article>
      </div></section>

      <section className="skills section wrap" id="skills">
        <SectionHeading eyebrow="MY TOOLKIT" title="Skills & technologies" text="Tools and concepts I use to build, connect and ship web applications."/>
        <div className="skills-grid">{skills.map(({title, icon: Icon, items}, i) => <article className="skill-card" key={title}><div className="skill-card-top"><span className="skill-icon"><Icon size={20}/></span><span className="skill-number">0{i+1}</span></div><h3>{title}</h3><div className="tag-row">{items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div>
      </section>

      <section className="projects section" id="projects"><div className="wrap">
        <SectionHeading eyebrow="SELECTED WORK" title="Projects with purpose" text="A few applications and ideas I've been developing."/>
        <div className="project-list">{projects.map(({number, name, type, description, stack, href, label, icon: Icon}) => <article className="project-card" key={name}><div className="project-number">{number}</div><div className="project-body"><div className="project-type">{type}</div><h3>{name}</h3><p>{description}</p><div className="tag-row">{stack.map(item => <span key={item}>{item}</span>)}</div></div><div className="project-action"><span className="project-symbol"><Icon size={24}/></span><a href={href} target="_blank" rel="noreferrer" aria-label={`${label} for ${name}`}><ArrowUpRight/></a></div></article>)}</div>
      </div></section>

      <section className="education section wrap" id="education">
        <SectionHeading eyebrow="THE FOUNDATION" title="Education" text="The academic path behind my technical journey."/>
        <div className="timeline"><div className="timeline-item"><span className="timeline-dot"/><div className="timeline-date">2023 — 2027</div><div className="timeline-content"><span className="eyebrow">BACHELOR'S DEGREE</span><h3>Bachelor of Technology</h3><p>Computer Science and Engineering</p><strong>Sanjay Ghodawat University</strong><span className="gpa">CGPA · 7.89 / 10</span></div></div><div className="timeline-item"><span className="timeline-dot muted"/><div className="timeline-date">2021 — 2023</div><div className="timeline-content"><span className="eyebrow">HIGHER SECONDARY</span><h3>Higher Secondary Education</h3><p>Chh. Shivaji Junior College, Vaduj</p></div></div></div>
      </section>

      <section className="resume section wrap" id="resume">
        <div className="-panel"><div className="resume-icon"><FileText/></div><div className="resume-copy"><span className="eyebrow">WANT THE FULL PICTURE?</span><h2>Explore my resume.</h2><p>Download my resume for a concise overview of my education, technical skills, internship experience and projects.</p></div><a className="button button-primary resume-download" href={`${import.meta.env.BASE_URL}assets/SankalpKhade1.pdf`} download="sankalp-khade-resume.pdf">Download PDF <ArrowDown size={16}/></a></div></section>

      <section className="contact section wrap" id="contact"><div className="contact-panel"><div className="contact-content"><span className="eyebrow">HAVE A PROJECT OR OPPORTUNITY?</span><h2>Let's build<br/><em>something useful.</em></h2><p>I'm open to connecting about development, collaboration and learning opportunities.</p><a className="button button-primary" href="mailto:sankalpkhade2@gmail.com">Say hello <ArrowUpRight size={17}/></a></div><div className="contact-links"><a href="mailto:sankalpkhade2@gmail.com"><Mail/><span><small>EMAIL</small>sankalpkhade2@gmail.com</span><ArrowUpRight/></a><a href="https://www.linkedin.com/in/sankalp-khade-4b26a0318" target="_blank" rel="noreferrer"><Linkedin/><span><small>LINKEDIN</small>Connect with me</span><ArrowUpRight/></a><a href="https://github.com/Sankalp2921" target="_blank" rel="noreferrer"><Github/><span><small>GITHUB</small>Sankalp2921</span><ArrowUpRight/></a><div className="location-line"><MapPin/><span><small>LOCATION</small>Maharashtra, India</span></div></div></div></section>
    </main>

    <footer className="footer"><div className="wrap footer-inner"><a className="brand" href="#home">SK<span>.</span></a><p>Designed & built by Sankalp Khade · <span id="year">2026</span></p><a href="#home" className="back-top">BACK TO TOP <ArrowUpRight size={14}/></a></div></footer>
    {showTop && <button className="to-top" onClick={() => window.scrollTo({top:0, behavior:'smooth'})} aria-label="Back to top"><ChevronUp/></button>}
  </>
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>)
