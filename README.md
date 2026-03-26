# Gold Pack Live — IT Solutions Website

Modern, professional website for **Gold Pack Live** built with:
- **React 18** (Create React App)
- **React Router v6** (HashRouter — works on any static host)
- **Dark / Light mode** toggle (React Context)
- **No additional CSS libraries** — pure inline styles + global CSS variables

---

## 🚀 Setup & Run (3 steps)

### Step 1 — Install dependencies
```bash
npm install
```

### Step 2 — Start the development server
```bash
npm start
```

Opens at **http://localhost:3000** automatically.

### Step 3 — Build for production
```bash
npm run build
```
Output goes to the `/build` folder — ready to deploy anywhere.

---

## 📁 Project Structure

```
goldpacklive/
├── public/
│   └── index.html                  ← HTML shell + Google Fonts
├── src/
│   ├── index.js                    ← React entry point
│   ├── index.css                   ← Minimal global reset
│   ├── App.js                      ← Router + ThemeProvider + Layout
│   │
│   ├── context/
│   │   └── ThemeContext.js         ← Dark/Light mode state (React Context)
│   │
│   ├── hooks/
│   │   └── useFade.js              ← Scroll-triggered fade-in (IntersectionObserver)
│   │
│   ├── styles/
│   │   └── globalStyles.js         ← All CSS variables & utility classes
│   │
│   ├── components/
│   │   ├── GlobalStyles.js         ← Injects theme CSS into <head> dynamically
│   │   ├── Logo.js                 ← SVG logo
│   │   ├── Navbar.js               ← Fixed top nav + dark/light toggle + mobile menu
│   │   ├── Footer.js               ← 4-column footer
│   │   ├── PageHero.js             ← Reusable hero banner (used on every inner page)
│   │   └── ScrollTop.js            ← Auto scroll-to-top on route change
│   │
│   └── pages/
│       ├── HomePage.js             ← Hero, services teaser, CTA band
│       ├── AboutPage.js            ← Story, stats panel, values grid
│       ├── ServicesPage.js         ← 6 service cards with feature grids
│       ├── ProductsPage.js         ← 12 products with category filter tabs
│       ├── PartnershipPage.js      ← Partnership reasons + validated form
│       ├── ContactPage.js          ← Contact info + Google Map + message form
│       └── NotFoundPage.js         ← 404 page
│
└── package.json
```

---

## 🗺️ Pages & Routes

| URL               | Page            | Description                              |
|-------------------|-----------------|------------------------------------------|
| `/#/`             | Home            | Hero, services preview, CTA              |
| `/#/about`        | About           | Story, team values, stats                |
| `/#/services`     | Services        | 6 full service cards with deliverables   |
| `/#/products`     | Products        | 12 hardware items + filter by category   |
| `/#/partnership`  | Partnership     | Form with validation                     |
| `/#/contact`      | Contact         | Info cards + Google Map + form           |
| `/#/*`            | 404             | Not found fallback                       |

> Uses **HashRouter** so all routes work without a server-side configuration.

---

## 🌗 Dark / Light Mode

- Toggle button in the top-right of the Navbar (animated pill)
- All colors use **CSS custom properties** (`--bg`, `--text`, `--card`, etc.)
- Switching theme instantly re-injects updated variables via `GlobalStyles.js`
- State is held in `ThemeContext` — persists across all page navigation

---

## ✉️ Connecting the Partnership Form to a Real Email

The form currently simulates a successful submission.  
To connect it to a real email, use one of these options:

### Option A — EmailJS (no backend required, free tier available)
```bash
npm install @emailjs/browser
```
Replace the `setTimeout` in `PartnershipPage.js` with:
```js
import emailjs from '@emailjs/browser';

await emailjs.send(
  'YOUR_SERVICE_ID',
  'YOUR_TEMPLATE_ID',
  {
    from_name:    form.name,
    from_email:   form.email,
    phone:        form.phone,
    company:      form.company,
    type:         form.type,
    message:      form.message,
  },
  'YOUR_PUBLIC_KEY'
);
```

### Option B — Formspree (no backend, just change the form action)
1. Go to https://formspree.io and create a form
2. Get your endpoint URL (e.g. `https://formspree.io/f/abc123`)
3. Use `fetch` to POST the form data to that URL

### Option C — Node.js + Express + Nodemailer
Ask for backend code to be generated separately.

---

## 📞 Business Contact Details

Update these in `src/pages/ContactPage.js` and `src/components/Footer.js`:

| Field   | Value                          |
|---------|-------------------------------|
| Address | Makuza Peace Plaza, Kigali    |
| Phone   | (+250) 783 455 279            |
| Email   | info@goldpacklive.com         |

---

© 2025 Gold Pack Live. All rights reserved.
