import { useMemo, useState } from 'react'
import { projects } from '../data/projects'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'

export default function AllProjects() {
  const [activeFilter, setActiveFilter] = useState<string>('All')

  const tabs = useMemo(() => ['All', 'AI', 'Web App', 'Open Source', 'Express App'], [])

  const groupForProject = (p: (typeof projects)[number]): 'AI' | 'Web App' | 'Open Source' | 'Express App' => {
    const category = p.category.toLowerCase()
    const tags = (p.tags ?? []).map(t => t.toLowerCase())
    if (category.includes('ai') || category.includes('computer vision') || tags.includes('pytorch') || tags.includes('tensorflow')) return 'AI'
    if (category.includes('backend') || category.includes('api') || tags.includes('express')) return 'Express App'
    if (category.includes('web') || category.includes('dashboard') || category.includes('commerce')) return 'Web App'
    if (category.includes('open source') || category.includes('npm') || tags.includes('npm') || tags.includes('package') || tags.includes('open source')) return 'Open Source'
    return 'Web App'
  }

  const filtered = useMemo(() => {
    if (activeFilter === 'All') return projects
    return projects.filter(p => groupForProject(p) === activeFilter)
  }, [activeFilter])

  return (
    <>
    <main className="portfolio-root">
      <section className="projects-hero">
        <div className="projects-hero-bg" aria-hidden="true">
          <span className="bubble" />
          <span className="bubble" />
          <span className="bubble" />
          <span className="bubble" />
          <span className="bubble" />
          <span className="bubble" />
        </div>
        <div className="portfolio-container">
          <div className="projects-hero-content">
            <div className="projects-hero-left">
              <div className="projects-hero-pane">
                <div className="projects-hero-text">
                  <h1 className="portfolio-title">All Projects</h1>
                  <p className="portfolio-subtitle">Explore designs, apps, and APIs — all in one place.</p>
                </div>
                <Link to="/" className="btn btn-outline btn-sm back-btn" aria-label="Go back to home">
                  <svg className="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Back
                </Link>
              </div>
            </div>
            
          </div>
        </div>
      </section>
      <div className="portfolio-container">
        <nav className="filter-tabs" aria-label="Project filters">
          {tabs.map(cat => (
            <button
              key={cat}
              type="button"
              className={['filter-tab', activeFilter === cat ? 'is-active' : ''].filter(Boolean).join(' ')}
              onClick={() => setActiveFilter(cat)}
              aria-pressed={activeFilter === cat}
            >
              {cat}
            </button>
          ))}
        </nav>
        <div className="portfolio-grid">
          {filtered.map(p => (
            <article className="project-card" key={p.id}>
              <div className="project-image-wrap">
                <img src={p.image} alt={p.title} className="project-image" />
              </div>
              <div className="project-meta">
                <p className="project-category">{p.category}</p>
                <h3 className="project-title">{p.title}</h3>
                {p.tags && (
                  <ul className="tag-list">
                    {p.tags.map(tag => (
                      <li className="tag" key={tag}>{tag}</li>
                    ))}
                  </ul>
                )}
                <div className="project-actions">
                  <a href={p.liveUrl ?? '#'} className="btn btn-gradient btn-sm btn-glow" target="_blank" rel="noreferrer" aria-disabled={!p.liveUrl} onClick={(e) => { if (!p.liveUrl) e.preventDefault() }}>Live</a>
                  <a href={p.codeUrl ?? '#'} className="btn btn-outline btn-sm btn-glow-green" target="_blank" rel="noreferrer" aria-disabled={!p.codeUrl} onClick={(e) => { if (!p.codeUrl) e.preventDefault() }}>GitHub</a>
                </div>
              </div>
            </article>
          ))}
          {filtered.length === 0 && (
            <div className="portfolio-empty" role="status" aria-live="polite">
              <p className="portfolio-empty-text">No projects found for this filter.</p>
            </div>
          )}
        </div>
      </div>
    </main>
    <Footer />
    </>
  )
}


