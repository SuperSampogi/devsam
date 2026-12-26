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

Already set with real details: email `demetrio.ruther@gmail.com`, location
*Cagayan de Oro City, Philippines*, Facebook/Instagram links, real projects
with screenshots (`public/projects/`), and `public/avatar.jpg` (graduation
portrait — replace that file to change your photo). Edit `src/data/site.ts`
to update any of these later.

## 📧 Contact form setup (one time, free — required for form → Gmail delivery)

The form posts to `src/app/api/contact/route.ts`, which sends via the
[Resend](https://resend.com) API to Samuel's Gmail. Until the key below is
added, the form gracefully offers a direct-email button instead.

1. Create a free Resend account **using demetrio.ruther@gmail.com**
   (Resend's test sender can only deliver to the account owner's email).
2. At [resend.com/api-keys](https://resend.com/api-keys), create an API key.
3. In Vercel: Project → Settings → Environment Variables → add
   `RESEND_API_KEY` = your key (Production + Preview), then redeploy.
   Locally: copy `.env.example` to `.env.local` and fill in the key.
4. Optional later: verify a custom domain in Resend and set
   `RESEND_FROM="Samuel Demetrio <contact@yourdomain.com>"`.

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

- `src/components/three-hero.tsx` — Three.js WordPress globe hero (W emblem + orbiting browser panels). Pauses off-screen, respects `prefers-reduced-motion`, capped pixel ratio for mobile.
- `src/components/motion-effects.tsx` — Lenis smooth scroll synced with GSAP ScrollTrigger, section reveals, scroll progress bar, smooth anchors.
- GSAP and Lenis are disabled entirely for reduced-motion users; content stays visible.
- Contact form posts to `/api/contact` (Next.js Route Handler) which emails Samuel's Gmail via Resend — see "Contact form setup" above. Includes server-side validation and a honeypot anti-spam field.
- Project cards use actual homepage screenshots in `public/projects/`.
