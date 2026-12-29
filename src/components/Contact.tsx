import { useState } from 'react'
import { profile } from '../data/profile'
import { contactMailto } from '../lib/contact'

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'opened'>('idle')

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const field = (name: string) => String(data.get(name) ?? '')
    window.location.href = contactMailto(profile.email, { name: field('name'), email: field('email'), message: field('message') })
    setStatus('opened')
  }

  return (
    <section id="contact" className="contact-root" aria-labelledby="contact-title">
      <div className="contact-container">
        <header className="contact-header">
          <h2 id="contact-title" className="contact-title">Contact</h2>
          <p className="contact-subtitle">Let's build something great together</p>
        </header>

        <div className="contact-grid">
          <form className="contact-form" onSubmit={onSubmit}>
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
              <textarea id="message" name="message" required maxLength={1200} placeholder="Tell me about your project" rows={4} />
            </div>
            <button type="submit" className="btn btn-gradient send-btn">Send Message</button>
            {status === 'opened' && <p className="form-note" role="status">Your email app should open with the message. Press send there, or write to {profile.email}.</p>}
          </form>

          <aside className="contact-info">
            <div className="info-card">
              <p className="info-title">Direct contact</p>
              <ul className="info-list">
                <li><span className="badge">Phone</span> <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a></li>
                <li><span className="badge">Email</span> <a href={`mailto:${profile.email}`}>{profile.email}</a></li>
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


