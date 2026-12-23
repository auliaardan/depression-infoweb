# All About Depression

Situs edukasi tentang depresi: gejala, skrining mandiri PHQ-9, latihan napas, dan layanan bantuan di Indonesia.

**Live:** https://veteran-aquamarine-seal-84.hostingersite.com/ (Hostinger). Mirror: https://auliaardan.github.io/depression-infoweb/

Made in 2023 for the Psychiatry module at the Faculty of Medicine, Universitas Indonesia, and redesigned in 2026.

## What's inside

- **PHQ-9 screening**, one question at a time, scored in the browser. No answers are stored or sent. Any non-zero answer to question 9 (self-harm) shows crisis support first, whatever the total score. The result page lists every answer, with a copy button for bringing it to a doctor.
- **Guided breathing**, one minute, in vanilla JS and CSS transforms.
- **Hero illustration** in two layers, so the storm cloud drifts away as you scroll.
- Responsive, keyboard friendly, and respects `prefers-reduced-motion`.

Plain HTML, CSS and JavaScript. No framework, build step or third-party requests.

## Run it

```bash
python3 -m http.server
```

Then open http://localhost:8000.

## Deploy

Upload `index.html`, `404.html`, `stylesheet.css`, `brain.js`, `.htaccess`, `robots.txt`, `sitemap.xml`, `fonts/` and `images/` to the site's `public_html` on Hostinger. `.htaccess` sets HTTPS, caching, security headers and the 404 page.

On free `*.hostingersite.com` addresses Hostinger serves its own `robots.txt`, which blocks Googlebot, so the site only shows up in Google once it has its own domain. That is also why `index.html` has no canonical link yet.

When the site moves to its own domain, add a canonical link and replace the address above in `index.html`, `robots.txt` and `sitemap.xml`.

## Before relying on the hotlines

Hotline numbers were last checked in December 2026 and are listed in the `#bantuan` section of `index.html`. The LISA helpline could not be confirmed as currently active. Please re-check them from time to time.

## Credits

Muhammad Alifian RP, Aulia R. Ardan, Elizabeth Divina. Supervisor: Prof. Dr. dr. Tjhin Wiguna, Sp.KJ(K).

Fonts: Baloo 2 and Figtree (SIL Open Font License, see `fonts/`).
