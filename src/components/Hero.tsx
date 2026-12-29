import { useEffect, useState } from 'react'
import mockup from '../assets/hero/developer.png'

export default function Hero() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 6)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <div id="home" className="hero-root">
      <header className={`nav${isScrolled ? ' scrolled' : ''}${isMenuOpen ? ' open' : ''}`}>
        <div className="logo">Kamran</div>

        <button
          className={`nav-toggle${isMenuOpen ? ' active' : ''}`}
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className="bar" />
          <span className="bar" />
          <span className="bar" />
        </button>

        <nav id="primary-navigation" className="nav-links" onClick={closeMenu}>
          <a href="#home" className="active">Home</a>
          <a href="#about">About Me</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#contact" className="btn btn-gradient nav-contact-mobile">Contact</a>
        </nav>

        <a href="#contact" className="btn btn-gradient nav-cta" onClick={closeMenu}>Contact</a>
      </header>

      <section className="hero">
        <div className="hero-grid">
          <div className="hero-left">
            <p className="eyebrow">I'm a</p>
            <h1 className="title">
              <span>Full Stack</span>
              <span>Software</span>
              <span>Developer</span>
            </h1>
            <div className="cta-row">
              <a href="#portfolio" className="btn btn-gradient lg">Previous Projects</a>
            </div>
          </div>

          <div className="hero-right">
            <div className="mockup-stage" aria-hidden="true">
              <img src={mockup} alt="Portfolio mockup" className="mockup-img" />
              <div className="mockup-shadow" />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}


