# kc1455.org

Website for Knights of Columbus Council 1455, Elizabethtown, KY. Built with [Astro](https://astro.build), hosted on Cloudflare Pages.

- **Updating content:** see [HELP.md](HELP.md) (people) and [AGENTS.md](AGENTS.md) (AI assistants).
- **Local preview:** `npm install`, then `npm run dev` and open http://localhost:4321.
- **Build:** `npm run build` (runs `scripts/check-content.mjs`, then `astro build` into `dist/`).
- **Hosting:** Cloudflare Pages, build command `npm run build`, output directory `dist`, Node 22. Pull requests get preview links; `main` is the live site.
- **Redirects** from the old WordPress addresses are in `public/_redirects`.
