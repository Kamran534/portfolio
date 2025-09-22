# Kamran’s Portfolio (React + TypeScript + Vite)

A modern, fast personal portfolio featuring projects, experience, skills, and a built‑in AI chat assistant. Built with React 19, TypeScript, and Vite.

## Features
- **Hero, About, Portfolio, Experience, Skills, Contact** sections
- **AI Chat Assistant** using Gemini with a floating chat widget and modern chat UI
- **Responsive** design and accessible semantics/ARIA
- **Routing** via `react-router-dom` (for additional pages like all projects)
- Clean component structure and modular CSS

## Tech Stack
- **Frontend**: React 19, TypeScript, Vite
- **UI**: CSS modules (plain CSS), `lucide-react` icons
- **3D (optional)**: `three`, `@react-three/fiber`, `@react-three/drei`
- **AI**: `@google/generative-ai` (Gemini)

## Getting Started
1. Clone and install dependencies
```bash
git clone <repo-url>
cd portfolio
pnpm install # or npm install / yarn
```

2. Create environment file
```bash
cp .env.example .env
# then set your Gemini key inside .env
```

3. Run the dev server
```bash
pnpm dev # or npm run dev
```

4. Build and preview
```bash
pnpm build && pnpm preview
```

## Environment Variables
- `VITE_GEMINI_API_KEY` (required): Google Generative AI API key used by the chat assistant.

Create `.env` in the project root:
```env
VITE_GEMINI_API_KEY=your_gemini_api_key
```

## Scripts
- `dev`: start Vite dev server
- `build`: type‑check and build for production
- `preview`: preview the production build
- `lint`: run ESLint

## Project Structure
```text
src/
  components/
    Hero.tsx
    About.tsx
    Portfolio.tsx
    Experience.tsx
    Skills.tsx
    Contact.tsx
    Footer.tsx
    Chatbot.tsx        # Chat logic and UI (page and widget variants)
    ChatWidget.tsx     # Floating FAB + dialog window embedding Chatbot (widget)
  pages/
    AllProjects.tsx
    SampleProjects.tsx
  styles/
    *.css              # Section styles + chat.css for widget
  data/
    projects.ts        # Portfolio project data
  App.tsx              # Home composition
  main.tsx             # React entry
```

## Chat Assistant
- Floating button opens a dialog with a modern chat layout.
- Input composer is fixed at the bottom; messages auto‑scroll.
- Chat answers only about Kamran and portfolio content.

If you fork this project, remember to set `VITE_GEMINI_API_KEY`.

## Deployment
Works on Vercel, Netlify, or any static host.
1. Set `VITE_GEMINI_API_KEY` in project env settings.
2. Build command: `npm run build`
3. Output directory: `dist`

## Accessibility
- Landmarks and labels for sections and dialog
- Keyboard support for chat input (Enter to send)

## Troubleshooting
- Chat not responding: ensure `VITE_GEMINI_API_KEY` is set and valid.
- Build errors about types: make sure you're on Node 18+ and dependencies are installed.

## License
This project is provided as‑is for personal portfolio use. Replace content and branding as needed.
