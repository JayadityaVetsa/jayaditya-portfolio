import { useId, useState, type ReactNode } from 'react'
import { track } from '@vercel/analytics'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import {
  archive, papers, profile, spline, studies, patchProof, orderBook, finDash, drone, sphereShield,
  type Measurement, type Project,
} from './data/portfolio'
import { OrderBookFigure, PatchFigure, SplineFigure } from './components/ProjectFigures'
import FinDashGallery from './components/FinDashGallery'

function Arrow({ direction = 'out' }: { direction?: 'out' | 'left' | 'right' | 'up' }) {
  return <svg className={`arrow ${direction}`} width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M2 8h12m-6-6 6 6-6 6" />
  </svg>
}

function Link({ href, label, children, className }: {
  href: string
  label: string
  children?: ReactNode
  className?: string
}) {
  const mail = href.startsWith('mailto:')
  return <a href={href} className={className} target={mail ? undefined : '_blank'} rel={mail ? undefined : 'noreferrer'} onClick={() => {
    if (import.meta.env.PROD && import.meta.env.VITE_TRACK_CLICKS === 'true') {
      track(href === profile.resume ? 'resume_open' : 'portfolio_link_click', { label })
    }
  }}>
    {children ?? <>{label} <Arrow /></>}
  </a>
}

function Header() {
  return <header>
    <a className="initials" href="#top" aria-label="Jayaditya Vetsa home">
      <img src="/favicon.svg" width="56" height="48" alt="" />
    </a>
    <nav aria-label="Main">
      <a href="#research">Research</a>
      <a href="#work">Projects</a>
      <a href="#about">About</a>
      <a className="contact-link" href="#contact">Contact</a>
      <Link href={profile.resume} className="resume" label="Résumé" />
    </nav>
  </header>
}

function Introduction() {
  return <section className="intro" aria-labelledby="name">
    <h1 id="name">{profile.name}</h1>
    <div className="bio">
      <p>I study computer science in the Robotics Honors Program at <a href="#aibo">UT Austin</a>, where I work on locomotion and contact control for Aibo.</p>
      <p>At <a href="#concert">UT Dallas</a>, I’m figuring out how two robots can pass an object to each other while they’re both moving.</p>
    </div>
    <div className="social">
      <Link label="Email" href={`mailto:${profile.email}`}>
        <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" fill="none" aria-hidden="true">
          <rect x="2" y="4.5" width="20" height="15" rx="2.2" /><path d="m3 6 9 7 9-7" />
        </svg>
        Email
      </Link>
      <Link label="GitHub" href={profile.github}><FaGithub aria-hidden="true" />GitHub</Link>
      <Link label="LinkedIn" href={profile.linkedin}><FaLinkedin aria-hidden="true" />LinkedIn</Link>
    </div>
  </section>
}

function Plot({ plots, study }: { plots: Measurement[], study: string }) {
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const infoId = useId()
  const { title, unit, labels, values, scope, takeaway, explanation } = plots[index]
  const max = unit === '%' ? 100 : Math.max(...values)
  const places = unit === '%' ? 0 : unit === 'cm' ? 1 : 2

  return <figure aria-label={`Measurements for ${study}`} onKeyDown={event => {
    if (event.key === 'Escape') setOpen(false)
  }}>
    <figcaption>
      <div className="metric">
        <strong>{title}</strong>
        <button type="button" className="info" aria-label={`How to read ${title.toLowerCase()}`}
          aria-expanded={open} aria-controls={infoId} onClick={() => setOpen(!open)}>
          <span aria-hidden="true">i</span>
        </button>
      </div>
      <div className="switch">
        <small>{index + 1} / {plots.length}</small>
        {([-1, 1] as const).map(step => {
          const direction = step < 0 ? 'Previous' : 'Next'
          return <button key={step} type="button" aria-label={`${direction} measurement for ${study}`}
            onClick={() => {
              setOpen(false)
              setIndex((index + step + plots.length) % plots.length)
            }}>
            <Arrow direction={step < 0 ? 'left' : 'right'} />
          </button>
        })}
      </div>
    </figcaption>
    <div className="explanation" id={infoId} hidden={!open}>{explanation}</div>
    <div aria-live="polite" aria-atomic="true">
      <span className="sr-only">{title}, {index + 1} of {plots.length}. </span>
      <div className="takeaway">{takeaway}</div>
      <div className="scope">{scope}</div>
      {values.map((value, row) => (
        <div className="measure" key={labels[row]}>
          <div>{labels[row]} <b>{value.toFixed(places)}{places > 0 && unit !== '°' && ' '}{unit}</b></div>
          <div className="bar" style={{ width: `${100 * value / max}%` }} />
        </div>
      ))}
    </div>
  </figure>
}

function Research() {
  return <section id="research">
    <h2>Research</h2>
    {studies.map(study => <article className="study" key={study.id} id={study.id}>
      <div>
        <div className="affiliation"><strong>{study.institution}</strong> <span>{study.date}</span></div>
        <h3>{study.title}</h3>
        <p>{study.summary}</p>
        <details>
          <summary>Research notes</summary>
          {study.notes.map(note => <p key={note}>{note}</p>)}
        </details>
      </div>
      <Plot plots={study.plots} study={study.title} />
    </article>)}
    <div className="papers">
      <h3>Papers &amp; preprints</h3>
      <ul>
        {papers.map(paper => <li key={paper.title}>
          <div>
            {paper.href ? <Link href={paper.href} label={paper.title} /> : paper.title}
            {paper.repo && <Link className="code" href={`${profile.github}/${paper.repo}`} label="Code" />}
          </div>
          <span>{paper.status}</span>
        </li>)}
      </ul>
    </div>
  </section>
}

function ProjectLinks({ project }: { project: Project }) {
  return <div className="project-links">
    <Link href={`${profile.github}/${project.repo}`} label="GitHub" />
    {project.extra && <Link href={project.extra[1]} label={project.extra[0]} />}
  </div>
}

function ProjectRow({ project }: { project: Project }) {
  return <article className="project-row">
    <div className="project-info">
      <h3>{project.title}</h3><span>{project.period}</span>
      <ProjectLinks project={project} />
    </div>
    <p>{project.summary}</p>
  </article>
}

function ProjectFeature({ project, children }: { project: Project; children: ReactNode }) {
  return <article className="feature">
    <div>
      <span>{project.period}</span>
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
      <ProjectLinks project={project} />
    </div>
    {children}
  </article>
}

function StillProject({ project, children }: { project: Project; children: ReactNode }) {
  return <article className="project-info">
    {children}
    <span>{project.period}</span>
    <h3>{project.title}</h3>
    <p>{project.summary}</p>
    <ProjectLinks project={project} />
  </article>
}

function Projects() {
  return <section id="work">
    <h2>Projects</h2>
    <ProjectFeature project={spline}><SplineFigure /></ProjectFeature>
    <ProjectFeature project={patchProof}><PatchFigure /></ProjectFeature>
    <ProjectFeature project={orderBook}><OrderBookFigure /></ProjectFeature>
    <div className="stills">
        <StillProject project={finDash}><FinDashGallery /></StillProject>
        <StillProject project={drone}>
          <a href="/projects/drone.jpg" target="_blank" rel="noreferrer" aria-label={`Open full-size image of ${drone.title}`}>
            <img src="/projects/drone.jpg" loading="lazy"
              alt="Simulated drone camera with the tracked gate outlined in green and its corners marked in yellow" />
          </a>
        </StillProject>
    </div>
    <ProjectFeature project={sphereShield}>
      <figure className="sphere-demo">
        <video controls playsInline muted preload="none" poster="/demos/sphere.webp"
          src="/demos/sphere.mp4" aria-label="SphereShield robot arm collision and corrected pose in PyBullet"
          aria-describedby="sphere-caption" />
        <figcaption id="sphere-caption">Red marks where the arm collides with itself. The animation moves from that pose to one that passed the collision check.</figcaption>
      </figure>
    </ProjectFeature>
    <details className="archive">
      <summary>More projects ({archive.length})</summary>
      {archive.map(project => <ProjectRow project={project} key={project.repo} />)}
    </details>
  </section>
}

function About() {
  return <section id="about">
    <h2>About me</h2>
    <div className="background">
      <div id="campus">
        <h3>At UT Austin</h3>
        <p>I’m working toward a B.S. in Computer Science and a minor in Robotics. I’m in the Robotics Honors Program, with a 4.0 GPA and an expected graduation date of May 2029.</p>
        <p>I joined two robotics teams in September 2026. On the Raytheon AVC software team at <strong>Texas Aerial Robotics</strong>, I tested how a five-joint arm tracks a path in Gazebo when you halve the physics step from 1 ms to 0.5 ms.</p>
        <p>I’m also a state estimation and perception engineer at <strong>Texas Humanoids</strong>, where I’m setting up our ROS 2 and OpenCV tools.</p>
      </div>
      <div id="experience">
        <h3>Before college</h3>
        <p>I spent three summers (2023–25) as a machine learning intern at <strong>Calimatic Ed Tech</strong>. I deployed a Python search and question-answering service on Azure and automated lead tracking with n8n.</p>
        <p>In 2025, my <strong>Young Investors Society</strong> team made the global top 24 out of 650+ teams. After 100 hours researching Arista Networks, I got to pitch it in New York.</p>
        <p>I also co-founded Rouse High School’s <strong>Science Olympiad</strong> team, which grew to over 150 members, and taught math to more than 100 students through the <strong>North South Foundation</strong>.</p>
      </div>
    </div>
  </section>
}

function App() {
  return <div id="top">
    <a href="#research" className="skip">Skip to research</a>
    <Header />
    <main>
      <Introduction />
      <Research />
      <Projects />
      <About />
      <section id="contact">
        <h2>Get in touch</h2>
        <p>I’m looking for a summer 2027 internship in robotics or software engineering.</p>
        <Link href={`mailto:${profile.email}`} label="Email">{profile.email} <Arrow /></Link>
      </section>
    </main>
    <footer>
      <span>Austin, TX &nbsp;·&nbsp; Updated December 2026</span>
      <a href="#top">Back to top <Arrow direction="up" /></a>
    </footer>
  </div>
}

export default App
