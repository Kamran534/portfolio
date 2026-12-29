import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// On Vercel, api/chat.ts is a function. This runs the same file under `npm run dev`.
function devApi(): Plugin {
  return {
    name: 'dev-api',
    configureServer(server) {
      server.middlewares.use('/api/chat', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          return res.end()
        }
        const chunks: Buffer[] = []
        for await (const chunk of req) chunks.push(chunk as Buffer)
        const { POST } = (await server.ssrLoadModule('/api/chat.ts')) as typeof import('./api/chat')
        const reply = await POST(new Request('http://localhost/api/chat', {
          method: 'POST',
          headers: { origin: req.headers.origin ?? '', host: req.headers.host ?? '' },
          body: Buffer.concat(chunks),
        }))
        res.statusCode = reply.status
        res.setHeader('Content-Type', 'application/json')
        res.end(await reply.text())
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'GEMINI_')
  for (const [name, value] of Object.entries(env)) process.env[name] ??= value
  return { plugins: [react(), tailwindcss(), devApi()] }
})
