# Bala Adithiya - Premium Developer Portfolio

A premium, modern, fast, and fully responsive developer portfolio website designed for **Bala Adithiya**, a Computer Science Engineering Student. Built with a futuristic dark cyberpunk theme featuring glassmorphic controls, glowing neon outlines, float constellations, and micro-interactions.

---

## 🚀 Tech Stack

*   **Core**: React 19, TypeScript, Vite
*   **Styling**: Tailwind CSS v4.0 (modern Rust-based compiler engine)
*   **Animations**: Framer Motion (smooth scroll, typing loops, 3D tilt, magnetic pulls)
*   **API Integrations**: GitHub REST API (followers, repositories, stars, forks), EmailJS (asynchronous contact form delivery)
*   **Interactivity**: Canvas Confetti (celebrations on message transmission)
*   **SEO Optimization**: Robots.txt, Sitemap.xml, metadata, semantic tags

---

## 📁 Folder Structure

```
d:\portfolio\
├── public\                 # Public static assets
│   ├── assets\             # CV/Resume PDF, generated avatars & mockups
│   ├── favicon.svg         # SVG vector site icon
│   ├── robots.txt          # SEO crawlers settings
│   └── sitemap.xml         # SEO sitemap
├── src\
│   ├── assets\             # Local media & textures
│   ├── components\
│   │   ├── ui\             # Reusable UI particles (Cursor, Card, Glows, Buttons)
│   │   ├── layout\         # Layout framing (Navbar, Footer, Splash Boot Screen)
│   │   └── sections\       # Portfolio modules (Hero, About, Skills, Projects, Timeline, Git)
│   ├── hooks\              # Caching GitHub API hook
│   ├── utils\              # Classnames merger helper
│   ├── App.tsx             # Main coordinator file
│   └── index.css           # Global custom stylings (Outfits typography, scrollbars, glows)
├── netlify.toml            # Netlify hosting redirects configuration
├── vercel.json             # Vercel hosting redirects configuration
├── package.json            # Scripts & package dependency versions
└── vite.config.ts          # Vite build plugin settings
```

---

## ⚙️ Environment Configurations

The contact form is configured to work with **EmailJS** out of the box. To activate real emails, create a `.env` file in the root directory and add your credentials:

```env
VITE_EMAILJS_SERVICE_ID=your_emailjs_service_id
VITE_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
VITE_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
```

*Note: If these variables are not defined, the form automatically runs in **simulation mode**, allowing recruiters and testers to type details, view progress loading cycles, and trigger confetti animations without failing.*

---

## 🛠️ Local Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Launch Local Dev Server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### 3. Build for Production
```bash
npm run build
```
This builds static assets into the `/dist` folder.

---

## ☁️ Deployment

Configuration files are pre-built for three popular providers:

*   **GitHub Pages**: Can be easily set up using actions or pushing the static `/dist` directory to your gh-pages branch.
*   **Netlify**: Automatically uses [netlify.toml](file:///d:/portfolio/netlify.toml) during builds.
*   **Vercel**: Handles redirection and configurations using [vercel.json](file:///d:/portfolio/vercel.json).
