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

Statuses are `Ongoing`, `Completed`, `Experimental` and `Learning project`. A project with a real screenshot uses `cover`. One without uses `coverText`, which sets words large instead of inventing a screen. A project with a `shape` is a main project and gets a full chapter on the home page.

## How the look works

Dark chocolate and maroon, with cream sections between them. The tokens are at the top of `globals.css`: chocolate is the default, and the `.light` and `.dark` classes switch everything inside them. `.band` is a full-width section that starts with a strip of copper, and `.gloss` is a polished card that lifts and lights up under the pointer (`Shine.tsx`). Each main project uses `--caramel`, `--champagne` or `--rose`. `Chapter.tsx` draws a main project, `AppTile.tsx` a smaller one, and `Story.tsx` the integrations, problems and lessons on both the home page and the project page. `src/assets/portrait-cut.webp` is the original photo with its background removed and nothing repainted.

## How the 3D works

`src/lib/scene.ts` is one Three.js cloud of dots on a canvas behind the text. Any element with `data-stage` is a place where the dots gather:

- `orbits` circles the photo. Each orbit is a project and each bead is one of its `facts` (`src/lib/orbits.ts`). A transparent copy of the photo hides the beads that pass behind it.
- The other names are shapes from `src/lib/shapes.ts`, one for each main project.

The scene loads once the page is idle and stops drawing when no stage is in view. For reduced motion, data saver, low-power devices and browsers without WebGL, each stage keeps the still SVG that came with the page.

## Deploy

Vercel builds it with no environment variables. `vercel.json` sets the framework, build command and output folder, because the Vercel project was first created for Vite.
