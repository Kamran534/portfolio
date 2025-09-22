import portrait from '../assets/mockup/my pic.jpg'

export default function About() {
  return (
    <section id="about" className="about-root">
      <div className="about-container">
        <div className="about-media">
          <div className="about-photo-frame">
            <img src={portrait} alt="Portrait" className="about-photo" />
            <div className="about-photo-border" aria-hidden="true" />
          </div>
        </div>
        <div className="about-content">
          <h2 className="about-title">About Me</h2>
          <p className="about-text">
            Full-stack MERN Developer with expertise in React/Next.js, Node.js, Express.js, and MongoDB. Experienced in building scalable web applications, REST APIs, and implementing secure authentication using modern tools such as Redux Toolkit, Docker, and GitHub Actions. Committed to writing clean, maintainable code and delivering high-performance, user-centric solutions.
          </p>
          <div className="about-actions">
            <a href="#contact" className="btn btn-gradient about-btn">Hire Me</a>
            <a href="#resume" className="btn about-btn ghost">Resume</a>
          </div>
        </div>
      </div>
    </section>
  )
}


