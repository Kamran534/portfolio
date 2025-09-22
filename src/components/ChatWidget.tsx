import { useState } from 'react'
import Chatbot from './Chatbot'

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        className={`chat-fab${open ? ' is-open' : ''}`}
        aria-label={open ? 'Close chat' : 'Open chat'}
        onClick={() => setOpen(!open)}
      >
        {open ? '×' : (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M21 12c0 4.418-4.03 8-9 8-1.048 0-2.053-.155-2.988-.44L3 20l1.06-3.18C3.399 15.68 3 14.37 3 13c0-4.418 4.03-8 9-8s9 3.582 9 8z" stroke="currentColor" strokeWidth="1.6" fill="none"/>
            <circle cx="8" cy="12" r="1" fill="currentColor"/>
            <circle cx="12" cy="12" r="1" fill="currentColor"/>
            <circle cx="16" cy="12" r="1" fill="currentColor"/>
          </svg>
        )}
      </button>

      {open && (
        <div className="chat-overlay" role="dialog" aria-modal="true" aria-label="Chat window">
          <div className="chat-window">
            <div className="chat-window-header">
              <div className="chat-window-title">
                <span className="dot" />
                <span>Chat with Kamran</span>
              </div>
              <button className="chat-close" onClick={() => setOpen(false)} aria-label="Close">×</button>
            </div>
            <div className="chat-window-body chat-window-body--widget">
              <Chatbot variant="widget" />
            </div>
          </div>
        </div>
      )}
    </>
  )
}


