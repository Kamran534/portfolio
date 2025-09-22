import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import deepfakeImg from '../assets/projects/deepfake detection system.png'
import weatherAppImg from '../assets/projects/weather app.png'
import socialDashboardImg from '../assets/projects/social media dashboard.png'
import taskManagerImg from '../assets/projects/task manager app.png'
import ecommerceImg from '../assets/projects/ecommerce.png'
type Project = {
  id: string
  title: string
  category: string
  image: string
  description?: string
  tags?: string[]
  liveUrl?: string
  codeUrl?: string
}

const projects: Project[] = [
  {
    id: 'p0',
    title: 'AI Powered Deepfake Detection System',
    category: 'AI / Computer Vision',
    image: deepfakeImg,
    description:
      'End-to-end system to detect manipulated audio/video using CNN-based spatial cues and spectrogram analysis for audio. Includes model training, inference API, and web dashboard.',
    tags: ['PyTorch', 'TensorFlow', 'OpenCV', 'Spectrograms', 'RestAPI', 'React'],
    liveUrl: '#',
    codeUrl: '#'
  },
  {
    id: 'p1',
    title: 'Weather App',
    category: 'Web App / UI',
    image: weatherAppImg,
    description:
      'Real-time forecasts dashboard with hourly and 7-day outlook, animated weather states, and location search. Built for clarity and quick scanning on desktop and mobile.',
    tags: ['React', 'TypeScript', 'REST API', 'Charts', 'Responsive UI'],
    liveUrl: '#',
    codeUrl: '#'
  },
  {
    id: 'p2',
    title: 'Social Media Dashboard',
    category: 'Analytics / Dashboard',
    image: socialDashboardImg,
    description:
      'Unified analytics for engagement, impressions, and follower growth across platforms. Includes time range filters, comparison views, and exportable reports.',
    tags: ['React', 'Recharts', 'Node API', 'JWT Auth', 'Export CSV'],
    liveUrl: '#',
    codeUrl: '#'
  },
  {
    id: 'p3',
    title: 'Task Manager App',
    category: 'Backend / API',
    image: taskManagerImg,
    description:
      'Workflow engine with projects, tasks, assignees, and activity logs. Offers webhooks, role-based access, and rate-limited endpoints with OpenAPI docs.',
    tags: ['Express', 'TypeScript', 'PostgreSQL', 'Prisma', 'RBAC', 'OpenAPI'],
    liveUrl: '#',
    codeUrl: '#'
  },
  {
    id: 'p4',
    title: 'E‑Commerce Platform',
    category: 'Web App / Commerce',
    image: ecommerceImg,
    description:
      'Headless storefront with product discovery, cart, checkout, and admin. Optimized for Core Web Vitals with server-side rendering and image CDN.',
    tags: ['Next.js', 'Stripe', 'Prisma', 'PostgreSQL', 'Tailwind'],
    liveUrl: '#',
    codeUrl: '#'
  }
]

export default function Portfolio() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const current = projects[currentIndex]
  const nextIndex = useMemo(() => (currentIndex + 1) % projects.length, [currentIndex])

  return (
    <section id="portfolio" className="portfolio-root">
      <div className="portfolio-container">
        <h2 className="portfolio-title">Portfolio</h2>
        <p className="portfolio-subtitle">Selected work spanning AI, product engineering, and UI explorations.</p>

        <div className="portfolio-split">
          <div className="cards-column">
            <ul className="cards cards--active" aria-label="Project cards">
              {projects.map((p, idx) => {
                const classNames = ['card'] as string[]
                if (idx === currentIndex) classNames.push('card--current')
                else if (idx === nextIndex) classNames.push('card--next')
                else if (idx < currentIndex) classNames.push('card--out')

                return (
                  <li
                    key={p.id}
                    className={classNames.join(' ')}
                    onClick={() => setCurrentIndex(idx)}
                    aria-current={idx === currentIndex}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') setCurrentIndex(idx)
                    }}
                  >
                    <div className="card-media">
                      <img src={p.image} alt={p.title} />
                    </div>
                    <div className="card-meta">
                      {/* <p className="project-category">{p.category}</p> */}
                      {/* <h3 className="project-title">{p.title}</h3> */}
                    </div>
                  </li>
                )
              })}
            </ul>
            {/* <div className="cards-controls">
              <button className="btn btn-outline btn-sm" onClick={() => setCurrentIndex((currentIndex - 1 + projects.length) % projects.length)} aria-label="Previous project">Prev</button>
              <button className="btn btn-gradient btn-sm" onClick={() => setCurrentIndex((currentIndex + 1) % projects.length)} aria-label="Next project">Next</button>
            </div> */}
          </div>

          <aside className="details-column" aria-live="polite">
            <div className="details-panel">
              <div className="details-content">
                <p className="project-category">{current.category}</p>
                <h3 className="project-title">{current.title}</h3>
                <p className="project-desc">{current.description ?? `Concept design exploring layout, color, and interaction patterns for a ${current.category.toLowerCase()}.`}</p>
                {current.tags && current.tags.length > 0 && (
                  <ul className="tag-list">
                    {current.tags.map(tag => (
                      <li className="tag" key={tag}>{tag}</li>
                    ))}
                  </ul>
                )}
                <div className="project-actions">
                  <a
                    href={current.liveUrl ?? '#'}
                    className="btn btn-gradient btn-sm btn-glow"
                    target="_blank"
                    rel="noreferrer"
                    aria-disabled={!current.liveUrl}
                    onClick={(e) => { if (!current.liveUrl) e.preventDefault() }}
                  >Live</a>
                  <a
                    href={current.codeUrl ?? '#'}
                    className="btn btn-outline btn-sm btn-glow-green"
                    target="_blank"
                    rel="noreferrer"
                    aria-disabled={!current.codeUrl}
                    onClick={(e) => { if (!current.codeUrl) e.preventDefault() }}
                  >GitHub</a>
                </div>
              </div>
            </div>
          </aside>
        </div>

        <div className="portfolio-actions">
          <Link to="/projects" className="btn btn-gradient">View More Projects</Link>
        </div>
      </div>
    </section>
  )
}


