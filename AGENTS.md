# AGENTS.md — Instructions for AI coding assistants

## Scope
A static one-page personal portfolio website for Sagyntay Nazerke in Kazakh, Russian and English.
In scope: content sections, language switching, responsive design, accessibility.
Out of scope: login, database, server code, forms, tracking.

## Commands
- Run: open `index.html` in a browser.
- Optional local server: `python3 -m http.server 8000`, then open http://localhost:8000
- Deploy: upload all files to the `htdocs` folder on InfinityFree.

## Files
- `index.html` — structure only, no hard-coded texts
- `styles.css` — all styles
- `script.js` — language switching and mobile menu
- `translations.js` — all texts in `kk`, `ru`, `en`

## Conventions
- Semantic HTML: header, nav, main, section, footer.
- Every visible text has a key in `translations.js` and exists in all 3 languages.
- Use only true facts about the owner. Never invent achievements or experience.
- No phone number, address, grades, documents or secrets in the code.
- Keep color contrast readable and focus styles visible.
- UTF-8 encoding; Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і) must display correctly.
- No new libraries without a clear need. Current: Font Awesome, Google Fonts.

## Acceptance criteria
- AC-01: The home page shows the owner's name and a short introduction.
- AC-02: Education shows KBTU, SITE, Information Systems and School No. 44.
- AC-03: Achievements show chess and olympiad results.
- AC-04: Choosing KZ, RU or EN changes all texts, and the language stays after refresh.
- AC-05: On a 360 px screen there is no horizontal scrolling and the menu works.
- AC-06: Contact shows email and GitHub links, but no phone or address. The footer has a privacy note.
