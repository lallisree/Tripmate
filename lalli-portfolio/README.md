# Lalli Sree – Portfolio (React + Vite + Tailwind CSS 4 + Motion + GSAP)

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
```
(Node 18+ required.)

## Customize
- **All text/links:** `src/data/content.js`
- **Profile photo:** replace `public/profile.jpg` (keep the name, or change `photo` in content.js). Portrait 3:4 works best.
- **Project links:** fill `live` and `repo` for each project in `content.js`. Empty values show a disabled "add link" button.
- **LinkedIn:** set `linkedin` in `content.js` (your resume only shows the word "Link", so it is blank).
- **Resume:** replace `public/Lalli_Sree_Resume.pdf` (same filename).
- **Project screenshots:** the cards use a placeholder mock-up; to use real images, put them in `public/` and swap the `<Preview />` in `src/components/Projects.jsx` for an `<img>`.
- **Contact form:** it opens the visitor's email app (mailto). For real delivery, connect a service such as EmailJS/Formspree or an Express endpoint.
- **Deploy:** Vercel or Netlify (build command `npm run build`, output `dist`).

## Design system
Warm paper `#f2eee6`, charcoal `#1b1917`, clay orange `#d4622a`, bark `#6e5440`, sand `#d9cdb8` (defined in `src/index.css` under `@theme`). Fonts: Instrument Serif, Inter Tight, JetBrains Mono (Google Fonts).
