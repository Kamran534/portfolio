export type ChatMessage = { role: 'user' | 'assistant'; content: string }

// Asks the assistant through api/chat.ts, which holds the Gemini key.
export async function askAssistant(messages: ChatMessage[]): Promise<string> {
  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages: messages.slice(-12) }),
  })
  if (!res.ok) throw new Error(`Chat answered ${res.status}`)
  const data = (await res.json()) as { reply: string }
  return data.reply
}
