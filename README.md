# Yoga Bliss Lembongan

Redesign of yogablisslembongan.com in Next.js 15 (App Router), Tailwind CSS v4, GSAP ScrollTrigger, Motion and Lenis.

```bash
npm install
npm run dev            # http://localhost:3000
npm run build && npm start
npm run fetch-assets   # re-download the original Showit photos into public/images
```

## Where things live

| What | Where |
| --- | --- |
| Brand tokens (colours, type steps, spacing) | `app/globals.css` |
| Nav, emails, socials, retreat packages and prices, teachers, reviews | `content/site.ts` |
| Short and online courses | `content/courses.ts` (+ checkout links in `content/enrol.ts`) |
| In-person 200-hour training | `content/ytt.ts` |
| Form delivery | `lib/submit.ts` |

Every original URL is kept (e.g. `/30hour-yin-yttc`, `/200hour`). `/yoga-retreat` redirects to `/surfyoga-retreats` (see `next.config.ts`).

## Before launch

- **Forms**: newsletter, contact and application forms open the visitor's email app until a backend is set. Set `NEXT_PUBLIC_FORM_ENDPOINT` to a Formspree / Mailchimp / ConvertKit endpoint that accepts JSON and they post there instead.
- **Confirm with the client** (also in `content/notes-missing.md`):
  - 200-hour and 300-hour pages return 404 on the old site. Their copy here is assembled from other pages and reviews; dates, prices and the 300-hour syllabus are missing.
  - 50-hour Vinyasa: hero says Oct 25–31, 2026, its FAQ says May 3–9, 2026.
  - Gwen's surname appears as both Ferreira and Borja.
  - `img-20240508-wa0001-1.jpg` is assumed to be Justine Cardona's portrait.
  - Online course prices are shown as USD.
  - The old Daily Yoga page announced a permanent closure on October 19th; this build ignores it, as agreed.
