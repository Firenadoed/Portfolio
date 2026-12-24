# Rohan Christopher Calape — Developer Portfolio

Minimalist obsidian developer portfolio built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

**[Live Site — rohancalape.vercel.app](https://rohancalape.vercel.app)**

---

## Highlights

- **Obsidian Split-Pane Layout:** Sticky identity sidebar with live availability status, inline tech pills, and a scrollable main column paired with a cursor-following radial spotlight.
- **Floating Glass Top Bar & `Ctrl + K` Command Palette:** Scroll-spy active section pills (`About`, `Experience`, `Projects`, `Credentials`, `Activity`, `Contact`) plus keyboard-first navigation across sections, case studies, and quick actions.
- **Selected Engineering Case Studies:** Dedicated `/projects` archive with technology filtering and `/projects/[slug]` deep-dives featuring icon+tooltip tech stacks, architectural notes, and screenshot lightboxes for **Nightshift**, **Isekai Inventory**, **LaundryGo**, and **Figgerits Word Game**.
- **Live GitHub Activity Heatmap:** Server-cached `/api/github` route rendering real 53-week contribution activity directly from GitHub (`@Firenadoed`).
- **Hardened Contact API:** `/api/contact` powered by Resend with input length/format validation, HTML escaping, sliding-window IP rate limiting, and sanitized error responses.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack), React 19, TypeScript
- **Styling & Icons:** Tailwind CSS v4, Lucide React, React Icons
- **Typography:** Inter, Space Grotesk, JetBrains Mono (`next/font/google`)
- **Email & Deployment:** Resend, Vercel

---

## Local Development

```bash
git clone https://github.com/Firenadoed/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment Variables (`.env.local`)

| Variable | Required | Description |
| :--- | :---: | :--- |
| `RESEND_API_KEY` | For contact form | API key from [Resend](https://resend.com) |
| `CONTACT_EMAIL` | For contact form | Destination inbox for contact submissions |

### Scripts

```bash
npm run dev    # Start local dev server
npm run lint   # Run ESLint
npm run build  # Build production bundle
```

---

## License

MIT — see [LICENSE](LICENSE).
