# Black Mirror Production: website

Website for Black Mirror Production, a commercial and brand film production studio in Multan, Pakistan.

Built with React 19, TypeScript, Vite and Tailwind CSS. It's a single-page app with these pages:

| Path | Page |
|---|---|
| `/` | Home: hero film, selected works, about, vision, FAQ |
| `/services` | Production services |
| `/contact` | Contact form (opens the visitor's email app) |
| `/careers` | Open roles and general applications |
| `/portal/login` | Client portal sign-in (placeholder until the portal is built) |

## Deploy on Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fzaid40174%2Fblack-mirror&project-name=black-mirror&repository-name=black-mirror)

Or connect this repository by hand:

1. Sign in at https://vercel.com with your GitHub account.
2. **Add New → Project**, pick `zaid40174/black-mirror`, then **Deploy**.
   No settings to change: `vercel.json` already sets the framework (Vite), the install and build commands and the output folder (`dist`).
3. Every push to `main` deploys automatically; other branches get preview links.

### What `vercel.json` does

- **Build:** `npm ci`, then `npm run build`. The build also writes `dist/404.html`, so unknown URLs return a real 404 while still showing the site's own "not found" screen.
- **Routes:** only the real pages above are sent to the app. **When you add a page, add its path to `rewrites`**, or it will return 404.
- **Headers:** security headers on every response (clickjacking protection, nosniff, referrer policy, permissions policy, cross-origin isolation).
- **Trailing slashes:** `/services/` redirects to `/services`.

### Custom domain

Live at **https://www.blackmirrorpro.com**. `blackmirrorpro.com` and all `http://` addresses redirect there.

DNS is at Hostinger (hPanel → Domains → blackmirrorpro.com → DNS records):

| Record | Value | Purpose |
|---|---|---|
| A `@` | Vercel's IP (shown in Vercel → Domains) | Bare domain, redirects to `www` |
| CNAME `www` | `…vercel-dns-017.com` (shown in Vercel → Domains) | The site |
| MX, SPF TXT | Hostinger mail | **Email: don't change** |
| TXT `_vercel` (×2) | Vercel verification codes | Can be removed now that both domains are verified |

Domains are managed in the Vercel project's **Domains** page (project menu, not Settings).

If the domain ever changes, update the full addresses in `index.html` (structured data and link-preview tags), `public/sitemap.xml` and `public/robots.txt`.

## Run it locally

Requires Node.js 20 or newer.

```bash
npm ci
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve the production build
```

## Tests

End-to-end tests use Playwright against the dev server:

```bash
npx playwright install chromium   # first time only
npm run test:e2e:desktop
npm run test:e2e:mobile
```

## Project layout

- `src/pages/`: one file per page
- `src/components/`: header, footer, home sections, modals, careers
- `src/data/`: editable content (films, services, careers roles, FAQ, studio details)
- `src/lib/`: shared helpers (form checks, dialogs, smooth scrolling)
- `public/`: images, videos, logos, `robots.txt`, `sitemap.xml`, `llms.txt`
- `Assets/`: source material (photos, drafts, documents); not used by the build
- `tests/e2e/`: Playwright tests

## Videos

The site's own videos in `public/media/` are stored as normal Git files on purpose, because Vercel doesn't download Git LFS files. Other `.mp4` files (such as drafts in `Assets/`) use Git LFS.
