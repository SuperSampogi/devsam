# Samuel Demetrio — Portfolio

Premium light-themed portfolio for **Samuel Ruther Ford T. Demetrio** —
BS Information Technology (4-year course), University of Science and
Technology of Southern Philippines (USTP), Class of 2026 (graduated
July 15, 2026). Career path: OJT in WordPress development → professional
Associate WordPress Developer after OJT, up to present.

Built with **Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · GSAP +
ScrollTrigger · Lenis smooth scroll · Three.js (interactive 3D hero) · Lucide icons**,
ready to deploy on **Vercel**.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build check
```

Requires Node.js 18+ (developed on Node 24).

## ✏️ Make it yours — edit ONE file

Almost everything (email, socials, projects, skills, bio details) lives in:

```
src/data/site.ts
```

Replace these placeholders with your real details:

| Placeholder | Where |
|---|---|
| `hello@samueldemetrio.dev` | Your real email |
| `Philippines (add your city)` | Your city/location |
| Social links (`linkedin.com/`, `github.com/`, …) | Your real profile URLs |
| Sample projects in `projects` | Real project titles, live links, screenshots |
| `public/avatar.svg` | Replace with your real headshot (save as `public/avatar.jpg`, then set `avatarImage: "/avatar.jpg"` in `site.ts`) |

## Deploy to Vercel (free)

**Option A — GitHub import (recommended)**
1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) → import the repo.
3. Leave defaults (Framework: Next.js) → **Deploy**.
4. Every `git push` after that redeploys automatically. Add your custom domain under Project → Settings → Domains.

**Option B — Vercel CLI**

```bash
npm i -g vercel
vercel        # first run links the project
vercel --prod # production deploy
```

## Tech notes

- `src/components/three-hero.tsx` — Three.js crystal/particles hero. Pauses off-screen, respects `prefers-reduced-motion`, capped pixel ratio for mobile.
- `src/components/motion-effects.tsx` — Lenis smooth scroll synced with GSAP ScrollTrigger, section reveals, scroll progress bar, smooth anchors.
- GSAP and Lenis are disabled entirely for reduced-motion users; content stays visible.
- Contact form composes a `mailto:` email (zero backend needed). To send from the page itself later, swap in Resend or Formspree.
- Project cards currently use styled CSS mockups — drop real screenshots into `public/` and swap them into `BrowserMockup` when ready.
