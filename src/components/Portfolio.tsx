import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import ProjectLinks from './ProjectLinks'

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
                    <div className="card-meta" />
                  </li>
                )
              })}
            </ul>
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
                <ProjectLinks project={current} />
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


