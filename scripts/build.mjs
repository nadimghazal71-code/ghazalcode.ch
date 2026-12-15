// Dependency-free HTML generation. GitHub Pages serves the two checked-in outputs.
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import portfolio from '../content.js';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const site = 'https://ghazalcode.ch';
const version = '20261215a';
const email = 'nadimghazal71@gmail.com';
const paths = {
  down: 'M12 4v16m-7-7 7 7 7-7',
  download: 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  external: 'M5 19 19 5M5 5h14v14',
  menu: 'M3 6h18M3 12h18M3 18h18',
  tick: 'm5 12 4 4L19 6',
  git: 'M9 22v-3.5c0-1 .2-1.6.6-2C6 16 3.5 14.8 3.5 9.9q0-2 1.4-3.4Q4 4.4 5 2.5q1.7 0 4 1.5a12 12 0 0 1 6 0q2.3-1.5 4-1.5 1 1.9.1 4 1.4 1.4 1.4 3.4c0 4.9-2.5 6.1-6.1 6.6.4.4.6 1 .6 2V22M9 19q-4 1-5-1.5l-2-2',
  code: 'm7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18',
  plus: 'M4 12h16M12 4v16',
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  pin: 'M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z'
};
const icon = id => `<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[id]}"/></svg>`;
const heading = (n, title) => `<h2><span aria-hidden="true">0${n}</span>${title}</h2>`;

function render(de) {
  const t = (en, german) => de ? german : en;
  const c = portfolio(de);
  const lang = t('en','de');
  const canonical = site + t('/', '/de/');
  const preview = site + '/assets/portfolio-' + lang + '.jpg';
  const previewAlt = `Nadim Ghazal · ${c.role} · React &amp; TypeScript · ${t('Zurich','Zürich')}`;
  const cv = t('Nadim_Ghazal_CV','Nadim_Ghazal_Lebenslauf');
  const links = `<a href="#projects">${t('Projects','Projekte')}</a>
    <a href="#experience">${t('Experience','Erfahrung')}</a>
    <a href="#contact">${t('Contact','Kontakt')}</a>
    <a href="${c.github}">${icon('git')} GitHub</a>`;

  const trial = `<div class="trial">
    <img src="/assets/project-qr-bill.png" width="760" height="320" alt="${t('Illustration of a Swiss QR-bill','Illustration einer Schweizer QR-Rechnung')}">
    <div class="demo-controls" hidden>
      <label for="amount">${t('Sample amount', 'Beispielbetrag')} (CHF)</label>
      <div class="entry">
        <input type="text" autocomplete="off" inputmode="decimal" maxlength="18" id="amount" value="1949.75" aria-describedby="result">
        <button id="zero">${t('Try CHF 0.00','CHF 0.00 testen')}</button>
        <button id="reset">${t('Reset','Zurücksetzen')}</button>
      </div>
      <div id="result" role="status" data-good="${t('Amount is within range','Betrag im gültigen Bereich')}"
        data-invalid="${t('Enter an amount with up to two decimals.','Betrag mit höchstens zwei Dezimalstellen eingeben.')}"
        data-low="${t('Enter at least CHF 0.01.','Mindestens CHF 0.01 eingeben.')}"
        data-high="${t('Maximum amount is CHF 999,999,999.99.','Höchstbetrag CHF 999’999’999.99.')}"></div>
    </div>
  </div>`;

  function project(item) {
    const image = item.id === 'qr-bill' ? trial : item.id === 'schoolbridge' ?
      `<div class="school">
        <img loading="lazy" src="/assets/project-schoolbridge.png" width="760" height="320" alt="${t('Gradebook illustration with desktop and mobile views','Illustration der Notenübersicht auf Desktop und Smartphone')}">
        <div class="views" hidden>
          <div role="group" aria-label="${t('Example views','Beispielansichten')}">
            ${[t('Teacher','Lehrperson'), t('Parent','Eltern'), t('Student','Lernende')].map((label,k)=>`<button aria-pressed="${k===0}">${label}</button>`).join('')}
          </div>
          <div aria-live="polite">
            <p>${t('Enter grades and record attendance for a class.','Noten und Absenzen der Klasse erfassen.')}</p>
            <p hidden>${t('Read school messages and view a child’s attendance.','Schulnachrichten lesen und Absenzen des Kindes ansehen.')}</p>
            <p hidden><bdi lang="ar" dir="rtl">علاماتي وحضوري</bdi> · ${t('My grades and attendance','Meine Noten und Absenzen')}</p>
          </div>
        </div>
      </div>` :
      `<div class="grammar">
        <noscript><strong lang="de">Er hat weder ein Auto noch ein Velo.</strong></noscript>
        ${item.questions.map(([sentence, options, answer, pair], index) => `
          <div class="exercise" hidden data-answer="${answer}">
            <div class="lesson"><span>B1 · ${t('Grammar','Grammatik')}</span> ${index + 1} / ${item.questions.length}</div>
            <strong lang="de" tabindex="-1">${sentence}</strong>
            <div class="choices" role="group" aria-label="${t('Choose the missing word','Fehlendes Wort wählen')}">
              ${options.map(word => `<button lang="de">${word}</button>`).join('')}
            </div>
            <div class="feedback">
              <output aria-live="polite" data-ok="${t('Correct','Richtig')}" data-retry="${t('Try again','Noch einmal versuchen')}">${t('Choose the missing word','Wählen Sie das fehlende Wort')}</output>
              <span lang="de" hidden>${pair}</span>
              <button hidden>${index === item.questions.length-1 ? t('Restart','Neustart') : t('Next','Weiter')} →</button>
            </div>
          </div>`).join('')}
      </div>`;
    const study = item.study ? `<details id="${item.id}-case-study">
      <summary>${t('Case study','Fallstudie')}<span>${item.studyTitle}</span>${icon('plus')}</summary>
      <div class="explain">${item.study.map(([title,body])=>`<div><h4>${title}</h4><p>${body}</p></div>`).join('')}</div>
    </details>` : '';
    return `<article id="${item.id}" class="feature">
      <div class="copy">
        <h3>${item.name}</h3>
        <div class="tags">${item.tools.map(a=>`<span>${a}</span>`).join('')}</div>
        <p>${item.text}</p>
        ${item.evidence ? `<div class="evidence">${icon('tick')} ${item.evidence}</div>` : ''}
        <div class="actions">
          <a class="button" href="${item.demo}" aria-label="${item.name} · ${t('Try the demo','Demo öffnen')}">${t('Try the demo','Demo öffnen')} ${icon('external')}</a>
          ${item.source?`<a class="source" href="${item.source}" aria-label="${item.name} · GitHub">${icon('code')} ${t('View code','Quellcode')}</a>`:''}
        </div>
      </div>
      <div class="visual">${image}</div>
      ${study}
    </article>`;
  }

  const clients = [
    ['laundry','linen', t('Laundry management','Wäscherei-App'),t('Commercial laundry · Zürich Oerlikon','Gewerbliche Wäscherei · Zürich Oerlikon'),
      ['JavaScript','Python','IndexedDB'],
      t('Staff record weights and item counts on their phones and print a delivery note for each customer. At month-end, the app fills the Excel templates the laundry already uses.',
        'Die Mitarbeitenden erfassen Gewicht und Stückzahlen auf dem Smartphone und drucken Lieferscheine. Am Monatsende füllt die App die bestehenden Excel-Vorlagen der Wäscherei aus.'),
      t('Try the delivery note','Lieferschein testen')],
    ['probefahrt','drive','Probefahrt',t('Car dealership · Android app','Autohaus · Android-App'),
      ['React Native','Expo','Android'],
      t('A car dealership uses my offline app to prepare test drive forms. Staff capture licence photos and signatures, then print the form or find it later on the same device.',
        'Ein Autohaus nutzt meine App, um Probefahrten offline zu dokumentieren. Die Mitarbeitenden erfassen Führerausweisfoto und Unterschrift, drucken das Formular und können es später auf dem Gerät wiederfinden.'),
      t('Try the test drive form','Probefahrt testen')]
  ];
  function client([id,art,name,context,stack,body,label]) {
    return `<article class="client" id="${id}">
      <div class="scene"><span>${context}</span><img src="/assets/${art}.svg" width="680" height="258" alt=""></div>
      <div class="copy">
        <h3>${name}</h3>
        <div class="tags">${stack.map(tool=>`<span>${tool}</span>`).join('')}</div>
        <p>${body}</p>
        <div class="actions"><a class="button" href="/projects/${id}/${t('','?lang=de')}">${label} ${icon('arrow')}</a></div>
      </div>
    </article>`;
  }

  return `<!doctype html>
<html lang="${t('en','de-CH')}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; base-uri 'none'; object-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data:; connect-src 'self' https://formsubmit.co; form-action 'self' https://formsubmit.co; upgrade-insecure-requests">
<title>${c.title}</title>
<meta name="description" content="${c.description}">
<meta name="author" content="Nadim Ghazal">
<meta name="theme-color" content="#0c1121">
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="en" href="${site}/">
<link rel="alternate" hreflang="de-CH" href="${site}/de/">
<link rel="alternate" hreflang="x-default" href="${site}/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Nadim Ghazal">
<meta property="og:locale" content="${t('en_US','de_CH')}">
<meta property="og:locale:alternate" content="${t('de_CH','en_US')}">
<meta property="og:title" content="${c.title}">
<meta property="og:description" content="${c.description}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${preview}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${previewAlt}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${c.title}">
<meta name="twitter:description" content="${c.description}">
<meta name="twitter:image" content="${preview}">
<meta name="twitter:image:alt" content="${previewAlt}">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/assets/favicon-32.png" sizes="32x32">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="stylesheet" href="/assets/fonts/poppins.css">
<link rel="stylesheet" href="/style.css?v=${version}">
<script src="/script.js?v=${version}" defer></script>
</head>
<body id="top">
<a href="#main" class="skip">${t('Skip to content','Zum Inhalt')}</a>
<header>
  <div class="wrap bar">
    <a class="logo" href="#top" aria-label="Nadim Ghazal">NG<span>.</span><b>Nadim Ghazal</b></a>
    <nav id="nav" aria-label="${t('Main navigation','Hauptnavigation')}">${links}</nav>
    <div class="switch">
      <a lang="en" href="/?lang=en" ${de?'':'aria-current="true"'}>EN</a>
      <a lang="de" href="/de/" ${de?'aria-current="true"':''}>DE</a>
    </div>
    <button id="menu" aria-label="${t('Menu','Menü')}" aria-expanded="false" aria-controls="nav">${icon('menu')}</button>
  </div>
</header>
<main id="main" class="wrap">
  <section id="about" class="hero">
    <div class="location">${icon('pin')} ${c.location}</div>
    <h1>Nadim Ghazal</h1>
    <div class="role">${c.role} <span>React &amp; TypeScript</span></div>
    <p>${c.intro}</p>
    <div class="permit"><i aria-hidden="true"></i> ${c.permit}</div>
    <div class="actions">
      <a class="button primary" href="#projects">${t('View projects','Projekte ansehen')} ${icon('down')}</a>
      <a class="button outline" download href="/assets/${cv}.pdf">${icon('download')} ${t('Download CV','Lebenslauf')} <small>PDF</small></a>
    </div>
    <div class="portrait">
      <picture><source srcset="/assets/photo-nadim.webp" type="image/webp">
        <img fetchpriority="high" src="/assets/photo-nadim.jpg" width="520" height="520" alt="Nadim Ghazal">
      </picture>
    </div>
  </section>
  <section id="projects">
    ${heading(1,t('Client projects','Kundenprojekte'))}
    <p class="caption">${t('Both apps are in use at client businesses. These interactive demos use fictional data.', 'Beide Apps sind bei Kunden im Einsatz. Die interaktiven Demos verwenden fiktive Daten.')}</p>
    <div class="clients">${clients.map(client).join('')}</div>
  </section>
  <section id="independent">
    ${heading(2,t('Independent projects','Eigene Projekte'))}
    <div class="gallery">${c.projects.map(project).join('\n')}</div>
  </section>
  <section id="experience">
    ${heading(3,t('Experience','Berufserfahrung'))}
    ${c.jobs.map(job=>`<div class="job">
      <div><h3>${job.title}</h3>${job.company?`<p>${job.company}</p>`:''}<span>${job.date}</span></div>
      <ul>${job.bullets.map(b=>`<li>${b}</li>`).join('')}</ul>
    </div>`).join('')}
  </section>
  <section id="skills">
    ${heading(4,t('Skills','Kenntnisse'))}
    <dl>${c.skills.map(([label,body])=>`<div><dt>${label}</dt><dd>${body}</dd></div>`).join('')}
      <div><dt>${t('How I work','Arbeitsweise')}</dt><dd>${c.workflow}</dd></div>
    </dl>
  </section>
  <section id="education">
    ${heading(5,t('Education & languages','Ausbildung & Sprachen'))}
    <dl>
      <div><dt>${t('Bachelor of Computer Science','Bachelor in Informatik')}</dt><dd>Lebanese International University, Beirut · ${t('June','Juni')} 2022</dd></div>
      <div><dt>IT Essentials</dt><dd>Cisco Networking Academy · ${t('June','Juni')} 2019</dd></div>
      <div id="languages"><dt>${t('Languages','Sprachen')}</dt><dd>${c.languages}</dd></div>
    </dl>
  </section>
  <section id="contact">
    ${heading(6,t('Get in touch','Kontakt'))}
    <div class="contacts">
      <div>
        <p>${c.contact}</p>
        <a href="mailto:${email}">${email}</a>
        <a href="tel:+41767948518">+41 76 794 85 18</a>
        <div class="actions">
          <a href="https://www.linkedin.com/in/nadimghazal71/">LinkedIn ${icon('external')}</a>
          <a href="${c.github}">GitHub ${icon('external')}</a>
        </div>
      </div>
      <form hidden method="post" action="https://formsubmit.co/ajax/${email}"
        data-ok="${t('Message sent. Thank you!', 'Vielen Dank für Ihre Nachricht!')}"
        data-fail="${t('Could not send. Please email me directly.', 'Versand fehlgeschlagen. Bitte schreiben Sie mir per E-Mail.')}"
        data-loading="${t('Sending…','Wird gesendet…')}">
        <label>${t('Name','Name')}<input name="name" required autocomplete="name" maxlength="100"></label>
        <label>${t('Email','E-Mail')}<input type="email" name="email" required autocomplete="email" maxlength="254"></label>
        <label>${t('Message','Nachricht')}<textarea name="message" rows="4" required maxlength="5000"></textarea></label>
        <input name="_honey" hidden tabindex="-1" autocomplete="off">
        <button class="button primary">${t('Send message','Nachricht senden')} ${icon('arrow')}</button>
        <div role="status"></div>
      </form>
    </div>
  </section>
</main>
<footer class="wrap"><span>© Nadim Ghazal</span><a href="#top">${t('Back to top','Nach oben')} ↑</a></footer>
</body>
</html>
`;
}

mkdirSync('de',{recursive:true});
writeFileSync('index.html', render(false).replace(/ +$/gm, ''));
writeFileSync('de/index.html', render(true).replace(/ +$/gm, ''));

// Keep previously shared demo links working.
const demo = portfolio(false).projects.find(item => item.id === 'deutsch').demo;
writeFileSync('projects/deutsch/index.html', `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="refresh" content="0;url=${demo}">
<link rel="canonical" href="${demo}">
<title>Deutsch lernen</title>
</head>
<body><a href="${demo}">Deutsch lernen · Demo öffnen</a></body>
</html>
`);
