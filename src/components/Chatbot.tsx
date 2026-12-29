import { useEffect, useRef, useState } from 'react'
import { askAssistant, type ChatMessage } from '../lib/chat'

export default function Chatbot() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: 'Hi! Ask me anything about Kamran and the content on this site.' }
  ])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages])

  const send = async () => {
    if (!input.trim() || busy) return
    const next: ChatMessage[] = [...messages, { role: 'user', content: input.trim() }]
    setMessages(next)
    setInput('')
    setBusy(true)
    try {
      const reply = await askAssistant(next)
      setMessages([...next, { role: 'assistant', content: reply }])
    } catch (err) {
      console.error(err)
      setMessages([...next, { role: 'assistant', content: 'Sorry, I could not answer that right now. You can use the contact section instead.' }])
    } finally {
      setBusy(false)
    }
  }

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
          maxLength={500}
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
