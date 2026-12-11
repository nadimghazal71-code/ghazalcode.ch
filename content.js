/*
  All the text shown on the site lives in this file, once per language:
  CONTENT.en and CONTENT.de have the same shape. script.js renders whichever
  language is active (English by default, switchable in the navbar). To
  change any wording, edit both languages here; you shouldn't need to touch
  index.html or script.js for text changes.
*/
const CONTENT = {
  en: {
    meta: {
      title: "Nadim Ghazal — React Developer in Zurich",
      description: "React developer based in Zurich building front-end applications with AI-assisted development. Portfolio, experience and live projects built with Claude."
    },

    // Labels for the nav bar links, keyed to match the section IDs in index.html
    nav: { about: "About", skills: "Skills", languages: "Languages", experience: "Experience", education: "Education", projects: "Projects", contact: "Contact" },
    langSwitch: { aria: "Deutsche Version anzeigen" },

    // Top banner: name, role, tagline, and the CTA button
    hero: {
      eyebrow: "Hello, I'm",
      role: "React Developer | Frontend Engineer | AI-Assisted Development",
      tagline: "React developer working AI-first: I design, build and ship front-end applications with Claude as my AI pair programmer, while I own the architecture, code review and quality. Based in Zurich with a Swiss work permit and immediately available.",
      contactBtn: "Get in Touch"
    },

    about: {
      tag: "About",
      heading: "A little about me",
      bio: "React developer with a bachelor's degree in computer science and hands-on experience delivering front-end applications for the banking, fintech, and real estate automation sectors. I work AI-first: this portfolio and every project on it were designed, built and deployed with Claude as my AI pair programmer, shipping working applications in a fraction of the usual time while I own architecture, code review and quality. Previous professional experience at Lyst Technologies includes building and testing front-end interfaces for banking clients and designing complex BIRT data reports. Based in Zurich with Swiss work permit, immediately available.",
      /*
        Only the work permit is shown. Nationality, civil status, address and
        date of birth are personal data that a public page has no reason to
        publish, and contact details already live in the Contact section.

        A `value` given as an array renders one line per entry (script.js
        renderAbout); `highlight: true` gives the card the full-width treatment.
      */
      info: [
        { label: "Work Permit", value: "B Permit — no sponsorship required", highlight: true }
      ]
    },

    skills: {
      tag: "Skills",
      heading: "What I bring to the table",
      // `featured: true` gives a category the wide card across the top of the grid
      categories: [
        { icon: "🤖", title: "AI Development", items: "Claude & Claude Code, AI pair programming, prompt engineering, rapid prototyping", featured: true },
        { icon: "⚛️", title: "Frontend", items: "React, React Native, TypeScript, JavaScript (ES6+), HTML5, CSS3, Responsive Design" },
        { icon: "📊", title: "Reporting", items: "BIRT Report Design, Data Validation, Business Analysis" },
        { icon: "🗄️", title: "Backend / DB", items: "Java, C++, PHP, SQL, Database Maintenance" },
        { icon: "🛠️", title: "Tools", items: "Git & GitHub, Vite, Expo, Chrome DevTools, Microsoft Office, Postman (basic)" }
      ]
    },

    // pct controls how full each proficiency bar renders (0-100)
    languages: {
      tag: "Languages",
      heading: "Languages I speak",
      list: [
        { name: "English", level: "Professional Proficiency (C1)", pct: 90 },
        { name: "German", level: "A2 completed, B1 in progress", pct: 45 },
        { name: "Arabic", level: "Native", pct: 100 }
      ]
    },

    experience: {
      tag: "Experience",
      heading: "Where I've worked",
      jobs: [
        {
          date: "Oct 2024 — Jan 2026",
          title: "Freelance React Developer",
          org: "Self-employed",
          bullets: [
            "Developing frontend components in React",
            "Building and maintaining responsive UI features for a web-based template editor"
          ]
        },
        {
          date: "Nov 2023 — Sep 2024",
          title: "Software Developer / Technical Consultant",
          org: "Lyst Technologies | Beirut, Lebanon",
          bullets: [
            "Developed and manually tested frontend components for banking web and mobile applications using HTML, CSS, and JavaScript, verifying UI accuracy and functional correctness against client specifications",
            "Designed and validated complex BIRT reports for banking clients, ensuring data accuracy and output consistency across multiple test scenarios",
            "Managed full development life cycle from requirements analysis through design, implementation, and client delivery for major banking clients",
            "Mentored and onboarded new team members, guiding them through development standards and best practices",
            "Collaborated with project managers and client stakeholders to deliver high-quality solutions on schedule"
          ]
        },
        {
          date: "Sep 2023 — Nov 2023",
          title: "Software Developer Intern",
          org: "Lyst Technologies | Beirut, Lebanon",
          bullets: [
            "Contributed to frontend web and mobile app development using HTML, CSS, and JavaScript on a proprietary fintech platform",
            "Created dynamic BIRT reports to support business analysis and client decision-making"
          ]
        }
      ]
    },

    education: {
      tag: "Education",
      heading: "My academic path",
      items: [
        {
          date: "Oct 2017 — June 2022",
          title: "Bachelor of Computer Science",
          org: "Lebanese International University, Beirut",
          bullets: ["Core modules: Software Development (Java, C++), Web Development (HTML, CSS, PHP, Bootstrap), Android App Development, Database Systems"]
        },
        {
          date: "Mar 2019 — Jun 2019",
          title: "CISCO IT Essentials (ITE) Certificate",
          org: "Cisco Networking Academy",
          bullets: []
        }
      ]
    },

    /*
      One card per project, shown in this order (left to right, then the next
      row). `demo` is a live, clickable build on this domain or a subdomain of
      it; `repo` is the public source. Either can be omitted and the button
      simply won't render; `note` shows a short line in their place, e.g. for a
      project that has no public build yet (see script.js renderProjects).
    */
    projects: {
      tag: "Projects",
      heading: "Built by me, AI-assisted",
      intro: "I designed, built and shipped every project here — and this website itself — leveraging AI as a pair programmer. The architecture, code review and testing are mine.",
      demoLabel: "Live demo ↗",
      repoLabel: "Code on GitHub ↗",
      items: [
        {
          title: "SchoolBridge",
          description: "A multi-school management platform for Lebanon — grades, attendance, homework, timetables, report cards and parent messaging in one place — built with Claude in English, French and fully right-to-left Arabic. Every permission is enforced in the database with row-level security, backed by over 350 automated tests, three QA review rounds and backup-restore drills. The demo runs on made-up schools.",
          tags: ["Claude Code", "Next.js", "TypeScript", "Supabase", "PostgreSQL", "Arabic RTL"],
          image: "assets/project-schoolbridge.png",
          imageAlt: "A teacher's gradebook on desktop next to the same app on a phone, mirrored right to left for Arabic",
          demo: "https://schoolbridge.ghazalcode.ch/"
        },
        {
          title: "Swiss QR-Bill Studio",
          description: "A generator, validator and decoder for the Swiss QR-bill — the payment slip on every Swiss invoice since 2020 — built with Claude. Implements the SIX Implementation Guidelines v2.3: IBAN validation, the Modulo 10 recursive check digit, ISO 11649 creditor references, and the full Swiss Payments Code, with the slip rendered at true 210 × 105 mm for print.",
          tags: ["Claude Code", "React", "TypeScript", "Vite", "Swiss Payment Standards"],
          image: "assets/project-qr-bill.png",
          imageAlt: "A Swiss QR-bill payment slip with its QR code and Swiss cross",
          demo: "projects/qr-bill/",
          repo: "https://github.com/nadimghazal71-code/swiss-qr-bill-studio"
        },
        {
          title: "Five Minutes Studio",
          description: "A browser studio for producing the low-poly animated comedy shorts of Hayda Ghalat, built with Claude. Each vertical 9:16 episode is a three.js scene in a retro PS1 style with Arabic subtitles, driven by an editable timeline for camera, acting and subtitles: scrub it, retime scenes, add a voice-over and export the finished video. Characters, sets and sound are all procedural, and it installs as an offline app.",
          tags: ["Claude", "React", "TypeScript", "Three.js", "React Three Fiber"],
          image: "assets/project-five-minutes-studio.png",
          imageAlt: "A video editor with a phone-sized preview of a low-poly character, and a timeline of scenes, narration and subtitles",
          demo: "https://fiveminutestudio.ghazalcode.ch/",
          repo: "https://github.com/nadimghazal71-code/five-minutes-studio"
        },
        {
          title: "Deutsch Trainer — A1, A2 & B1",
          description: "A vocabulary trainer covering three Goethe word lists — 3,211 words across A1, A2 and B1 — built with Claude while studying for the exams myself. Each level is a separate track with its own spaced-repetition schedule and progress, on both the web app and the React Native build.",
          tags: ["Claude Code", "JavaScript", "React Native", "Expo"],
          image: "assets/project-deutsch.png",
          imageAlt: "A vocabulary flashcard reading 'die Ausbildung' with its level progress dots",
          demo: "projects/deutsch/",
          repo: "https://github.com/nadimghazal71-code/a2-deutsch-app"
        }
      ]
    },

    contact: {
      tag: "Contact",
      heading: "Let's work together",
      text: "Have an opportunity, project, or just want to say hi? Fill out the form or reach me directly through the details below.",
      details: [
        { label: "Email", value: "nadimghazal71@gmail.com", href: "mailto:nadimghazal71@gmail.com" },
        { label: "Phone", value: "+41 76 794 85 18", href: "tel:+41767948518" },
        { label: "Location", value: "Zurich" }
      ],
      refs: "References upon request",
      form: {
        name: "Your Name",
        email: "Your Email",
        message: "Your Message",
        submit: "Send Message",
        // Messages are relayed by FormSubmit, which needs no account: it posts to
        // the address below and forwards it on. Swap the endpoint for a different
        // service (Formspree, Web3Forms) and nothing else has to change.
        endpoint: "https://formsubmit.co/ajax/nadimghazal71@gmail.com",
        subject: "New message from ghazalcode.ch",
        sending: "Sending…",
        success: "Thanks for reaching out — your message is on its way. I'll reply shortly.",
        error: "Something went wrong sending that. Please email me directly at nadimghazal71@gmail.com."
      }
    },

    // {year} is replaced with the current year automatically in script.js
    footer: "© {year} Nadim Ghazal. All rights reserved."
  },

  de: {
    meta: {
      title: "Nadim Ghazal — React-Entwickler in Zürich",
      description: "React-Entwickler im Raum Zürich, der Frontend-Anwendungen mit KI-gestützter Entwicklung baut. Portfolio, Erfahrung und live Projekte, entwickelt mit Claude."
    },

    nav: { about: "Über mich", skills: "Kenntnisse", languages: "Sprachen", experience: "Erfahrung", education: "Ausbildung", projects: "Projekte", contact: "Kontakt" },
    langSwitch: { aria: "Show English version" },

    hero: {
      eyebrow: "Hallo, ich bin",
      role: "React-Entwickler | Frontend-Engineer | KI-gestützte Entwicklung",
      tagline: "React-Entwickler mit AI-first-Arbeitsweise: Ich konzipiere, entwickle und veröffentliche Frontend-Anwendungen mit Claude als KI-Pair-Programmer, während Architektur, Code-Review und Qualität in meiner Verantwortung liegen. Im Raum Zürich, mit Schweizer Arbeitsbewilligung und per sofort verfügbar.",
      contactBtn: "Kontakt aufnehmen"
    },

    about: {
      tag: "Über mich",
      heading: "Kurz über mich",
      bio: "React-Entwickler mit einem Bachelorabschluss in Informatik und praktischer Erfahrung in der Entwicklung von Frontend-Anwendungen für die Banken-, Fintech- und Immobilien-Branche. Ich arbeite AI-first: Dieses Portfolio und alle Projekte darauf habe ich mit Claude als KI-Pair-Programmer konzipiert, entwickelt und veröffentlicht – funktionierende Anwendungen in einem Bruchteil der üblichen Zeit, während Architektur, Code-Review und Qualität in meiner Verantwortung liegen. Bei Lyst Technologies war ich unter anderem für die Entwicklung und das Testen von Frontend-Oberflächen für Bankkunden sowie für die Gestaltung komplexer BIRT-Datenreports zuständig. Im Raum Zürich, mit Schweizer Arbeitsbewilligung und per sofort verfügbar.",
      info: [
        { label: "Arbeitsbewilligung", value: "B-Bewilligung — kein Sponsoring erforderlich", highlight: true }
      ]
    },

    skills: {
      tag: "Kenntnisse",
      heading: "Kenntnisse & Tools",
      categories: [
        { icon: "🤖", title: "KI-Entwicklung", items: "Claude & Claude Code, KI-Pair-Programming, Prompt Engineering, Rapid Prototyping", featured: true },
        { icon: "⚛️", title: "Frontend", items: "React, React Native, TypeScript, JavaScript (ES6+), HTML5, CSS3, Responsive Design" },
        { icon: "📊", title: "Reporting", items: "BIRT Report Design, Datenvalidierung, Business-Analyse" },
        { icon: "🗄️", title: "Backend / DB", items: "Java, C++, PHP, SQL, Datenbankpflege" },
        { icon: "🛠️", title: "Tools", items: "Git & GitHub, Vite, Expo, Chrome DevTools, MS Office, Postman (Grundkenntnisse)" }
      ]
    },

    languages: {
      tag: "Sprachen",
      heading: "Meine Sprachen",
      list: [
        { name: "Englisch", level: "Verhandlungssicher (C1)", pct: 90 },
        { name: "Deutsch", level: "A2 abgeschlossen, B1 läuft", pct: 45 },
        { name: "Arabisch", level: "Muttersprache", pct: 100 }
      ]
    },

    experience: {
      tag: "Erfahrung",
      heading: "Berufserfahrung",
      jobs: [
        {
          date: "10/2024 — 01/2026",
          title: "Freelance React-Entwickler",
          org: "Selbstständig",
          bullets: [
            "Entwicklung von Frontend-Komponenten in React",
            "Aufbau und Pflege responsiver UI-Funktionen für einen webbasierten Template-Editor"
          ]
        },
        {
          date: "11/2023 — 09/2024",
          title: "Software-Entwickler / Technical Consultant",
          org: "Lyst Technologies | Beirut, Libanon",
          bullets: [
            "Entwicklung und manuelles Testen von Frontend-Komponenten für Banking-Web- und Mobile-Anwendungen mit HTML, CSS und JavaScript; Überprüfung der UI-Genauigkeit und funktionalen Korrektheit gemäss Kundenanforderungen",
            "Gestaltung und Validierung komplexer BIRT-Reports für Bankkunden, Sicherstellung von Datenqualität und Ergebniskonsistenz über mehrere Testszenarien",
            "Verantwortung für den gesamten Entwicklungszyklus von der Anforderungsanalyse über Design und Implementierung bis zur Auslieferung an wichtige Bankkunden",
            "Einarbeitung und Mentoring neuer Teammitglieder in Entwicklungsstandards und Best Practices",
            "Zusammenarbeit mit Projektleitenden und Kunden zur termingerechten Lieferung hochwertiger Lösungen"
          ]
        },
        {
          date: "09/2023 — 11/2023",
          title: "Software-Entwickler Praktikant",
          org: "Lyst Technologies | Beirut, Libanon",
          bullets: [
            "Mitarbeit an der Frontend-Entwicklung für Web- und Mobile-Apps mit HTML, CSS und JavaScript auf einer proprietären Fintech-Plattform",
            "Erstellung von BIRT-Reports zur Unterstützung von Geschäftsanalysen und Kundenentscheidungen"
          ]
        }
      ]
    },

    education: {
      tag: "Ausbildung",
      heading: "Mein Werdegang",
      items: [
        {
          date: "10/2017 — 06/2022",
          title: "Bachelor of Computer Science",
          org: "Lebanese International University, Beirut",
          bullets: ["Kernmodule: Softwareentwicklung (Java, C++), Webentwicklung (HTML, CSS, PHP, Bootstrap), Android-App-Entwicklung, Datenbanksysteme"]
        },
        {
          date: "03/2019 — 06/2019",
          title: "CISCO IT Essentials (ITE) Zertifikat",
          org: "Cisco Networking Academy",
          bullets: []
        }
      ]
    },

    projects: {
      tag: "Projekte",
      heading: "Von mir entwickelt, KI-gestützt",
      intro: "Jedes Projekt hier – und diese Website selbst – habe ich konzipiert, entwickelt und veröffentlicht, mit KI als Pair-Programmer. Architektur, Code-Review und Tests liegen bei mir.",
      demoLabel: "Live-Demo ↗",
      repoLabel: "Code auf GitHub ↗",
      items: [
        {
          title: "SchoolBridge",
          description: "Verwaltungsplattform für viele Schulen im Libanon – Noten, Anwesenheit, Hausaufgaben, Stundenpläne, Zeugnisse und Elternkommunikation an einem Ort –, mit Claude entwickelt, auf Englisch, Französisch und vollständig rechts-nach-links auf Arabisch. Jede Berechtigung wird in der Datenbank per Row-Level Security durchgesetzt, abgesichert durch über 350 automatisierte Tests, drei QA-Runden und Backup-Restore-Übungen. Die Demo läuft mit erfundenen Schulen.",
          tags: ["Claude Code", "Next.js", "TypeScript", "Supabase", "PostgreSQL", "Arabisch RTL"],
          image: "assets/project-schoolbridge.png",
          imageAlt: "Ein Notenbuch für Lehrpersonen am Desktop neben derselben App auf dem Handy, für Arabisch von rechts nach links gespiegelt",
          demo: "https://schoolbridge.ghazalcode.ch/"
        },
        {
          title: "Swiss QR-Bill Studio",
          description: "Generator, Validator und Decoder für die Schweizer QR-Rechnung – den Zahlteil auf jeder Schweizer Rechnung seit 2020 –, entwickelt mit Claude. Umsetzung der SIX Implementation Guidelines v2.3: IBAN-Validierung, rekursive Modulo-10-Prüfziffer, ISO-11649-Creditor-Referenzen und der vollständige Swiss Payments Code, mit druckgenauem Zahlteil im Format 210 × 105 mm.",
          tags: ["Claude Code", "React", "TypeScript", "Vite", "Schweizer Zahlungsstandards"],
          image: "assets/project-qr-bill.png",
          imageAlt: "Ein Schweizer QR-Zahlteil mit QR-Code und Schweizerkreuz",
          demo: "projects/qr-bill/",
          repo: "https://github.com/nadimghazal71-code/swiss-qr-bill-studio"
        },
        {
          title: "Five Minutes Studio",
          description: "Ein Browser-Studio für die animierten Low-Poly-Comedy-Kurzvideos von Hayda Ghalat, entwickelt mit Claude. Jede Episode im Hochformat 9:16 ist eine three.js-Szene im Retro-PS1-Look mit arabischen Untertiteln, gesteuert über eine bearbeitbare Timeline für Kamera, Figuren und Untertitel: durchspulen, Szenen neu timen, Sprachaufnahme hinzufügen und das fertige Video exportieren. Figuren, Kulissen und Sound sind komplett prozedural erzeugt, und das Studio lässt sich als Offline-App installieren.",
          tags: ["Claude", "React", "TypeScript", "Three.js", "React Three Fiber"],
          image: "assets/project-five-minutes-studio.png",
          imageAlt: "Ein Video-Editor mit Handy-Vorschau einer Low-Poly-Figur und einer Timeline aus Szenen, Sprachaufnahme und Untertiteln",
          demo: "https://fiveminutestudio.ghazalcode.ch/",
          repo: "https://github.com/nadimghazal71-code/five-minutes-studio"
        },
        {
          title: "Deutsch Trainer — A1, A2 & B1",
          description: "Vokabeltrainer mit drei Goethe-Wortlisten – 3’211 Wörter aus A1, A2 und B1 –, mit Claude entwickelt während meiner eigenen Prüfungsvorbereitung. Jedes Niveau ist ein eigener Lernpfad mit Spaced Repetition und separatem Lernfortschritt, als Web-App und als React-Native-App.",
          tags: ["Claude Code", "JavaScript", "React Native", "Expo"],
          image: "assets/project-deutsch.png",
          imageAlt: "Eine Vokabelkarte mit «die Ausbildung» und den Fortschrittspunkten des Niveaus",
          demo: "projects/deutsch/",
          repo: "https://github.com/nadimghazal71-code/a2-deutsch-app"
        }
      ]
    },

    contact: {
      tag: "Kontakt",
      heading: "Lassen Sie uns zusammenarbeiten",
      text: "Sie haben eine Stelle, ein Projekt oder möchten einfach Hallo sagen? Füllen Sie das Formular aus oder kontaktieren Sie mich direkt.",
      details: [
        { label: "E-Mail", value: "nadimghazal71@gmail.com", href: "mailto:nadimghazal71@gmail.com" },
        { label: "Telefon", value: "+41 76 794 85 18", href: "tel:+41767948518" },
        { label: "Ort", value: "Zürich" }
      ],
      refs: "Referenzen auf Anfrage",
      form: {
        name: "Ihr Name",
        email: "Ihre E-Mail",
        message: "Ihre Nachricht",
        submit: "Nachricht senden",
        endpoint: "https://formsubmit.co/ajax/nadimghazal71@gmail.com",
        subject: "New message from ghazalcode.ch",
        sending: "Wird gesendet…",
        success: "Vielen Dank für Ihre Nachricht – sie ist unterwegs. Ich melde mich in Kürze.",
        error: "Beim Senden ist etwas schiefgelaufen. Bitte schreiben Sie mir direkt an nadimghazal71@gmail.com."
      }
    },

    footer: "© {year} Nadim Ghazal. Alle Rechte vorbehalten."
  }
};
