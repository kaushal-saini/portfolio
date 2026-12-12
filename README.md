# Kaushal Saini — Personal Portfolio

A clean editorial personal portfolio and career exploration hub built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**. Designed around a minimal charcoal, warm beige, and soft ivory researcher aesthetic, it connects directly to the GitHub Public API for live repository metadata without fabricating activity.

---

## Highlights & Sections

1. **Home** — Researcher-style split hero featuring portrait framing, positioning headline, and direct links to LinkedIn, GitHub, and email.
2. **About Me** — Authentic academic and research narrative paired with a factual dossier and transparency note.
3. **What I Explore** — Five areas of active study and prototyping: Software & Backend Systems, Applied AI/NLP/Vision, Quantitative Research & Finance, Data & Analytics Engineering, and Edge AI & IoT.
4. **Featured Projects & Live GitHub Feed** — Category-filtered showcase anchored by a multi-capture flagship spotlight (*Smart Edge AI EV Charging Optimizer*), a symmetric 2×2 project grid, an ongoing work strip (*LifeMart*), and an expandable live GitHub API repository index (`/api/github`).
5. **Experience, Research & Education** — Accurate representation of freelance quantitative research consulting via **WorldQuant BRAIN**, self-directed practice builds, and B.Tech CSE (E-Commerce Technology) studies at **VIT Bhopal University**.
6. **Skills & Credentials** — Balanced 2×2 skill matrix separating practiced technologies from areas currently being deepened, alongside verified credentials.
7. **Career Exploration Map** — Interactive 5-track dossier detailing demonstrated building blocks, growth focus, structured 3-phase learning roadmaps, relevant repositories, and target roles.
8. **Contact** — Direct email copy-to-clipboard, social profile cards, and a client-side `mailto:` note composer.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router, Server Components, ISR)
- **Language:** TypeScript (Strict mode)
- **Styling:** Tailwind CSS 3 (`Cormorant Garamond`, `Plus Jakarta Sans`, `JetBrains Mono` via `next/font/google`)
- **Motion & Icons:** Framer Motion (`useReducedMotion` aware), Lucide React

---

## Project Structure

```text
├── public/
│   └── images/
│       ├── kaushal-portrait.jpg
│       └── projects/                  # Verified repository captures
├── src/
│   ├── app/
│   │   ├── api/github/route.ts        # Server-side GitHub API proxy with ISR caching
│   │   ├── globals.css
│   │   ├── icon.svg
│   │   ├── layout.tsx                 # Fonts & SEO metadata
│   │   └── page.tsx                   # Main server-rendered entry
│   ├── components/                    # Modular section & UI components
│   ├── data/
│   │   └── portfolio.ts               # Single typed source of truth for portfolio content
│   └── lib/
│       └── github.ts                  # GitHub Public API fetcher & graceful fallback
├── .env.example
├── next.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. (Optional) Configure higher GitHub API rate limits
cp .env.example .env.local

# 3. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Verification & Production Build

```bash
npx tsc --noEmit
npm run build
npm run start
```

---

## Updating Content

All personal details, projects, skills, credentials, and career exploration tracks are centralized in `src/data/portfolio.ts`. Update any entry there without touching component logic.

---

## Security & Privacy Notes

- No API keys, credentials, or `.env` files are tracked in Git (`.env*` is ignored while `.env.example` stays empty).
- Optional `GITHUB_TOKEN` is read exclusively on the server (`src/lib/github.ts`) and never exposed to client bundles.
- Standard HTTP security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`) are configured in `next.config.ts`.
- Personal PDF exports (`*.pdf`) are excluded via `.gitignore`.

---

## Deployment (Vercel)

1. Push this repository to GitHub (verify `git status` shows no `.pdf` or `.env.local` files).
2. Import the repository at [vercel.com/new](https://vercel.com/new) with the default **Next.js** preset.
3. *(Optional)* Add `GITHUB_TOKEN` in Vercel **Project Settings → Environment Variables** if you want a higher GitHub API rate limit (`5,000 req/hr`).
4. Click **Deploy**.
