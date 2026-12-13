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
        id: 'studio', name: 'Five Minutes Studio', demo: 'https://fiveminutestudio.ghazalcode.ch/',
        source: github + '/five-minutes-studio', tools: ['React', 'TypeScript', 'Three.js', 'React Three Fiber'],
        text: t('I built a browser editor for my Lebanese Arabic comedy shorts. I can scrub through a 3D scene, adjust the camera and time Arabic subtitles to my voice-over before exporting the video.',
                'Für meine Comedy-Clips auf Libanesisch-Arabisch habe ich einen Animationseditor entwickelt. Im Browser kann ich durch eine 3D-Szene navigieren, die Kamera steuern und arabische Untertitel auf meine Tonspur abstimmen.'),
      },
      {
        id: 'deutsch', name: 'Deutsch Trainer', demo: '/projects/deutsch/',
        source: github + '/a2-deutsch-app', tools: ['JavaScript', 'React Native', 'Expo'],
        text: t('I made this vocabulary trainer to practise German. The web and mobile apps cover over 3,200 words from A1 to B1. Each level schedules its own reviews so I can revisit earlier vocabulary as I progress.',
                'Zum Deutschlernen habe ich einen Vokabeltrainer mit über 3’200 Wörtern von A1 bis B1 entwickelt. Jede Stufe hat ihren eigenen Wiederholungsplan. So kann ich frühere Wörter im Browser oder auf dem Smartphone auffrischen.'),
        alt: t('Vocabulary card for “die Ausbildung” and its English translation', 'Lernkarte mit dem Wort „die Ausbildung“ und seiner englischen Übersetzung')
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
