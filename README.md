# FurnitureLux — Luxury Furniture Web Experience

FurnitureLux is a premium furniture website designed to showcase luxury furniture collections with an elegant, modern, and immersive user experience. This project emphasizes visual storytelling, smooth animations, and high-end UI aesthetics.

---

## Project Overview

FurnitureLux is a modern luxury furniture web prototype built for portfolio and brand showcase purposes. The website focuses on clean layouts, large imagery, subtle parallax effects, and refined animations to deliver a premium browsing experience.

---

## Features

- Full-width hero section with transparent navigation
- About section with animated content blocks
- Furniture categories with hover and scroll effects
- Room showcase with floating product cards
- Product grid layout (no horizontal scroll)
- Parallax hover animations on product cards
- Featured collections with animated overlays
- Testimonials section with depth-based opacity design
- Footer with social media icons and contact info
- Smooth scroll reveal animations using Framer Motion
- Fully responsive (desktop, tablet, mobile)
- SEO-friendly structure
- Reusable UI components
- Minimal brown & neutral luxury color palette

---

## Tech Stack

- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- React Router DOM
- Lucide React (Icons)

---

## Folder Structure

furniturelux/
├─ public/
│  └─ projects/
│     └─ furniturelux/
│        ├─ thumbnail.jpg
│        ├─ hero.jpg
│        ├─ categories.jpg
│        ├─ rooms.jpg
│        ├─ products.jpg
│        └─ testimonials.jpg
│
├─ src/
│  ├─ components/
│  │  ├─ layout/
│  │  │  ├─ Container.tsx
│  │  │  ├─ Section.tsx
│  │  │  ├─ Navbar.tsx
│  │  │  └─ Footer.tsx
│  │  │
│  │  ├─ sections/
│  │  │  ├─ Hero.tsx
│  │  │  ├─ About.tsx
│  │  │  ├─ Categories.tsx
│  │  │  ├─ Rooms.tsx
│  │  │  ├─ Products.tsx
│  │  │  ├─ Collections.tsx
│  │  │  └─ Testimonials.tsx
│  │  │
│  │  └─ ui/
│  │     ├─ CategoryCard.tsx
│  │     ├─ RoomCard.tsx
│  │     ├─ ProductCard.tsx
│  │     ├─ CollectionCard.tsx
│  │     ├─ TestimonialCard.tsx
│  │     └─ SectionTitle.tsx
│  │
│  ├─ data/
│  │  ├─ categories.ts
│  │  ├─ rooms.ts
│  │  ├─ products.ts
│  │  ├─ collections.ts
│  │  ├─ testimonials.ts
│  │  └─ footer.ts
│  │
│  ├─ pages/
│  │  ├─ Home.tsx
│  │  └─ index.tsx
│  │
│  ├─ styles/
│  │  └─ globals.css
│  │
│  └─ main.tsx
│
├─ package.json
├─ tailwind.config.js
├─ tsconfig.json
└─ README.md

---

## Installation

1. Clone repository

git clone https://github.com/rezazidan/furniturelux.git
cd furniturelux

2. Install dependencies

npm install

3. Run development server

npm run dev

Application will run at:

http://localhost:3000

---

## Styling & Animation

- Tailwind CSS utility-first styling
- Custom brown luxury color palette
- Large imagery for premium impact
- Framer Motion for scroll, hover, and parallax animations
- Subtle motion only (no aggressive animation)

---

## Responsive Design

- Desktop-first layout
- Tablet optimized grid
- Mobile single-column layout
- Touch-friendly interactions

---

## Future Improvements

- Backend / CMS integration
- Admin dashboard
- Product filtering & search
- Dark / Light mode
- Performance optimization
- API integration

---

## License

This project is for portfolio and educational use only. Commercial use requires permission.


FurnitureLux is designed to represent a modern luxury brand with clarity, elegance, and smooth interaction.
