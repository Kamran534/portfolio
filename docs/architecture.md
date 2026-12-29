# How it works

The site is a React app built by Vite into static files. One small server function answers the chat.

```mermaid
flowchart LR
    Visitor --> Site[React app on Vercel]
    Site -- question --> Chat["/api/chat"]
    Chat -- question and key --> Gemini[Google Gemini]
    Gemini -- answer --> Chat --> Site
    Site -- contact form --> Mail[Visitor's email app]
```

## Pages

| Address | File |
|---|---|
| `/` | `src/App.tsx`, which puts the sections in order |
| `/projects` | `src/pages/AllProjects.tsx` |

## Chat

The browser sends the last 12 messages to `/api/chat`. `api/chat.ts` checks them, adds what the assistant may talk about,
and asks Gemini.

- A question can have up to 500 characters, and the last message must come from the visitor.
- Visitors only see a short error. The reason goes to the server log, without the key.
- Pages on other websites are refused, and an answer has a maximum length.
- The endpoint is public and has no visitor limit of its own, so set a quota for the key in Google AI Studio.

`npm run dev` runs the same file through a small plugin in `vite.config.ts`. `npm run preview` has no chat.

Vercel turns every file in `api/` into a public address, so keep tests and helpers out of that folder.

## Contact form

There is no mail server. The form opens the visitor's email app with the message ready, and the visitor presses send.
