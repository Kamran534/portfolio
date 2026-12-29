# Edit the content

| To change | Open |
|---|---|
| Projects | `src/data/projects.ts` |
| Email, phone, GitHub, LinkedIn | `src/data/profile.ts` |
| About text | `src/components/About.tsx` |
| Experience | `src/components/Experience.tsx` |
| Skills | `src/components/Skills.tsx` |
| What the chat knows | `ABOUT_KAMRAN` in `api/chat.ts` |

The chat has its own copy of the facts, so update it when you change a project, a job or a contact detail.

## Add a project

1. Put its cover in `src/assets/projects/`, named with lowercase letters and dashes.
2. Import the cover at the top of `src/data/projects.ts` and add an entry to the list.
3. Give it `liveUrl`, `codeUrl` or `downloadUrl` only if the link works. Leave out the ones you don't have, and the site
   shows no button for them.
4. Run `npm test`. It checks that ids are unique and links are real addresses.

## Pictures the site doesn't use

`docs/design/` keeps the design references, logo drafts and spare covers.
