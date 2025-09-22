import { useEffect, useMemo, useRef, useState } from 'react'
import { GoogleGenerativeAI } from '@google/generative-ai'

type Message = { role: 'user' | 'assistant'; content: string }

type ChatbotProps = {
  variant?: 'page' | 'widget'
}

export default function Chatbot({ variant = 'page' }: ChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Hi! Ask me anything about Kamran and the content on this site.' }
  ])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const listRef = useRef<HTMLDivElement>(null)

  const siteContext = useMemo(() => {
    return `You are Kamran's site assistant. Only answer questions about Kamran and the content present on this portfolio: roles (Full Stack Developer), projects (AI Deepfake Detection, Weather App, Social Dashboard, Task Manager API, E‑Commerce), skills (frontend, backend, devops, problem solving), experience (MERN Stack Developer – TM Dev Agency, Aug 2024 – Feb 2025), contact (phone +92 3411334989, email kamran534055@mail.com), and location Lahore, Manawan. If asked anything outside this scope, politely refuse and redirect to portfolio topics.`
  }, [])

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages])

  const send = async () => {
    if (!input.trim() || busy) return
    const userMsg: Message = { role: 'user', content: input.trim() }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    try {
      setBusy(true)
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY
      if (!apiKey) throw new Error('Missing VITE_GEMINI_API_KEY')
      const genAI = new GoogleGenerativeAI(apiKey)
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })
      const history = messages.map(m => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}`).join('\n')
      const prompt = `${siteContext}\n\nConversation so far:\n${history}\nUser: ${userMsg.content}\nAssistant:`
      const result = await model.generateContent(prompt)
      const text = result.response.text()
      setMessages(prev => [...prev, { role: 'assistant', content: text }])
    } catch (err: any) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, I could not process that right now.' }])
      console.error(err)
    } finally {
      setBusy(false)
    }
  }

  if (variant === 'widget') {
    return (
      <div className="chat-widget" role="region" aria-label="Chat conversation">
        <div className="chat-thread" ref={listRef}>
          {messages.map((m, i) => (
            <div key={i} className={["chat-bubble", m.role].join(' ')}>
              <p>{m.content}</p>
            </div>
          ))}
        </div>
        <div className="chat-composer">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Type a message"
            onKeyDown={e => { if (e.key === 'Enter') send() }}
            aria-label="Message input"
          />
          <button className="chat-send" onClick={send} disabled={busy} aria-label="Send message">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M3.4 20.6L21 12 3.4 3.4l2.7 6.9 8.5 1.7-8.5 1.7-2.7 6.9z" fill="currentColor"/>
            </svg>
          </button>
        </div>
      </div>
    )
  }

  return (
    <section id="chat" className="chat-root" aria-labelledby="chat-title">
      <div className="chat-container">
        <header className="chat-header">
          <h2 id="chat-title" className="chat-title">Chat with me</h2>
          <p className="chat-subtitle">Assistant answers only about this site and Kamran.</p>
        </header>
        <div className="chat-panel">
          <div className="chat-messages" ref={listRef}>
            {messages.map((m, i) => (
              <div key={i} className={["chat-msg", m.role].join(' ')}>
                <p>{m.content}</p>
              </div>
            ))}
          </div>
          <div className="chat-input">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask about skills, projects, experience..."
              onKeyDown={e => { if (e.key === 'Enter') send() }}
            />
            <button className="btn btn-gradient" onClick={send} disabled={busy}>Send</button>
          </div>
        </div>
      </div>
    </section>
  )
}


