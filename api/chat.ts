// The chat assistant's server side: a Vercel Function at /api/chat.
// It keeps the Gemini key off the public site. The dev server runs the same file (see vite.config.ts).

type ChatMessage = { role: 'user' | 'assistant'; content: string }

const MAX_MESSAGES = 12
const MAX_QUESTION = 500
const MAX_REPLY = 4000
const DEFAULT_MODEL = 'gemini-flash-latest'

const ABOUT_KAMRAN = `You are Kamran's site assistant. Only answer questions about Kamran and the content of this portfolio:
- Role: Full Stack Developer in Manawan, Lahore.
- Projects: Video to Text Generator, GenioAI, AI Deepfake Detection, Weather App, Social Media Dashboard, Task Manager App, E-Commerce Platform, LeetCode User API.
- Skills: frontend, backend, DevOps, problem solving.
- Experience: MERN Stack Developer at TM Dev Agency, Aug 2024 to Feb 2025.
- Contact: phone +92 341 1334989, email kamran534055@gmail.com.
If asked anything outside this scope, politely refuse and point back to the portfolio. Never invent facts.`

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } })

function parseMessages(body: unknown): ChatMessage[] | null {
  const list = (body as { messages?: unknown } | null)?.messages
  if (!Array.isArray(list) || !list.length || list.length > MAX_MESSAGES) return null
  const messages: ChatMessage[] = []
  for (const item of list as Partial<ChatMessage>[]) {
    if (item?.role !== 'user' && item?.role !== 'assistant') return null
    const limit = item.role === 'user' ? MAX_QUESTION : MAX_REPLY
    if (typeof item.content !== 'string' || !item.content.trim() || item.content.length > limit) return null
    messages.push({ role: item.role, content: item.content })
  }
  // Gemini expects the conversation to open and close with the visitor; the site's greeting comes first.
  while (messages[0]?.role === 'assistant') messages.shift()
  return messages[messages.length - 1]?.role === 'user' ? messages : null
}

// Browsers name the page that asks. Another website's page may not spend this site's quota.
function fromAnotherSite(request: Request): boolean {
  const origin = request.headers.get('origin')
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host')
  return Boolean(origin && host && origin !== `https://${host}` && origin !== `http://${host}`)
}

export async function POST(request: Request): Promise<Response> {
  if (fromAnotherSite(request)) return json(403, { error: 'Not allowed' })
  const messages = parseMessages(await request.json().catch(() => null))
  if (!messages) return json(400, { error: 'Invalid messages' })

  const key = process.env.GEMINI_API_KEY
  if (!key) {
    console.error('chat: GEMINI_API_KEY is not set')
    return json(503, { error: 'The assistant is not set up' })
  }

  const model = process.env.GEMINI_MODEL || DEFAULT_MODEL
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: ABOUT_KAMRAN }] },
        contents: messages.map((m) => ({ role: m.role === 'user' ? 'user' : 'model', parts: [{ text: m.content }] })),
        generationConfig: { maxOutputTokens: 2048 },
      }),
      signal: AbortSignal.timeout(20_000),
    })
    if (!res.ok) {
      console.error(`chat: Gemini answered ${res.status}`)
      return json(502, { error: 'The assistant could not answer' })
    }
    const data = (await res.json()) as { candidates?: { content?: { parts?: { text?: string }[] } }[] }
    const reply = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? '').join('').trim()
    if (!reply) return json(502, { error: 'The assistant could not answer' })
    return json(200, { reply: reply.slice(0, MAX_REPLY) })
  } catch (error) {
    console.error('chat: Gemini could not be reached', error instanceof Error ? error.name : '')
    return json(502, { error: 'The assistant could not answer' })
  }
}
