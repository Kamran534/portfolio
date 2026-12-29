![Kamran: full stack software developer. Projects, experience, skills and a chat assistant.](docs/images/banner.png)

<div align="center">

![React 19](https://img.shields.io/badge/React-19-3E7BFA)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3E7BFA)
![Vite 7](https://img.shields.io/badge/Vite-7-3E7BFA)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind%20CSS-4-3E7BFA)
![Gemini chat](https://img.shields.io/badge/chat-Gemini-3E7BFA)

[Live site](https://portfolio-three-hazel-39.vercel.app) · [Features](#features) · [Screens](#screens) · [Run it](#run-it) · [Code](#code) · [Deploy](#deploy)

</div>

The first portfolio site of Muhammad Kamran, a full stack developer in Lahore. One page covers projects, experience,
skills and contact, and a chat assistant answers questions about him.

## Features

- **Project deck.** Pick a card to read about the project. Buttons appear only for links the project really has.
- **All projects.** A second page with filters for AI, web apps, open source and Express apps.
- **Chat assistant.** Answers questions about Kamran and this site. Its Gemini key stays on the server.
- **Contact form.** Opens the visitor's own email app with the message filled in.
- **Works on phones.** The menu folds away and every section fits a narrow screen.

## Screens

| Home | Portfolio | All projects |
|:---:|:---:|:---:|
| <img src="docs/images/home.png" width="280" alt="Home page: Full Stack Software Developer beside an illustration of a developer with a laptop"> | <img src="docs/images/portfolio.png" width="280" alt="Portfolio section with a deck of project cards and the details of the chosen project"> | <img src="docs/images/projects.png" width="280" alt="All projects page with filter buttons above a grid of project cards"> |

| About | Skills | Phone |
|:---:|:---:|:---:|
| <img src="docs/images/about.png" width="280" alt="About section with a portrait and a short introduction"> | <img src="docs/images/skills.png" width="280" alt="Skills section with tabs for frontend, backend, DevOps, problem solving and others"> | <img src="docs/images/phone.png" width="140" alt="Home page on a phone with a menu button"> |

## Run it

You need Node.js 22.12 or newer.

```bash
git clone https://github.com/Kamran534/portfolio.git
cd portfolio
npm install
npm run dev
```

On Windows you can double-click `scripts/start-windows.bat` instead.

The chat needs a Gemini key. Copy `.env.example` to `.env` and set it there. Everything else works without it.

| Setting | Needed | What it does |
|---|---|---|
| `GEMINI_API_KEY` | For the chat | Your key from Google AI Studio |
| `GEMINI_MODEL` | No | Another Gemini model. The default is `gemini-flash-latest` |

> [!WARNING]
> Never name the key `VITE_GEMINI_API_KEY`. Vite puts every `VITE_` value into the public site, where anyone can read it.

| Command | What it does |
|---|---|
| `npm run dev` | Runs the site and the chat endpoint, with reload on save |
| `npm run build` | Checks the types and builds the site into `dist/` |
| `npm run preview` | Shows the built site, without the chat |
| `npm test` | Runs the tests |
| `npm run lint` | Runs ESLint |

## Code

```text
api/chat.ts          Chat endpoint, runs on the server and holds the key
src/
  components/        The page sections, the chat window and the project links
  pages/             The All projects page
  data/              Projects and contact details
  lib/               Chat request and contact form helpers
  styles/            One stylesheet per section
  assets/            Pictures the site uses
tests/               Tests for the chat endpoint
docs/                Guides, screenshots and design references
scripts/             Start file for Windows
```

- [How it works](docs/architecture.md): pages, the chat and its limits
- [Edit the content](docs/editing-content.md): projects, contact details, experience and skills
- [Ideas](docs/ideas.md): what could come next

## Deploy

Vercel publishes the site from the `main` branch. `vercel.json` sends every page address to the app, so `/projects` opens
directly. For the chat, add `GEMINI_API_KEY` under Settings, Environment Variables, then deploy again.
