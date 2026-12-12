# Postmark

A standalone Astro portfolio with a scroll-controlled, four-project stamp collection. The home page and four project pages are static builds.

## Local use

From this directory with Node 24 and npm, run `npm ci` on a clean checkout. Use `npm run dev` for editing or the following for the production preview.

```sh
npm run build
npm run preview -- --host 127.0.0.1 --port 3204
```

With Chrome installed and the preview running, use `node check.cjs`. It checks the selected stamp against its project link at three viewport sizes, exercises demos and form states, and writes ignored local screenshots. It intercepts the contact request.

## Editing

- src/pages/index.astro contains the cover and personal information. src/skills.json holds the skills.
- src/projects.ts supplies the four features. For Greetly set url to the live address and repo to the repository name under MuhammadWaris-55 when available.
- src/effects.ts handles the parallax layers, scroll progress, dock and keyboard shortcuts. The project names and arrow keys offer direct navigation. Reduced motion skips the animated transitions.
- public/waris.webp is a stylized portrait generated from the supplied headshot. About uses studio.webp, a monochrome AI edit of the original headshot. The mountain cutout is an illustration, not a location claim.
- The form in src/home.ts calls the same-site Vercel function at /api/send-email. The voice preview needs a matching voice on the visitor’s device.

## Deploy on Vercel

Set Root Directory to `postmark` in the Vercel project that owns your portfolio domain. Add `EMAIL_USER` and `EMAIL_PASS` to that project's Production environment variables. For Gmail, use the account address and its app password. Deploy the branch containing this folder. The Vercel config builds Astro and includes the contact function.

For local contact testing, put those variables in an ignored local environment file and use `vercel dev` from the linked project. Astro's preview command serves the static build only.


