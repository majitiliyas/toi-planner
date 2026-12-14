# Toi Planner — Night shanyrak

Styles live in `public/css/style.css`. Pages are EJS templates, the browser script is `public/js/main.js`.

## Colours (CSS variables in `:root`)

| Variable | Value | Use |
|---|---|---|
| `--night` | `#0b2a30` | hero, footer, main buttons |
| `--ivory` | `#f6f0e4` | page background |
| `--ink` | `#16181a` | text and field lines |
| `--gold` | `#e7cc7a` | accent on the dark background |
| `--gold-deep` | `#7d600a` | small gold text on ivory |
| `--turquoise` | `#0e5e6f` | focus ring, gift total |
| `--green` / `--red` | `#1f6b41` / `#b3261e` | coming / declined, errors |

## Type

- Cormorant Garamond: headings, values, field text.
- Manrope: interface text, buttons, labels.
- Both are loaded from Google Fonts and have Kazakh letters.

## Components

- `.btn` (`.btn-gold`, `.btn-line`, `.btn-danger`), `.icon-btn` — at least 44px high.
- `.field` with underline inputs, `.field-error` under a wrong field, `.error-box` above the form.
- `.chips` — real radio buttons that look like pills.
- `.status` — a dot and a word, so colour is never the only sign.
- `.guests` — a table on wide screens, cards on phones.
- `.toast` — "Link copied". `.empty` — empty lists. `.arch`, `.ring` — frames for photos.

## Rules

- No frontend frameworks or animation libraries. Icons are inline SVG.
- Animation is only a small press effect and hover colours, and is off with `prefers-reduced-motion`.
- Delete actions use the browser's `confirm()`.

## What differs from the mockups

- No toi time (18:00): the data has no time.
- No answer counts on the home list: the list page does not receive guests.
- No "Guests" link in the header: there is no such page.
- Photo frames show the shanyrak emblem until real photos are added.
