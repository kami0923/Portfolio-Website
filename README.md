# Kamran Ahmed, portfolio

A Next.js site with one page of selected work, a searchable list of every project and a page for each one.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run lint
npm run typecheck
```

## Change the content

| What | Where |
|---|---|
| Name, links, journey, skills | `src/content/profile.ts` |
| Projects, statuses, links, screenshots | `src/content/projects.ts` |
| What each project taught, integrations, hard parts | `src/content/learning.ts` |
| Images | `src/assets/` |
| Colours and type | the top of `src/app/globals.css` |

Statuses are `Ongoing`, `Completed`, `Experimental` and `Learning project`. A project with a real screenshot uses `cover`. One without uses `coverText`, which sets words large instead of inventing a screen.

## How the look works

On wide screens the photo, name and menu stay in a panel on the left (`Header.tsx`) and the page scrolls beside it. On small screens the panel becomes a bar. Content sits on one surface, `.panel`. The colours are tokens at the top of `globals.css`: slate backgrounds, teal for actions, amber for project status.

`ProjectTile.tsx` draws every project on the home page. Its short lists come from `built` and `lessons` in `learning.ts`; the project page uses the longer fields. `src/assets/portrait.webp` is a plain crop of the original photo.

## How the map of dots works

Each dot is one entry from a project's `facts`. `src/lib/field.ts` places them, `src/lib/search.ts` is the keyword search shared with the Work page, and two components draw them:

- `FieldStill` is an SVG in the first HTML. It stays for reduced motion, data saver, low-power devices and browsers without WebGL.
- `Field3D` is the Three.js scene. It loads once the page is idle and pauses when it is off screen.

## Deploy

Vercel builds it with no environment variables. `vercel.json` sets the framework, build command and output folder, because the Vercel project was first created for Vite.
