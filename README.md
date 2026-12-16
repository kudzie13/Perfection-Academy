# Perfection Academy website

Static site (HTML, CSS, vanilla JS). No build step, no external fonts, no trackers. Light enough for slow mobile data.

## Edit
- Phone/WhatsApp: change `WA` in `js/main.js` and the `tel:` / `wa.me` links in `index.html` (search `263786023537` and `263790853275`).
- Content: all in `index.html`. Colours: variables at the top of `css/style.css`.
- Replace `assets/logo.webp` if the logo changes. Add real class photos later as `<img>` in the hero.

## Deploy: GitHub Pages
1. Create a repo, push these files to `main`.
2. Settings > Pages > Source: Deploy from branch > `main` / root.
3. Site goes live at `https://<user>.github.io/<repo>/`. (Paths are relative, so the subfolder URL works. Only `404.html` uses root paths, which is fine on a custom domain.)

## Deploy: Vercel
Import the repo in Vercel. Framework: Other. No build command, output directory blank. Done.

## Before going live with a real domain
In `index.html`, change `og:image` to the full URL, e.g. `https://yourdomain/assets/og-image.jpg`, so WhatsApp/Facebook previews show the image. Optionally add `<link rel="canonical">`.

## Moving to paid hosting later
Upload the whole folder as-is to any host (cPanel `public_html`, etc.).
