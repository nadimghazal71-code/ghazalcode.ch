# ghazalcode.ch

Personal site and portfolio of Nadim Ghazal — React developer, Zurich.

Static: plain HTML, CSS and JavaScript, no build step and no dependencies.
Served by GitHub Pages at [ghazalcode.ch](https://ghazalcode.ch).

## Editing the content

All wording lives in [`content.js`](content.js), once per language:
`CONTENT.en` and `CONTENT.de` have the same shape — nav labels, hero text,
about, skills, languages, experience, education, projects and contact.
`script.js` renders the active language into the placeholder elements in
`index.html`.

English is the default. The EN/DE button in the navbar switches language and
the choice is remembered; `?lang=de` links straight to the German version.

**To change any text on the site, edit `content.js` — in both languages.** You
should not need to touch `index.html` or `script.js` unless you are adding a new
kind of section.

Adding a project is one entry in `CONTENT.en.projects.items` and its
translation in `CONTENT.de.projects.items`:

```js
{
  title: "…",
  description: "…",
  tags: ["React", "TypeScript"],
  demo: "projects/slug/",                     // optional
  repo: "https://github.com/user/repo",       // optional
  note: "Coming soon"                         // optional, shown when there is no link
}
```

Either link may be omitted and that button simply won't render.

## Contact form

The site is static, so the form posts to a relay service which forwards the
message by email. The endpoint is `CONTENT.contact.form.endpoint` in
`content.js` — swapping it for Formspree or Web3Forms needs no other change.

## Live demos

SchoolBridge's demo is a separate Next.js app on Vercel
(`schoolbridge-demo.vercel.app`, later `schoolbridge.ghazalcode.ch` once its
CNAME record is in Cloudflare), so its card only links there. Five Minutes Studio has no public build yet, so its card shows a
`note` instead of links. The other two demos are built copies committed under
`projects/`, so they are served from this same domain:

| Path | Source repo |
| --- | --- |
| `projects/qr-bill/` | [swiss-qr-bill-studio](https://github.com/nadimghazal71-code/swiss-qr-bill-studio) — `npm run build`, then copy `packages/web/dist/` here |
| `projects/deutsch/` | [a2-deutsch-app](https://github.com/nadimghazal71-code/a2-deutsch-app) — copy `index.html`, `app.js`, `style.css`, `vocab-data.js` |

## Deploying

Push to `main`. GitHub Pages publishes from the repository root; `CNAME` holds
the custom domain and `.nojekyll` stops Pages from running the files through
Jekyll.

**After changing `style.css`, `content.js` or `script.js`, bump the `?v=`
token on all three `<link>`/`<script>` tags in `index.html`.** GitHub Pages
serves those files with `Cache-Control: max-age=600`, so without a new token a
returning visitor keeps the old copy for ten minutes and it looks as though
the deploy did nothing. Any changing string works — the date plus a letter is
enough.

## Local preview

Any static server works, for example:

```bash
npx serve .
```
