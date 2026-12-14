# PT Advisory

Product advisory website for producttrends.io.

The site is static: `index.html`, `styles.css`, `site.js`, and `assets/`. GitHub Pages can serve it directly from the root of `main`. `CNAME` retains the custom domain.

Contact links use the existing Calendly booking page and info@producttrends.io. The enquiry form opens a draft in the visitor’s email application; it does not submit to a server.

The homepage uses an original contour graphic with a brief SVG animation. Reduced motion displays a still image. The original stock preview and poster remain in the repository for reference. The page no longer loads them.

Run `npm run build` to copy the production website into `dist/` (Node.js only, no dependency installation required). Optional Vite previews use `npm install`, `npm run dev`, and `npm run preview`.
