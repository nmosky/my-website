# PT Advisory

Product advisory website for producttrends.io.

The static site uses `index.html`, `styles.css`, `site.js`, and `assets/`. GitHub Pages can serve it directly from the root of `main`. `CNAME` retains the custom domain.

Contact links use the existing Calendly booking page and info@producttrends.io. The enquiry form opens a draft in the visitor’s email application. The visitor sends it from there.

The two case images are original, AI-generated editorial illustrations. Neither depicts a client or an actual engagement. The original project media remains in source control for reference. The page only loads the two new images and its favicon.

The site serves Newsreader locally under the SIL Open Font License. See [the font license](assets/fonts/OFL.txt).

Run `npm run build` to copy the production website into `dist/` (Node.js only, no dependency installation required). Optional Vite previews use `npm install`, `npm run dev`, and `npm run preview`.
