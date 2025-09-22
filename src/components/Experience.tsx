import { useMemo, useState } from 'react'

type ExperienceItem = {
  id: string
  dates: string
  role: string
  company?: string
  bullets: string[]
  tags: string[]
}

export default function Experience() {
  const items = useMemo<ExperienceItem[]>(() => [
    {
      id: 'exp-1',
      dates: 'Aug 2024 – Feb 2025',
      role: 'MERN Stack Developer – TM Dev Agency',
      bullets: [
        'Led development of a trading app for web and mobile using React.js, Next.js, Node.js, and MongoDB.',
        'Built and integrated REST APIs for real-time trading operations, improving data handling efficiency.',
        'Optimized frontend with Redux Toolkit and responsive UI, improving load times by 20%.'
      ],
      tags: ['React', 'Next.js', 'Node.js', 'MongoDB', 'Redux Toolkit', 'REST API']
    },
    // {
    //   id: 'exp-2',
    //   dates: 'Mar 2023 – Jul 2024',
    //   role: 'Frontend Developer – Freelance',
    //   bullets: [
    //     'Delivered responsive dashboards and landing pages with React and TypeScript.',
    //     'Implemented component libraries and design systems for consistency and speed.',
    //     'Improved Lighthouse performance scores to 90+ via image optimization and code-splitting.'
    //   ],
    //   tags: ['React', 'TypeScript', 'Vite', 'Design System', 'Performance']
    // }
  ], [])

  const [expanded, setExpanded] = useState(false)

  const visible = expanded ? items : items.slice(0, 1)

  return (
    <section id="experience" className="experience-root" aria-labelledby="experience-title">
      <div className="experience-container">
        <header className="experience-header">
          <h2 id="experience-title" className="experience-title">Experience</h2>
          <p className="experience-subtitle">Recent roles and responsibilities</p>
        </header>

        <ol className="timeline" role="list" aria-live="polite">
          {visible.map((e) => (
            <li className="timeline-item" key={e.id}>
              <div className="timeline-node" aria-hidden="true" />
              <article className="exp-card">
                <div className="exp-meta">
                  <span className="exp-dates">{e.dates}</span>
                  <h3 className="exp-role">{e.role}</h3>
                </div>
                <ul className="exp-points">
                  {e.bullets.map((b, i) => <li key={i}>{b}</li>)}
                </ul>
                <ul className="exp-tags" aria-label="Technologies used">
                  {e.tags.map(t => <li key={t}>{t}</li>)}
                </ul>
              </article>
            </li>
          ))}
        </ol>

        {items.length > 1 && (
          <div className="experience-toggle">
            <button
              type="button"
              className={['btn','btn-outline','btn-sm','exp-toggle-btn', expanded ? 'is-open' : ''].join(' ')}
              aria-expanded={expanded}
              onClick={() => setExpanded(v => !v)}
            >
              {expanded ? 'Show less' : `Show ${items.length - 1} more`}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}


