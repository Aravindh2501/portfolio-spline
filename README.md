# Muthu Aravindh — Awwwards Portfolio

A cinematic, Awwwards-level developer portfolio built with React + React Three Fiber + GSAP + Spline.

## ✨ Features

- **Spline 3D Robot** — Interactive robot scene in the hero
- **Lenis smooth scrolling** — Buttery smooth scroll experience
- **GSAP ScrollTrigger** — Scroll-driven animations throughout
- **Framer Motion** — Page transitions and micro-interactions
- **Floating glassmorphism navbar** — Bottom-docked, pill-shaped nav with magnetic hover
- **Custom cursor** — Cyan dot + ring with hover states
- **3D tilt skill cards** — Mouse-reactive perspective tilt
- **Animated experience timeline** — Line grows as you scroll
- **Project cards with glow** — Mouse-tracked radial glow effect
- **Background particle system** — GPU-optimized Three.js particles
- **EmailJS contact form** — Direct email integration
- **Noise texture overlay** — Subtle grain for depth

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## 📧 EmailJS Setup (Contact Form)

1. Create a free account at [emailjs.com](https://www.emailjs.com/)
2. Create a new **Email Service** (Gmail recommended) — copy the **Service ID**
3. Create an **Email Template** with variables: `{{name}}`, `{{email}}`, `{{message}}` — copy the **Template ID**
4. Go to **Account > Public Key** — copy your **Public Key**
5. Open `src/components/Contact/index.jsx` and replace:

```js
'YOUR_SERVICE_ID'   → your EmailJS Service ID
'YOUR_TEMPLATE_ID'  → your EmailJS Template ID
'YOUR_PUBLIC_KEY'   → your EmailJS Public Key
```

## 🗂️ Project Structure

```
src/
├── components/
│   ├── Cursor/         Custom mouse cursor
│   ├── Navbar/         Floating pill navigation
│   ├── Hero/           Spline robot + cinematic intro
│   ├── About/          Animated bio section
│   ├── Skills/         3D tilt skill cards
│   ├── Experience/     Scroll-driven timeline
│   ├── Projects/       3D hover project cards
│   ├── Contact/        EmailJS contact form
│   └── Footer/         Social links
├── three/
│   ├── Particles/      GPU-optimized particle field
│   └── CameraRig/      Background Three.js canvas
├── hooks/
│   ├── useMagnetic.js  Magnetic button effect
│   ├── useMousePosition.js
│   └── useScrollReveal.js
├── utils/
│   └── data.js         All portfolio content
└── styles/
    └── globals.css     Global styles + CSS variables
```

## 🎨 Customization

All content lives in `src/utils/data.js` — edit your name, experience, projects, skills, and links there.

Colors are defined as CSS variables in `src/styles/globals.css`:
- `--accent: #00d4ff` (cyan)
- `--accent2: #7c3aed` (purple)
- `--accent3: #10b981` (green)

## 🛠️ Tech Stack

| Tool | Purpose |
|------|---------|
| React + Vite | Core framework |
| React Three Fiber | 3D particle background |
| @splinetool/react-spline | Interactive 3D robot |
| GSAP + ScrollTrigger | Scroll animations |
| Lenis | Smooth scrolling |
| Framer Motion | UI animations |
| Tailwind CSS | Styling |
| EmailJS | Contact form |
| React Icons | Icon set |

## 📦 Build for Production

```bash
npm run build
npm run preview
```

Deploy the `dist/` folder to Netlify, Vercel, or any static host.

## 🤖 Spline Robot

The robot scene uses your existing Spline URL:
`https://prod.spline.design/qXjQGhknmeyzo01o/scene.splinecode`

To add mouse tracking to the robot head, extend the Spline component in `src/components/Hero/index.jsx` with the `onLoad` callback to access the Spline app and animate objects.

---

© 2025 Muthu Aravindh
