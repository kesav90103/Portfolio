# Chennakesava Naidu Bandaru — Portfolio

A professional personal portfolio website with a clean data-driven architecture.  
No build tools, no frameworks — pure HTML, CSS, and Vanilla JS with proper system design.

---

## Architecture Overview

```
Data flow:  portfolio.js  →  API  →  Store  →  Components  →  DOM
                                              ↓
                                    Components (mount) ← Store (subscribe)
```

### Layers

| Layer | Files | Purpose |
|---|---|---|
| **Data** | `data/portfolio.js` | Single source of truth — all content lives here |
| **Store** | `src/store.js` | Reactive pub/sub state manager |
| **API** | `src/api.js` | Data access layer — components never read raw data directly |
| **DOM Utils** | `src/utils/dom.js` | Thin DOM helper wrappers |
| **Components** | `src/components/*.js` | Pure render + mount functions |
| **Effects** | `src/effects/*.js` | Particles, scroll-reveal animations |
| **Router** | `src/router.js` | Section tracking + smooth-scroll navigation |
| **Bootstrap** | `src/app.js` | Orchestrates the full startup sequence |
| **Styles** | `css/*.css` | Separated by concern (reset, variables, layout, components…) |

---

## Project Structure

```
Protofilo/
├── index.html                    ← Minimal HTML shell — components render here
├── data/
│   └── portfolio.js              ← ⭐ EDIT THIS to update all site content
├── src/
│   ├── app.js                    ← Boot orchestrator (runs last)
│   ├── store.js                  ← Reactive state store
│   ├── api.js                    ← Data access layer
│   ├── router.js                 ← Section router + smooth scroll
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── Hero.js
│   │   ├── About.js
│   │   ├── Education.js
│   │   ├── Skills.js
│   │   ├── Projects.js
│   │   ├── Journey.js
│   │   ├── Demo.js
│   │   ├── Interests.js
│   │   ├── Contact.js
│   │   └── Footer.js
│   ├── effects/
│   │   ├── particles.js          ← Canvas particle system
│   │   └── scroll-reveal.js      ← IntersectionObserver scroll animation
│   └── utils/
│       └── dom.js                ← DOM helpers ($, $$, delegate, render…)
├── css/
│   ├── reset.css                 ← Browser normalize
│   ├── variables.css             ← Design tokens (colours, spacing, fonts)
│   ├── layout.css                ← Container, sections, footer
│   ├── components.css            ← All UI components
│   ├── animations.css            ← Keyframes + scroll reveal
│   ├── extras.css                ← Loader, hero tagline, cursor
│   └── responsive.css            ← Mobile breakpoints
├── assets/
│   └── icons/                    ← Place custom icons/images here
├── server.py                     ← Local dev server (Python)
└── README.md
```

---

## How to Run

### Option 1 — Python dev server (recommended)
```bash
cd k:\Protofilo
python server.py
```
Opens **http://localhost:3000** automatically.

### Option 2 — VS Code Live Server
1. Install the **Live Server** extension.
2. Right-click `index.html` → **Open with Live Server**.

### Option 3 — Direct file open
Double-click `index.html`. Works for most features.  
> Note: Particle canvas requires the browser to allow canvas on `file://` (Chrome does by default).

---

## How to Update Content

**All content is in one file:** [`data/portfolio.js`](data/portfolio.js)

| To change... | Edit in `data/portfolio.js` |
|---|---|
| Name, email, GitHub, LinkedIn | `meta` object |
| Hero taglines | `hero.taglines` array |
| About text, stats | `about` object |
| Add/edit education | `education` array |
| Add/edit a skill | `skills[n].items` array |
| Add a project | `projects` array — add a new object |
| Journey steps | `journey` array |
| Interests | `interests` array |
| Navigation links | `nav` array |

---

## Adding a Project

In `data/portfolio.js`, add to the `projects` array:

```js
{
  id:          'my-new-project',       // unique kebab-case ID
  number:      '04',
  title:       'My New Project',
  status:      'active',               // 'active' | 'done'
  statusLabel: 'In Progress',
  description: 'What it does.',
  tech:        ['Python', 'FastAPI'],
  highlights: [
    'Key feature one',
    'Key feature two',
  ],
  glowVariant: 'purple',               // '' | 'blue' | 'purple'
  github:      'https://github.com/kesav90103/my-project',
  demo:        null,                   // or a live URL
},
```

---

## Adding a Demo Video

Open `src/components/Demo.js` and replace the `demo-placeholder` div with:

```html
<!-- YouTube embed -->
<iframe
  class="demo-embed"
  src="https://www.youtube.com/embed/YOUR_VIDEO_ID"
  title="Project Demo"
  frameborder="0"
  allowfullscreen>
</iframe>
```

Then add to `css/components.css`:
```css
.demo-embed {
  width: 100%;
  max-width: 760px;
  aspect-ratio: 16 / 9;
  border-radius: var(--radius-xl);
  border: 1px solid var(--clr-border);
}
```

---

## Retheme

Edit [`css/variables.css`](css/variables.css) to change the entire look:
- `--clr-accent` — primary accent colour (default: sky blue `#38bdf8`)
- `--clr-bg-deep` — page background
- `--font-display` / `--font-sans` / `--font-mono` — typography

---

Built by Chennakesava Naidu Bandaru
