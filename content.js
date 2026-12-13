// Content for both static pages. Run node scripts/build.mjs after edits.
const github = 'https://github.com/nadimghazal71-code';

function portfolio(de) {
  const t = (en, german) => de ? german : en;
  return {
    github,
    title: t('Nadim Ghazal | Frontend Developer in Zurich', 'Nadim Ghazal | Frontend-Entwickler in Zürich'),
    description: t(
      'Zurich-based frontend developer working with React and TypeScript. Explore my banking experience, document tools and live Swiss QR-Bill Studio demo.',
      'Frontend-Entwickler in Zürich mit Erfahrung in React, TypeScript, Banking und PDF-Erstellung. Entdecken Sie meine Projekte und testen Sie Swiss QR-Bill Studio.'
    ),
    role: t('Frontend Developer', 'Frontend-Entwickler'),
    location: t('Based in Zurich, Switzerland', 'Zürich, Schweiz'),
    permit: t('Swiss B permit · No sponsorship required', 'Aufenthaltsbewilligung B · In der Schweiz arbeitsberechtigt'),
    intro: t(
      'I built and tested web and mobile banking interfaces at Lyst Technologies. As a freelancer, I developed reusable React components for a document editor and worked on PDF generators.',
      'Bei Lyst Technologies habe ich Banking-Oberflächen für Web und Mobilgeräte entwickelt und getestet. Als Freelancer habe ich wiederverwendbare React-Komponenten für einen Dokumenteditor entwickelt und an PDF-Generatoren mitgearbeitet.'
    ),
    projects: [
      {
        id: 'qr-bill', name: 'Swiss QR-Bill Studio', demo: '/projects/qr-bill/',
        source: github + '/swiss-qr-bill-studio',
        tools: ['React', 'TypeScript', 'Vitest', 'GitHub Actions'],
        text: t('Create a Swiss QR-bill and see which payment details need fixing as you type. The form and HTTP API share one TypeScript library for checking IBANs, references and amounts.',
                'Schweizer QR-Rechnungen erstellen und Fehler direkt bei der Eingabe erkennen. Formular und HTTP-API prüfen IBANs, Referenzen und Beträge mit derselben TypeScript-Bibliothek.'),
        evidence: t('119 automated tests for validation and the API', '119 automatisierte Tests für Prüfregeln und API'),
        studyTitle: t('Shared validation','Gemeinsame Prüfregeln'),
        study: [
          [t('Why share the rules?', 'Warum gemeinsame Prüfregeln?'),
           t('If two copies of a rule drift apart, the API can reject a reference the form accepted. I put the rules in one package that both applications use.',
             'Wenn zwei Versionen einer Regel voneinander abweichen, kann die API eine im Formular akzeptierte Referenz ablehnen. Deshalb habe ich die Regeln in einem gemeinsamen Paket gebündelt.')],
          [t('Try an invalid amount', 'Einen ungültigen Betrag testen'),
           t('Open the QR-IBAN / QRR example in the demo. Change 1949.75 to 0. The amount check fails and the form identifies the relevant rule. Restore 1949.75 to clear the error.',
             'Öffnen Sie in der Demo das Beispiel QR-IBAN / QRR. Ändern Sie 1949.75 auf 0. Das Formular markiert den Betrag und zeigt die verletzte Regel an. Bei 1949.75 verschwindet der Fehler wieder.')],
          [t('How I test it', 'So teste ich'),
           t('I use published SIX examples and deliberately incorrect check digits to test the validation logic. GitHub Actions runs Vitest on pull requests.',
             'Ich teste die Prüfregeln mit veröffentlichten SIX-Beispielen und bewusst falschen Prüfziffern. GitHub Actions führt Vitest bei Pull Requests aus.')]
        ]
      },
      {
        id: 'schoolbridge', name: 'SchoolBridge', demo: 'https://schoolbridge.ghazalcode.ch/',
        tools: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL'],
        text: t('I built a school portal prototype for grades, attendance and parent messages. It supports English, French and Arabic, including right-to-left layouts. The demo uses fictional schools and students.',
                'Mein Schulportal für Noten, Absenzen und Elternnachrichten unterstützt Englisch, Französisch und Arabisch, auch von rechts nach links. Der Prototyp verwendet fiktive Schulen und Schülerdaten.'),
        studyTitle: t('Student access','Zugriffsrechte'),
        study: [
          [t('The missing records', 'Fehlende Einträge'),
           t('Newly invited students could sign in but could not see their own grades and attendance.',
             'Neu eingeladene Schülerinnen und Schüler konnten sich anmelden, sahen aber ihre eigenen Noten und Absenzen nicht.')],
          [t('The fix', 'Die Korrektur'),
           t('I fixed the link between the new account and its student profile so the portal could find the right records.',
             'Ich habe die Zuordnung des neuen Kontos zum Schülerprofil korrigiert, damit das Portal die richtigen Einträge findet.')],
          [t('Two regression checks', 'Zwei Regressionstests'),
           t('I added tests for both sides of the permission rule. A student can view their own records and cannot access another student’s data.',
             'Ich habe beide Seiten der Zugriffsregel getestet. Die eigenen Einträge sind sichtbar. Daten anderer Schülerinnen und Schüler bleiben geschützt.')]
        ]
      },
      {
        id: 'deutsch', name: 'Deutsch lernen', demo: 'https://deutsch-lernen-demo.deutsch-lernen.workers.dev/',
        source: github + '/Deutsch-App', tools: ['React', 'TypeScript', 'Python', 'IndexedDB'],
        text: t('I built this web app to practise German offline. It schedules vocabulary reviews based on how well I remember each word and generates grammar exercises from real German sentences.',
                'Ich habe diese Web-App entwickelt, um offline Deutsch zu üben. Sie plant Wiederholungen danach, wie gut ich ein Wort kenne, und erstellt Grammatikübungen aus echten deutschen Sätzen.'),
        evidence: t('2,000 words and 33 grammar topics · No sign-up', '2’000 Wörter und 33 Grammatikthemen · Ohne Anmeldung'),
        studyTitle: t('Learning offline', 'Offline lernen'),
        study: [
          [t('Building the word list', 'Die Wortliste erstellen'),
           t('I wrote a Python script that pairs frequent words from Tatoeba sentences with definitions, plurals and verb forms from Wiktionary.',
             'Mein Python-Skript verknüpft häufige Wörter aus Tatoeba-Sätzen mit Bedeutungen, Pluralformen und Verbformen aus Wiktionary.')],
          [t('Studying without a signal', 'Ohne Empfang üben'),
           t('A service worker saves the app and its exercises on the device. The demo stores progress in IndexedDB, so learners can pick up where they left off in the same browser.',
             'Ein Service Worker speichert die App und die Übungen auf dem Gerät. Die Demo sichert den Lernstand in IndexedDB. So kann man im selben Browser weiterlernen.')],
          [t('Choosing what comes next', 'Die nächste Wiederholung'),
           t('After each flashcard, the learner rates how hard it was to recall. I use the FSRS algorithm to calculate when that word should come up again.',
             'Nach jeder Karte bewertet man, wie schwer es war, sich an das Wort zu erinnern. Der FSRS-Algorithmus berechnet daraus den nächsten Wiederholungstermin.')]
        ],
        // Sample questions from Deutsch-App, app/src/grammar/topics/zweiteilig.ts
        questions: [
          ['Er hat weder ein Auto ___ ein Velo.', ['oder', 'noch', 'sondern', 'aber'], 'noch', 'weder … noch'],
          ['Ich mag ___ Katzen als auch Hunde.', ['weder', 'sowohl', 'entweder', 'zwar'], 'sowohl', 'sowohl … als auch'],
          ['Wir fahren entweder mit dem Zug ___ mit dem Bus.', ['oder', 'noch', 'als auch', 'aber'], 'oder', 'entweder … oder']
        ]
      }
    ],
    jobs: [
      {
        title: t('Freelance React Developer', 'Freiberuflicher React-Entwickler'),
        date: t('Oct 2024 – Jan 2026', 'Okt. 2024 – Jan. 2026'),
        bullets: t([
          'Built reusable React components for a browser-based document editor so different templates could share the same interface elements.',
          'Adapted the editor’s layout for desktop and smaller screens.',
          'Worked on PDF generators that turned the templates people edited in the browser into finished PDF documents.'
        ], [
          'Wiederverwendbare React-Komponenten für einen webbasierten Dokumenteditor entwickelt. Dadurch liessen sich dieselben Bedienelemente in verschiedenen Vorlagen einsetzen.',
          'Das Layout des Editors an Desktop- und kleinere Bildschirme angepasst.',
          'An PDF-Generatoren mitgearbeitet, die aus den im Browser bearbeiteten Vorlagen fertige PDF-Dokumente erstellen.'
        ])
      },
      {
        title: t('Software Developer / Technical Consultant', 'Softwareentwickler und technischer Berater'),
        date: t('Nov 2023 – Sep 2024', 'Nov. 2023 – Sept. 2024'),
        company: 'Lyst Technologies · Beirut',
        bullets: t([
          'Built web and mobile banking interfaces with JavaScript, HTML and CSS on Lyst’s proprietary platform.',
          'Clarified requirements with project managers and banking clients, then manually tested layouts and behaviour against those specifications.',
          'Designed BIRT reports and checked their data and formatting across multiple test scenarios.',
          'Trained new developers in the team’s coding standards.'
        ], [
          'Banking-Oberflächen für Web und Mobilgeräte mit JavaScript, HTML und CSS auf der firmeneigenen Plattform entwickelt.',
          'Anforderungen mit Projektleitung und Bankkunden geklärt und Darstellung und Funktionen anhand der Vorgaben manuell getestet.',
          'BIRT-Berichte erstellt und Daten sowie Formatierung in verschiedenen Testszenarien geprüft.',
          'Neue Teammitglieder in die Programmierstandards eingeführt.'
        ])
      },
      {
        title: t('Software Developer Intern', 'Praktikum in der Softwareentwicklung'),
        date: t('Sep 2023 – Nov 2023', 'Sept. 2023 – Nov. 2023'),
        company: 'Lyst Technologies · Beirut',
        bullets: [t('Contributed to web and mobile banking interfaces and created dynamic reports in BIRT.',
                    'An Banking-Oberflächen für Web und Mobilgeräte mitgearbeitet und dynamische Berichte mit BIRT erstellt.')]
      }
    ],
    skills: [
      ['Frontend', 'React, TypeScript, JavaScript, Next.js, HTML, CSS, React Native'],
      [t('Testing & tools', 'Tests & Tools'), t('Manual testing', 'Manuelle Tests') + ', Vitest, GitHub Actions, Git, Vite, Chrome DevTools'],
      [t('Data & reporting', 'Daten & Berichte'), 'SQL, PostgreSQL, Supabase, BIRT Report Designer, ' + t('PDF generation', 'PDF-Erstellung')]
    ],
    workflow: t('I use AI as a coding assistant to explore solutions and draft code, then review and test the changes myself.',
                'Ich nutze KI als Programmierhilfe für Lösungsideen und Codeentwürfe und prüfe und teste die Änderungen selbst.'),
    languages: t('English C1 · German B2 · Arabic (native)', 'Englisch C1 · Deutsch B2 · Arabisch (Muttersprache)'),
    contact: t('I’m based in Zurich and open to frontend roles in Zurich and Aargau. I’d be happy to walk your team through one of my projects.',
               'Ich wohne in Zürich und suche eine Stelle in der Frontend-Entwicklung im Raum Zürich oder im Aargau. Gerne zeige ich Ihrem Team eines meiner Projekte.')
  };
}

module.exports = portfolio;
