# Abdul Majid — Full Stack Developer Portfolio

![Next.js 14](https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js)
![React 18](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)
![Vercel](https://img.shields.io/badge/Vercel-Deployment-000000?style=for-the-badge&logo=vercel)

A state-of-the-art, high-performance developer portfolio built with **Next.js 14 (App Router)**, **TypeScript**, **Framer Motion**, **GSAP**, **Lenis Smooth Scroll**, and custom **HTML5 Canvas WebGL-inspired Silk Shader background animations**.

Designed with modern dark aesthetics, responsive typography, 3D interactive tilt cards, and optimized for ultra-fast Vercel deployment.

---

## ✨ Features

- **⚡ High-Performance Dark Silk Canvas**: Custom 40 FPS hardware-accelerated animated silk background rendering on HTML5 canvas with zero CPU/GPU lag.
- **✨ Shiny Shimmer Typography**: Dynamic light beam sweep animations for prominent serif hero branding ("ABDUL MAJID").
- **📜 Smooth Scroll Timeline**: Interactive, physics-driven skills timeline with 3D focal blur and spring momentum (`stiffness: 40`, `damping: 20`).
- **🎴 3D Interactive Project Showcase**: Dynamic 3D tilt project cards featuring live preview demos and tech stack tags.
- **📱 Fully Responsive Mobile Layout**: Dedicated mobile-optimized layout with scaled typography and stacked control action buttons.
- **🛡️ Pre-Hydration & Reload Protection**: Built-in pre-hydration scroll restoration reset (`history.scrollRestoration = 'manual'`) preventing page freeze or layout glitches on refresh.
- **⚡ Vercel Optimized**: Configured with SWC `modularizeImports` for tree-shaken `lucide-react` icons and zero-config Vercel deployment (`vercel.json`).

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: Vanilla CSS Modules, CSS Tokens, [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/), [GSAP 3](https://greensock.com/gsap/)
- **Smooth Scroll**: [Lenis](https://lenis.darkroom.engineering/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Deployment**: [Vercel](https://vercel.com/)

---

## 🚀 Quick Start

### 1. Clone Repository & Install Dependencies
```bash
git clone https://github.com/Majid-Mj/Majid-Portfolio.git
cd Majid-Portfolio
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Production Build & Test
```bash
npm run build
npm run start
```

---

## 🌐 Deploy to Vercel

### Push to GitHub & Deploy:
```bash
git add .
git commit -m "Deploying portfolio to Vercel"
git push origin main
```
Import the repository on the [Vercel Dashboard](https://vercel.com/new) for instant global edge deployment.

---

## 📄 License

MIT License © [Abdul Majid](https://github.com/Majid-Mj)
