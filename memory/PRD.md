# PRD — Somnath Salon & Spa (Cinematic Luxury Website)

## Original Problem Statement
Build a premium, cinematic, fully responsive salon website for SOMNATH SALON & SPA ("WHERE STYLE MEETS EXCELLENCE.") with a full-screen animated brand intro (sliced text reveal, 3D depth, combined zoom + rotation + horizontal card-slide exit), glassmorphism dark design (#080808 / #C6A46B champagne gold), sections: Hero, About, Services & Pricing (filters), Gallery (lightbox), Reviews (modals), Contact + WhatsApp appointment booking, Footer — all driven by editable config/data files, with SEO, accessibility, reduced-motion support and Vercel deployment.

## Decisions
- Stack: React (CRA) + Tailwind + Framer Motion + Lenis (user chose strict Next.js, but the environment/preview/deploy pipeline is CRA; user selected both options — CRA chosen as safe default. Code is Vercel-ready via `yarn build`).
- No backend/database/auth (frontend-only per brief).

## Architecture (implemented 2026-12-04)
- src/config/site-config.js — single source of truth: contact details (placeholders), hours, stats, imagery, SEO
- src/data/ — services.js (17 services, sample ₹ prices), gallery.js (10 images), reviews.js (6 SAMPLE reviews)
- src/components/intro/IntroScreen.js — 5-scene cinematic intro: ambient light, particles, floating scissors/comb SVGs, per-letter sliced metallic reveal of SOMNATH, letterspacing reveal of SALON & SPA, light sweep, EXPLORE EXPERIENCE / SKIP INTRO, exit = scale+rotateY+rotateX+horizontal slide+blur+fade (1.65s). Shown once per session (sessionStorage), replay via footer, lite mode on mobile/low-core devices, prefers-reduced-motion → static render + quick fade
- src/components/layout/ — Navbar (transparent→glass on scroll, mobile overlay menu), Footer (nav, services, contact, hours, socials, Replay Intro, Back to Top)
- src/components/sections/ — Hero (parallax bg, masked line-by-line headline), Marquee, About (split layout, gold offset frame, placeholder stats), Services (5 category filters + glass pricing cards, Book Now → preselects service in form), Gallery (masonry + keyboard lightbox), Reviews (cards → animated modal, View All, Write a Review link), Contact (info, conditional socials/map, appointment form)
- src/components/ui/ — ServiceCard, GalleryLightbox, ReviewCard, ReviewModal, AppointmentForm (validation → wa.me deep link with pre-filled message), WhatsAppButton (floating, only when number configured), Primitives (Logo, Reveal, SectionHeading)
- SmoothScroll.js (Lenis) + ErrorBoundary + grain overlay
- public/index.html — SEO + OG meta, LocalBusiness JSON-LD, fonts, SVG favicon logo.svg; robots.txt, sitemap.xml

## Verified (preview host, desktop 1440 + mobile 390)
Intro scenes & exit transition; skip; once-per-session; navbar scroll + mobile menu; section anchors; service filters (beard → 4 cards); gallery lightbox (prev/next/close); review modal; form validation errors; WhatsApp-not-configured warning; no visible horizontal overflow; production build passes.

## Placeholders requiring business owner input (all in src/config/site-config.js + data files)
Phone, WhatsApp number, address, email, Instagram/Facebook URLs, Google review URL, Maps embed URL, business stats, real reviews, real prices, own photography.

## Backlog
- P1: real contact details + WhatsApp go-live; real reviews/prices; salon photography
- P2: Next.js migration for the user's original stack preference; Google Reviews API; online booking backend
