# Abdul Majid VP — Portfolio

A professional portfolio website built with **Next.js 14**, **GSAP 3**, **Lenis smooth scroll**, and **Tailwind CSS**. Features premium dark-themed design with amber/gold accents, scroll-driven animations, and showcases two flagship enterprise projects.

---

## 🚀 Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 14** (App Router) | Framework |
| **React 18** | UI Library |
| **TypeScript** | Type Safety |
| **Tailwind CSS** | Styling |
| **GSAP 3 + @gsap/react** | Animations & ScrollTrigger |
| **Lenis** | Smooth Scroll |
| **Framer Motion** | Secondary Animations |
| **Lucide React** | Icons |

---

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx          # Root layout (fonts, metadata, Lenis)
│   ├── page.tsx            # Home page
│   ├── providers.tsx       # Lenis + GSAP ScrollTrigger provider
│   ├── about/page.tsx
│   └── work/page.tsx
├── components/
│   ├── Navbar.tsx          # Fixed navbar with scroll hide/show
│   ├── Hero.tsx            # Hero with split text animation
│   ├── About.tsx           # Bio + animated stats
│   ├── Skills.tsx          # Infinite marquee ticker
│   ├── Projects.tsx        # VeloSync + EBoost cards
│   ├── Services.tsx        # 6 service cards with spotlight
│   ├── Contact.tsx         # Contact form + social links
│   ├── Footer.tsx          # Minimal footer
│   └── ui/
│       ├── Spotlight.tsx   # Mouse-tracking radial glow card
│       ├── BeamBackground.tsx # 3D tilt card
│       ├── Marquee.tsx     # Infinite scroll ticker
│       ├── TextReveal.tsx  # CountUp animated numbers
│       └── SplitText.tsx   # Letter-by-letter GSAP animation
├── lib/
│   ├── gsap-config.ts      # GSAP animation constants
│   └── utils.ts            # cn() + utility functions
├── styles/
│   └── globals.css         # CSS variables, base styles
└── tailwind.config.ts
```

---

## ⚡ Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/yourusername/portfolio.git
cd portfolio

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file for any sensitive config:

```env
# Optional: Email service (Resend/Formspree)
NEXT_PUBLIC_SITE_URL=https://abdulmajid.dev
RESEND_API_KEY=your_resend_api_key
```

### Personalization
Update your personal data in:
- **`components/Navbar.tsx`** — Nav links
- **`components/Hero.tsx`** — Name, subtitle, tech pills
- **`components/About.tsx`** — Bio, stats, skills
- **`components/Projects.tsx`** — Project details, GitHub links
- **`components/Contact.tsx`** — Email, phone, social links
- **`components/Footer.tsx`** — Contact info, social links
- **`app/layout.tsx`** — SEO metadata, OG tags

### Update Social Links
Search for `href: "#"` in `components/Contact.tsx` and `components/Footer.tsx` and replace with your actual URLs.

### Add Project Screenshots
Place actual screenshots in `public/projects/`:
- `public/projects/velosync.png`
- `public/projects/eboost.png`

Then update `components/Projects.tsx` to use `<Image>` instead of the placeholder div.

---

## 🎨 Design Tokens

| Token | Value |
|---|---|
| Background | `#1b2028` |
| Accent/Gold | `#b8860b` |
| Text Primary | `#ffffff` |
| Text Secondary | `#999999` |
| Border | `#333333` |
| Radius | `8px` |

---

## 🚢 Deployment (Vercel)

### One-click Deploy
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Manual Deploy

```bash
# 1. Install Vercel CLI
npm i -g vercel

# 2. Deploy
vercel

# 3. Deploy to production
vercel --prod
```

### Vercel Configuration
The project is optimized for Vercel out of the box:
- Next.js App Router
- Image optimization enabled
- Edge caching
- Automatic HTTPS

---

## 📱 Sections

| Section | ID | Description |
|---|---|---|
| Hero | `#home` | Full-screen with split text animation |
| Skills | `#skills` | Infinite marquee ticker |
| Projects | `#work` | VeloSync & EBoost cards |
| About | `#about` | Bio + animated stat counters |
| Services | `#services` | 6 spotlight-hover service cards |
| Contact | `#contact` | Form + contact info |

---

## 🛠️ Building for Production

```bash
npm run build
npm run start
```

---

## 📄 License

MIT © Abdul Majid VP
