# Nadim Ghazal · ghazalcode.ch

A bilingual frontend portfolio on GitHub Pages. The root of main is published directly. Keep CNAME and .nojekyll.

## Editing and preview

Edit the paired English and Swiss German text in [content.js](content.js) and the HTML template in [scripts/build.mjs](scripts/build.mjs). The template writes both index.html and de/index.html. Commit both outputs. No npm install or client framework is required.

```sh
node scripts/build.mjs
python3 -m http.server 8000
```

Check /, /de/, /#projects, /?lang=de#projects and /de/#schoolbridge-case-study. The generated pages have separate share cards and work without JavaScript. script.js adds language switching, contact form submission, and sample interactions. Increment the version in the generator when changing CSS or JS. The contact form uses FormSubmit. Mock its response for tests.

## Public assets

The two CVs in assets are the English and German frontend downloads. Keep the source documents private. When updating the portfolio, keep the CV links, location and language levels consistent. Each social card is a 1200 × 630 JPEG.

The QR amount field demonstrates one rule. The full studio lives at /projects/qr-bill/ and the source is at [swiss-qr-bill-studio](https://github.com/nadimghazal71-code/swiss-qr-bill-studio). [Deutsch lernen](https://github.com/nadimghazal71-code/Deutsch-App) has a public demo on Cloudflare. The build also redirects the previous /projects/deutsch/ link there. The portfolio exercise uses three questions from its B1 lesson on paired conjunctions. SchoolBridge is hosted on its own subdomain.
