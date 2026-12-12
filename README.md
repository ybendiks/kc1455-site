# kc1455.org

Website for Knights of Columbus Council 1455, Elizabethtown, KY. Built with [Astro](https://astro.build), hosted on Cloudflare Pages.

- **Updating content:** see [HELP.md](HELP.md) (people) and [AGENTS.md](AGENTS.md) (AI assistants).
- **Local preview:** `npm install`, then `npm run dev` and open http://localhost:4321.
- **Build:** `npm run build` (runs `scripts/check-content.mjs`, then `astro build` into `dist/`).
- **Hosting:** Cloudflare Workers static assets (`wrangler.jsonc`). Build command `npm run build`, deploy command `npx wrangler deploy`. Preview builds give each branch or pull request its own link; `main` is the live site.
- **Redirects** from the old WordPress addresses are in `public/_redirects`.
