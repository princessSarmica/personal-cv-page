// Every word on the site, in three languages. Edit your CV here.
//
// The "*.text" keys hold real HTML lists. cv.ts reads them apart, so keep
// their shape: one <li> per item, school years in brackets at the end of
// the line, and skills as "Group: one, two, three".

export const languages = {
  en: "English",
  de: "Deutsch",
  sl: "Slovenščina",
} as const;

export const defaultLang = "en";

export const ui = {
  en: {
    "map.title": "Map of me",
    "map.hint": "A round map of my CV. Choose a part to jump to it.",
    "map.education": "Education",
    "map.projects": "Projects",
    "map.achievements": "Achievements",
    "map.code": "Code",
    "map.art": "Art",
    "map.hobbies": "Hobbies",
    "road.follow": "Scroll to follow the road",
    "road.back": "Back to the start",
    "road.contact": "Contact",
    "road.hello": "Say hi",
    "lost.title": "Page not found",
    "lost.heading": "Oops, the road ends here",
    "lost.text": "This page doesn't exist, or it wandered off. Let's roll back to the start.",

    "nav.title": "My CV",
    "nav.languageMenuLabel": "Language menu",

    "intro.name": "Marko Matko Ficko",
    "intro.titles": "Programmer, Digital Artist",
    "intro.contact":
      '<strong>Contact:</strong><br><a href="tel:+38670717950">(+386) 070 717 950</a><br><a href="mailto:markomatkoficko@gmail.com">markomatkoficko@gmail.com</a>',

    "art.title": "Creative Skills",
    "art.text":
      "<ul><li>Digital art &amp; animation: Krita, Clip Studio Paint, Moko</li><li>Design: Affinity Designer, Figma, Canva</li><li>Video editing: CapCut</li><li>Presentations: Microsoft PowerPoint</li></ul>",

    "computer.title": "Computer Skills",
    "computer.text":
      "<ul><li>Programming languages: C, C++, Python, PHP, Kotlin</li><li>Web development: HTML, CSS, JavaScript, TypeScript, React, Next.js, Astro.js, Three.js, Node.js, Express, TailwindCSS, shadcn/ui, better-auth, next-intl</li><li>Databases: PostgreSQL, MySQL, MongoDB</li><li>AI: Claude Code, ChatGPT Codex, Cursor</li><li>Office suites: Microsoft Office 365, LibreOffice</li><li>Operating systems: Windows, Linux (Ubuntu)</li></ul>",

    "education.title": "Education",
    "education.text":
      "<ul><li>Radenci Primary School (2007-2016)</li><li>Franc Miklošič Grammar School, Ljutomer (2016-2020)</li><li>Faculty of Electrical Engineering, Computer Science and Informatics, Maribor FERI<ul><li>Computer Science and Information Technologies, undergraduate (1st cycle) (2020-2023)</li><li>Media Communications, FERI, postgraduate – master's (2nd cycle) (2023-2026)</li></ul></li></ul>",

    "achievement.title": "Achievements",
    "achievement.text":
      '<ul><li><a href="https://www.lokalec.si/video-studentski-domovi-univerze-v-mariboru-nagradili-prvouvrscene-na-natecaju-za-poslikavo-prostorov/" target="_blank" rel="noopener noreferrer">1st place in a competition for a mural design in Student Dorm 1 in Maribor, concept realized in 2024</a></li><li>Finalist at the 18th International Art Award Ex-tempore Ptuj Karneval (<a href="https://nomoresilence.si/wp-content/uploads/2026/02/KATALOG-EX-TEMPORE-PTUJ-KARNEVAL-2026-WEB.pdf" target="_blank" rel="noopener noreferrer">catalogue</a>)</li><li>Co-authored a research paper on recognizing and evaluating AI-generated images (<a href="https://www.igi-global.com/chapter/perception-of-the-aesthetic-value-of-art-in-the-context-of-artificial-intelligence-and-human-creation-among-higher-education-students/388879" target="_blank" rel="noopener noreferrer">IGI Global</a>)</li><li>Authored a paper on choosing a technology stack for web applications (<a href="https://ieeexplore.ieee.org/abstract/document/10959214" target="_blank" rel="noopener noreferrer">IEEE Xplore</a>)</li><li>Finalist in Supercell\u2019s Make Anything campaign (<a href="https://make.supercell.com/en/creation/sweet-candy-doug" target="_blank" rel="noopener noreferrer">Sweet Candy Doug</a>)</li></ul>',

    "hobby.title": "Hobbies",
    "hobby.text":
      '<ul><li>Drawing</li><li>Watching animated series and films</li><li>Playing video games</li><li>Building a <a href="https://feri-notes.netlify.app/" target="_blank" rel="noopener noreferrer">notes website</a></li><li>Learning digital illustration and design</li></ul>',

    "bonus.title": "Other Skills and Finished Projects",
    "bonus.text":
      '<ul><li>German language diploma, level C1</li><li>Category B driving licence</li><li>Independently built a <a href="https://medijska-predilnica.netlify.app/" target="_blank" rel="noopener noreferrer">news website</a> for media communications students</li><li>Independently developed the dynamic web app <a href="https://nextjs-greentouch-app.vercel.app/en" target="_blank" rel="noopener noreferrer">GreenTouch</a>, as part of the project <a href="https://bsihlab.com/projects/greentouch/" target="_blank" rel="noopener noreferrer">GreenTouch: EcoMind Development for Higher Education Future</a></li><li>Storyboard artist for the student film <a href="https://www.imdb.com/title/tt36062438/" target="_blank" rel="noopener noreferrer">Vžig</a></li><li>Took part in RossDraws’ Character Portal Challenge (<a href="https://youtu.be/9xYyfW_Jbnc?si=TUMQyzZWcPXPDMQ4&t=427" target="_blank" rel="noopener noreferrer">video</a>)</li></ul>',
  },
  de: {
    "map.title": "Karte von mir",
    "map.hint": "Eine runde Karte meines Lebenslaufs. Wähle einen Teil, um dorthin zu springen.",
    "map.education": "Ausbildung",
    "map.projects": "Projekte",
    "map.achievements": "Erfolge",
    "map.code": "Code",
    "map.art": "Kunst",
    "map.hobbies": "Hobbys",
    "road.follow": "Scrolle und folge der Straße",
    "road.back": "Zurück zum Start",
    "road.contact": "Kontakt",
    "road.hello": "Hallo sagen",
    "lost.title": "Seite nicht gefunden",
    "lost.heading": "Huch, hier endet die Straße",
    "lost.text": "Diese Seite gibt es nicht, oder sie ist davongerollt. Komm, wir rollen zurück zum Start.",

    "nav.title": "Mein Lebenslauf",
    "nav.languageMenuLabel": "Sprachmenü",

    "intro.name": "Marko Matko Ficko",
    "intro.titles": "Programmierer, Digitalkünstler",
    "intro.contact":
      '<strong>Kontakt:</strong><br><a href="tel:+38670717950">(+386) 070 717 950</a><br><a href="mailto:markomatkoficko@gmail.com">markomatkoficko@gmail.com</a>',

    "art.title": "Kreative Fähigkeiten",
    "art.text":
      "<ul><li>Digitale Kunst &amp; Animation: Krita, Clip Studio Paint, Moko</li><li>Design: Affinity Designer, Figma, Canva</li><li>Videobearbeitung: CapCut</li><li>Präsentationen: Microsoft PowerPoint</li></ul>",

    "computer.title": "Computerkenntnisse",
    "computer.text":
      "<ul><li>Programmiersprachen: C, C++, Python, PHP, Kotlin</li><li>Webentwicklung: HTML, CSS, JavaScript, TypeScript, React, Next.js, Astro.js, Three.js, Node.js, Express, TailwindCSS, shadcn/ui, better-auth, next-intl</li><li>Datenbanken: PostgreSQL, MySQL, MongoDB</li><li>KI: Claude Code, ChatGPT Codex, Cursor</li><li>Office-Pakete: Microsoft Office 365, LibreOffice</li><li>Betriebssysteme: Windows, Linux (Ubuntu)</li></ul>",

    "education.title": "Ausbildung",
    "education.text":
      "<ul><li>Grundschule Radenci (2007-2016)</li><li>Gymnasium Franc Miklošič, Ljutomer (2016-2020)</li><li>Fakultät für Elektrotechnik, Informatik und Informationstechnologien, Maribor FERI<ul><li>Informatik und Informationstechnologien, Bachelor (1. Stufe) (2020-2023)</li><li>Medienkommunikation, FERI, Master (2. Stufe) (2023-2026)</li></ul></li></ul>",

    "achievement.title": "Erfolge",
    "achievement.text":
      '<ul><li><a href="https://www.lokalec.si/video-studentski-domovi-univerze-v-mariboru-nagradili-prvouvrscene-na-natecaju-za-poslikavo-prostorov/" target="_blank" rel="noopener noreferrer">1. Platz bei einem Wettbewerb für die Gestaltung eines Wandbilds im Studentenwohnheim 1 in Maribor, Idee 2024 umgesetzt</a></li><li>Finalist beim 18. Internationalen Kunstpreis Ex-tempore Ptuj Karneval (<a href="https://nomoresilence.si/wp-content/uploads/2026/02/KATALOG-EX-TEMPORE-PTUJ-KARNEVAL-2026-WEB.pdf" target="_blank" rel="noopener noreferrer">Katalog</a>)</li><li>Mitautor eines wissenschaftlichen Artikels über die Erkennung und Bewertung von KI-generierten Bildern (<a href="https://www.igi-global.com/chapter/perception-of-the-aesthetic-value-of-art-in-the-context-of-artificial-intelligence-and-human-creation-among-higher-education-students/388879" target="_blank" rel="noopener noreferrer">IGI Global</a>)</li><li>Autor eines Fachartikels über die Wahl des Technologie-Stacks für Webanwendungen (<a href="https://ieeexplore.ieee.org/abstract/document/10959214" target="_blank" rel="noopener noreferrer">IEEE Xplore</a>)</li><li>Finalist bei Supercells Make-Anything-Kampagne (<a href="https://make.supercell.com/en/creation/sweet-candy-doug" target="_blank" rel="noopener noreferrer">Sweet Candy Doug</a>)</li></ul>',

    "hobby.title": "Hobbys",
    "hobby.text":
      '<ul><li>Zeichnen</li><li>Animierte Serien und Filme schauen</li><li>Videospiele spielen</li><li>Eine <a href="https://feri-notes.netlify.app/" target="_blank" rel="noopener noreferrer">Notizen-Website</a> erstellt</li><li>Digitale Illustration und Gestaltung lernen</li></ul>',

    "bonus.title": "Weitere Fähigkeiten und abgeschlossene Projekte",
    "bonus.text":
      '<ul><li>Deutsches Sprachdiplom, Niveau C1</li><li>Führerschein der Klasse B</li><li>Eigenständig eine <a href="https://medijska-predilnica.netlify.app/" target="_blank" rel="noopener noreferrer">Nachrichten-Website</a> für Studierende der Medienkommunikation entwickelt</li><li>Eigenständig die dynamische Webanwendung <a href="https://nextjs-greentouch-app.vercel.app/en" target="_blank" rel="noopener noreferrer">GreenTouch</a> entwickelt, im Rahmen des Projekts <a href="https://bsihlab.com/projects/greentouch/" target="_blank" rel="noopener noreferrer">GreenTouch: EcoMind Development for Higher Education Future</a></li><li>Storyboard-Künstler für den Studentenfilm <a href="https://www.imdb.com/title/tt36062438/" target="_blank" rel="noopener noreferrer">Vžig</a></li><li>Teilnahme an der Character Portal Challenge von RossDraws (<a href="https://youtu.be/9xYyfW_Jbnc?si=TUMQyzZWcPXPDMQ4&t=427" target="_blank" rel="noopener noreferrer">Video</a>)</li></ul>',
  },
  sl: {
    "map.title": "Moj zemljevid",
    "map.hint": "Okrogel zemljevid mojega življenjepisa. Izberi del, da skočiš nanj.",
    "map.education": "Izobrazba",
    "map.projects": "Projekti",
    "map.achievements": "Dosežki",
    "map.code": "Koda",
    "map.art": "Umetnost",
    "map.hobbies": "Hobiji",
    "road.follow": "Pomikaj se in sledi cesti",
    "road.back": "Nazaj na začetek",
    "road.contact": "Kontakt",
    "road.hello": "Pozdravi",
    "lost.title": "Strani ni mogoče najti",
    "lost.heading": "Ups, tukaj je konec ceste",
    "lost.text": "Ta stran ne obstaja ali pa se je odkotalila. Odkotalimo se nazaj na začetek.",

    "nav.title": "Moj življenjepis",
    "nav.languageMenuLabel": "Meni jezika",

    "intro.name": "Marko Matko Ficko",
    "intro.titles": "Programer, digitalni umetnik",
    "intro.contact":
      '<strong>Kontakt:</strong><br><a href="tel:+38670717950">(+386) 070 717 950</a><br><a href="mailto:markomatkoficko@gmail.com">markomatkoficko@gmail.com</a>',

    "art.title": "Ustvarjalne kompetence",
    "art.text":
      "<ul><li>Digitalna umetnost in animacija: Krita, Clip Studio Paint, Moko</li><li>Oblikovanje: Affinity Designer, Figma, Canva</li><li>Urejanje videa: CapCut</li><li>Predstavitve: Microsoft PowerPoint</li></ul>",

    "computer.title": "Računalniške kompetence",
    "computer.text":
      "<ul><li>Programski jeziki: C, C++, Python, PHP, Kotlin</li><li>Spletni razvoj: HTML, CSS, JavaScript, TypeScript, React, Next.js, Astro.js, Three.js, Node.js, Express, TailwindCSS, shadcn/ui, better-auth, next-intl</li><li>Baze podatkov: PostgreSQL, MySQL, MongoDB</li><li>Umetna inteligenca: Claude Code, ChatGPT Codex, Cursor</li><li>Pisarniški paketi: Microsoft Office 365, LibreOffice</li><li>Operacijski sistemi: Windows, Linux (Ubuntu)</li></ul>",

    "education.title": "Izobrazba",
    "education.text":
      "<ul><li>Osnovna šola Radenci (2007-2016)</li><li>Gimnazija Franca Miklošiča, Ljutomer (2016-2020)</li><li>Fakulteta za elektrotehniko, računalništvo in informatiko, Maribor FERI<ul><li>Računalništvo in informacijske tehnologije, UNI (1. stopnja) (2020-2023)</li><li>Medijske komunikacije, FERI (2. stopnja) (2023-2026)</li></ul></li></ul>",

    "achievement.title": "Dosežki",
    "achievement.text":
      '<ul><li><a href="https://www.lokalec.si/video-studentski-domovi-univerze-v-mariboru-nagradili-prvouvrscene-na-natecaju-za-poslikavo-prostorov/" target="_blank" rel="noopener noreferrer">1. mesto na natečaju za poslikavo prostorov v Študentskem domu 1 v Mariboru, ideja realizirana leta 2024</a></li><li>Uvrstil se med finaliste na 18. mednarodni likovni nagradi Ex-tempore Ptuj Karneval (<a href="https://nomoresilence.si/wp-content/uploads/2026/02/KATALOG-EX-TEMPORE-PTUJ-KARNEVAL-2026-WEB.pdf" target="_blank" rel="noopener noreferrer">katalog</a>)</li><li>Soavtor znanstvenega članka o prepoznavanju in vrednotenju slik, ustvarjenih z generativno umetno inteligenco (<a href="https://www.igi-global.com/chapter/perception-of-the-aesthetic-value-of-art-in-the-context-of-artificial-intelligence-and-human-creation-among-higher-education-students/388879" target="_blank" rel="noopener noreferrer">IGI Global</a>)</li><li>Avtor strokovnega članka o izbiri tehnološkega sklada za spletne aplikacije (<a href="https://ieeexplore.ieee.org/abstract/document/10959214" target="_blank" rel="noopener noreferrer">IEEE Xplore</a>)</li><li>Uvrstil se med finaliste v kampanji Make Anything podjetja Supercell (<a href="https://make.supercell.com/en/creation/sweet-candy-doug" target="_blank" rel="noopener noreferrer">Sweet Candy Doug</a>)</li></ul>',

    "hobby.title": "Hobiji",
    "hobby.text":
      '<ul><li>Risanje</li><li>Učenje digitalne ilustracije in oblikovanja</li><li>Gledanje animiranih serij in filmov</li><li>Igranje igric</li><li>Izdelava <a href="https://feri-notes.netlify.app/" target="_blank" rel="noopener noreferrer">spletne strani za zapiske</a></li></ul>',

    "bonus.title": "Druge kompetence in zaključeni projekti",
    "bonus.text":
      '<ul><li>Nemška jezikovna diploma s stopnjo C1</li><li>Vozniško dovoljenje kategorije B</li><li>Samostojno izdelal <a href="https://medijska-predilnica.netlify.app/" target="_blank" rel="noopener noreferrer">spletno stran za novice</a> študentov medijskih komunikacij</li><li>Samostojno razvil dinamično spletno aplikacijo <a href="https://nextjs-greentouch-app.vercel.app/en" target="_blank" rel="noopener noreferrer">GreenTouch</a>, v okviru projekta <a href="https://bsihlab.com/projects/greentouch/" target="_blank" rel="noopener noreferrer">GreenTouch: EcoMind Development for Higher Education Future</a></li><li>Risar zgodborisa (storyboard) pri študentskem filmu <a href="https://www.imdb.com/title/tt36062438/" target="_blank" rel="noopener noreferrer">Vžig</a></li><li>Sodeloval v izzivu Character Portal Challenge ustvarjalca RossDraws (<a href="https://youtu.be/9xYyfW_Jbnc?si=TUMQyzZWcPXPDMQ4&t=427" target="_blank" rel="noopener noreferrer">video</a>)</li></ul>',
  },
} as const;
