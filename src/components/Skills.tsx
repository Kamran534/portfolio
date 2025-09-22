import { useMemo, useState } from 'react'
import {
  Atom,
  FileCode,
  Braces,
  Wind,
  LayoutGrid,
  PanelsTopLeft,
  RefreshCcw,
  GitBranch,
  Server,
  Database,
  Cloud,
  Network,
  Workflow,
  Box,
  Command,
  Zap
} from 'lucide-react'

type Skill = { name: string; level: number }

const iconFor = (name: string) => {
  const n = name.toLowerCase()
  if (n.includes('html')) return <FileCode size={18} aria-hidden="true" />
  if (n === 'css') return <Braces size={18} aria-hidden="true" />
  if (n.includes('javascript')) return <FileCode size={18} aria-hidden="true" />
  if (n.includes('react')) return <Atom size={18} aria-hidden="true" />
  if (n.includes('next')) return <Command size={18} aria-hidden="true" />
  if (n.includes('tailwind')) return <Wind size={18} aria-hidden="true" />
  if (n.includes('material')) return <LayoutGrid size={18} aria-hidden="true" />
  if (n.includes('shadcn')) return <PanelsTopLeft size={18} aria-hidden="true" />
  if (n.includes('redux-saga') || n.includes('saga')) return <Workflow size={18} aria-hidden="true" />
  if (n.includes('redux') && n.includes('query')) return <Network size={18} aria-hidden="true" />
  if (n.includes('redux')) return <RefreshCcw size={18} aria-hidden="true" />
  if (n.includes('fetch')) return <Zap size={18} aria-hidden="true" />
  if (n.includes('axios')) return <Zap size={18} aria-hidden="true" />

  if (n.includes('node')) return <Server size={18} aria-hidden="true" />
  if (n.includes('express')) return <Server size={18} aria-hidden="true" />
  if (n.includes('mongo')) return <Database size={18} aria-hidden="true" />
  if (n.includes('rest')) return <Network size={18} aria-hidden="true" />

  if (n.includes('git')) return <GitBranch size={18} aria-hidden="true" />
  if (n.includes('vercel')) return <Cloud size={18} aria-hidden="true" />
  if (n.includes('netlify')) return <Cloud size={18} aria-hidden="true" />
  if (n.includes('amplify')) return <Cloud size={18} aria-hidden="true" />
  if (n.includes('ci')) return <Box size={18} aria-hidden="true" />

  if (n.includes('data structures')) return <Box size={18} aria-hidden="true" />
  if (n.includes('algorithms')) return <Workflow size={18} aria-hidden="true" />
  if (n.includes('system design')) return <Server size={18} aria-hidden="true" />
  if (n.includes('debug')) return <Zap size={18} aria-hidden="true" />

  if (n.includes('ui/ux')) return <LayoutGrid size={18} aria-hidden="true" />
  if (n.includes('testing') || n.includes('jest')) return <Box size={18} aria-hidden="true" />
  if (n.includes('documentation')) return <FileCode size={18} aria-hidden="true" />
  if (n.includes('communication')) return <PanelsTopLeft size={18} aria-hidden="true" />
  if (n.includes('clerk')) return <Cloud size={18} aria-hidden="true" />
  return <FileCode size={18} aria-hidden="true" />
}

export default function Skills() {
  const tabs = useMemo(() => ['Frontend', 'Backend', 'DevOps', 'Problem Solving', 'Others'], [])

  const data = useMemo<Record<string, Skill[]>>(() => ({
    Frontend: [
      { name: 'HTML', level: 95 },
      { name: 'CSS', level: 90 },
      { name: 'JavaScript', level: 96 },
      { name: 'React', level: 90 },
      { name: 'Next.js', level: 87 },
      { name: 'Tailwind CSS', level: 85 },
      { name: 'Material UI', level: 78 },
      { name: 'shadcn/ui', level: 75 },
      { name: 'Redux', level: 80 },
      { name: 'Redux Toolkit', level: 80 },
      { name: 'RTK Query', level: 90 },
      { name: 'Redux-Saga', level: 80 },
      { name: 'Fetch API', level: 88 },
      { name: 'Axios', level: 86 },
    ],
    Backend: [
      { name: 'Node.js', level: 90 },
      { name: 'Express', level: 88 },
      { name: 'NestJS', level: 82 },
      { name: 'MongoDB', level: 84 },
      { name: 'PostgreSQL', level: 80 },
      { name: 'Prisma', level: 82 },
      { name: 'Mongoose', level: 80 },
      { name: 'Neon', level: 76 },
      { name: 'Supabase', level: 78 },
      { name: 'JWT', level: 86 },
      { name: 'REST API', level: 90 },
      { name: 'S3 Bucket', level: 74 },
      { name: 'Cloudinary', level: 78 },
    ],
    DevOps: [
      { name: 'Git & GitHub', level: 88 },
      { name: 'Vercel', level: 82 },
      { name: 'Docker & Docker Hub', level: 82 },
    //   { name: '', level: 78 },
      { name: 'Docker Model Runner', level: 74 },
      { name: 'Netlify', level: 78 },
      { name: 'AWS Amplify', level: 78 },
      { name: 'CI Basics', level: 72 },
    ],
    'Problem Solving': [
      { name: 'Data Structures', level: 85, logo: 'DS' },
      { name: 'Algorithms', level: 82, logo: 'A' },
      //   { name: 'System Design (Basics)', level: 70, logo: 'SD' },
      { name: 'LeetCode', level: 80, logo: 'LC' },
      { name: 'Debugging', level: 88, logo: '🔎' },
    ],
    Others: [
      { name: 'UI/UX Basics', level: 76, logo: 'UX' },
    //   { name: 'Testing (Jest)', level: 68, logo: 'JT' },
      { name: 'Documentation', level: 80, logo: 'Doc' },
      { name: 'Communication', level: 90, logo: '💬' },
      { name: 'Clerk (Auth & Billing)', level: 85, logo: 'CL' },
    ]
  }), [])

  const [active, setActive] = useState<string>(tabs[0])
  const skills = data[active]
  const [expanded, setExpanded] = useState(false)
  const LIMIT = 12
  const visible = expanded ? skills : skills.slice(0, LIMIT)

  return (
    <section id="skills" className="skills-root" aria-labelledby="skills-title">
      <div className="skills-container">
        <header className="skills-header">
          <h2 id="skills-title" className="skills-title">Skills</h2>
          <p className="skills-subtitle">Technologies I work with</p>
        </header>

        <nav className="skills-tabs" aria-label="Skill categories">
          {tabs.map(tab => (
            <button
              key={tab}
              type="button"
              className={["skills-tab", active === tab ? 'is-active' : ''].filter(Boolean).join(' ')}
              onClick={() => setActive(tab)}
              aria-pressed={active === tab}
            >{tab}</button>
          ))}
        </nav>

        <div className="skills-grid">
          {visible.map(s => {
            const topSet = new Set([
              'JavaScript','Next.js','RTK Query','shadcn/ui','Tailwind CSS',
              'NestJS','PostgreSQL','Prisma','Neon','Supabase',
              'Git & GitHub', "Docker & Docker Hub",'Docker Model Runner','LeetCode',
              'Clerk (Auth & Billing)'
            ])
            const isTop = topSet.has(s.name)
            return (
            <article key={s.name} className={["skill-card", isTop ? 'is-top' : ''].filter(Boolean).join(' ')}>
              <div className="skill-top">
                <div className="skill-logo" aria-hidden="true">{iconFor(s.name)}</div>
                <div className="skill-name">{s.name}</div>
              </div>
              <div className="skill-bar" role="progressbar" aria-valuenow={s.level} aria-valuemin={0} aria-valuemax={100} aria-label={`${s.name} proficiency`}>
                <span className="skill-bar-fill" style={{ width: `${s.level}%` }} />
              </div>
              {/* <div className="skill-level">{s.level}%</div> */}
            </article>
          )})}
        </div>

        {skills.length > LIMIT && (
          <div className="skills-toggle">
            <button
              type="button"
              className={["btn","btn-outline","btn-sm","skills-toggle-btn", expanded ? 'is-open' : ''].join(' ')}
              aria-expanded={expanded}
              onClick={() => setExpanded(v => !v)}
            >
              {expanded ? 'Show less' : 'Show more'}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}


