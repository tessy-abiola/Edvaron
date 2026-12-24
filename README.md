# Edvaron website

React + Vite + Tailwind CSS v4. No backend; the contact form uses Netlify Forms.

    npm install
    npm run dev            # local development
    npm run build          # production build -> dist/
    npm run build:preview  # single self-contained HTML for offline review

## Deploy (Netlify, free tier, no custom domain needed)
1. Push this folder to a Git repo and import it in Netlify (build: `npm run build`, publish: `dist`; already set in netlify.toml), or drag the `dist/` folder into Netlify Drop.
2. Contact form: after the first deploy, Netlify > Forms > "contact" > Settings & notifications > add an email notification (edvaron.digital@gmail.com). Until then, submissions are stored in the Netlify dashboard only.
3. Open Graph image/canonical URL use Netlify's `URL` variable automatically.

Content lives in `src/content.js`; the Calendly URL is defined once there.

## Motion notes
- Hero globe (`src/components/Globe.jsx`): WebGL2 shader on a real Natural Earth land texture (`src/assets/earth-tex.webp`), lit from the upper left, one turn in ~106 s. The Edvaron E, white with a coral middle bar, is overlaid on the turning planet.
- It renders only while visible and the tab is active, ~30 fps, and falls back to the flat logo mark when WebGL2 is unavailable. With `prefers-reduced-motion` it shows one still frame.
- Scroll reveals use one observer per group (`Group` / `Reveal` in `components/ui.jsx`) so children arrive as a short staggered wave.

## Header behaviour
`src/components/Nav.jsx`: sticky header that slides away on scroll down (after the first ~120 px) and returns on any deliberate scroll up, at the top of the page, while the mobile menu is open, or when a header link receives keyboard focus. It only moves with a CSS `translate`, so it never shifts the page. Note: Tailwind v4 animates `translate`/`scale` as their own properties, so transitions must list `translate`, not `transform`.
