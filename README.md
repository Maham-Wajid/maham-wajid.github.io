# Maham Wajid — Crystalline Portfolio

Personal portfolio for **Maham Wajid**: Python backend & full-stack engineering, LLM coding-agent evaluation, and product/HCI.

Live positioning:

> Software Engineer · Python Backend & Full-Stack · LLM Evaluation · Product/HCI

> Engineering dependable systems. Evaluating intelligent ones. Designing clearer experiences.

## Stack

- Next.js App Router (TypeScript)
- Tailwind CSS v4 + CSS design tokens
- Framer Motion (reduced-motion aware)
- Vercel deployment (Image Optimization enabled)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Editing content

All professional copy lives in:

- [`lib/portfolio-data.ts`](lib/portfolio-data.ts)
- [`lib/project-types.ts`](lib/project-types.ts)

Update projects, experience, education, skills and curated GitHub cards there. Avoid scattering biographies across JSX files.

## Asset paths

Production assets:

```
public/
  images/portraits/
    maham-avatar.png
    maham-professional.png
    maham-workspace.png
  resume/
    Maham-Wajid-CV.pdf
  favicon.svg
```

Local inspiration only (not shipped to the UI):

```
portfolio-assets/
  design-references/
  portraits/
  documents/
```

Do not copy design-reference JPEGs into `public/`.

## Routes

| Route | Purpose |
|-------|---------|
| `/` | Crystal command-center homepage |
| `/work` | Filterable work index |
| `/work/[slug]` | Case studies |
| `/ai-evaluation` | Evaluation lab narrative |
| `/research` | HCI, data quality, emerging interests |
| `/about` | Story, experience, education |
| `/contact` | Contact CTAs + form |
| `/lab` | Lightweight experiments |

## Contact form configuration

Mailto always works: `ping.maham@gmail.com`.

Optional form delivery via environment variables (see [`.env.example`](.env.example)):

1. **Formspree** — set `NEXT_PUBLIC_FORMSPREE_ID` or `FORMSPREE_ID`
2. **Resend** — set `RESEND_API_KEY`, optionally `CONTACT_TO_EMAIL` / `CONTACT_FROM_EMAIL`

If neither is configured, `POST /api/contact` returns `503` and the UI falls back to mailto.

Never commit API keys.

## Deployment (Vercel)

1. Push this repository to GitHub (`maham-wajid.github.io` or your preferred remote).
2. Import the project in [Vercel](https://vercel.com).
3. Set `NEXT_PUBLIC_SITE_URL` to your production domain.
4. Optionally configure Formspree or Resend env vars.
5. Deploy.

This app is **not** configured for GitHub Pages static export.

## Privacy

The public site intentionally excludes phone number, date of birth, place of birth, gender, marital status and home address from the CV.

## License

Portfolio content and likeness are personal intellectual property. Source scaffolding may be reused with attribution removed for private forks, but do not republish personal assets or CV content without permission.
