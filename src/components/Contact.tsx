import { useState } from 'react'

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sent'>('idle')

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    // For now, simulate submit
    console.log('Contact submit', Object.fromEntries(data.entries()))
    setStatus('sent')
    form.reset()
  }

  return (
    <section id="contact" className="contact-root" aria-labelledby="contact-title">
      <div className="contact-container">
        <header className="contact-header">
          <h2 id="contact-title" className="contact-title">Contact</h2>
          <p className="contact-subtitle">Let's build something great together</p>
        </header>

        <div className="contact-grid">
          <form className="contact-form" onSubmit={onSubmit} noValidate>
            <div className="field">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" type="text" required placeholder="Your name" />
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" required placeholder="you@example.com" />
            </div>
            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" required placeholder="Tell me about your project" rows={4} />
            </div>
            <button type="submit" className="btn btn-gradient send-btn">Send Message</button>
            {status === 'sent' && <p className="form-note" role="status">Thanks! I will get back to you soon.</p>}
          </form>

          <aside className="contact-info">
            <div className="info-card">
              <p className="info-title">Direct contact</p>
              <ul className="info-list">
                <li><span className="badge">Phone</span> <a href="tel:+923411334989">+92 3411334989</a></li>
                <li><span className="badge">Email</span> <a href="mailto:kamran534055@mail.com">kamran534055@mail.com</a></li>
              </ul>
            </div>

            <div className="map-card">
              <p className="info-title">Location</p>
              <div className="map-embed" role="img" aria-label="Map of Lahore, Manawan">
                <iframe
                  title="Lahore Manawan Map"
                  src="https://www.google.com/maps?q=Manawan%2C%20Lahore&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}


