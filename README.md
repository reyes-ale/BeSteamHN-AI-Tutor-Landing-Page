# BeSteamHN · AI Tutor — Landing Page

A modern, bilingual (EN/ES), responsive landing page for **BeSteamHN AI Tutor** — an inclusive STEM learning platform built by 4 students from Honduras.

## ✨ What's inside

- **React 18 + Vite** — fast, modern, zero-config.
- **TailwindCSS** with a custom pastel design system (pink + sky + cream).
- **Bilingual** EN/ES toggle, fully state-driven (no extra libs).
- **Plus Jakarta Sans** + **Inter Tight** + **JetBrains Mono** via Google Fonts.
- **lucide-react** for crisp icons.
- **Mobile-first**, fully responsive, polished animations (fade-up, float, blob, shimmer).
- 7 sections: Navbar · Hero · About · Features · Vision · Team · CTA · Footer.

## 🚀 Run it

```bash
npm install
npm run dev      # dev server at http://localhost:5173
npm run build    # production build → /dist
npm run preview  # preview the production build
```

## 🗂️ Structure

```
src/
├── App.jsx              # Top-level layout + language state
├── main.jsx             # React entry
├── index.css            # Tailwind + custom utilities
├── i18n.js              # EN/ES dictionary (single source of truth)
├── assets/              # Logo + team photo
└── components/
    ├── Navbar.jsx       # Sticky nav + language toggle + mobile menu
    ├── Hero.jsx         # Headline + animated mockup card
    ├── About.jsx        # Problem + Solution
    ├── Features.jsx     # 5-pillar bento grid
    ├── Vision.jsx       # Global impact, orbital decoration
    ├── Team.jsx         # 4 member cards + group photo
    ├── CTA.jsx          # Closing call-to-action
    └── Footer.jsx       # Links, socials, credit
```

## 🌐 Adding / editing copy

All text lives in `src/i18n.js`. Edit a string, both languages stay in sync:

```js
hero: {
  title2: 'transforma',  // <-- change here for ES
  ...
}
```

## 🎨 Customising the look

The design system is in `tailwind.config.js`:

- `cream` `#FFF8F1` — primary background
- `pink.500` `#F25F7E` — primary accent
- `sky.400` `#6FB4F9` — secondary accent
- `ink` `#1A1B3A` — primary text

Animations (`fade-up`, `float`, `blob`, `shimmer`) and gradient text helpers (`gradient-text`, `gradient-text-pink`) are reusable across components.

---

Built with care in Tegucigalpa 🇭🇳 by Alejandra, Hector, Mia & Sebastian.
