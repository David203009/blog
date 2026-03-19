<!-- BEGIN:nextjs-agent-rules -->
# Pulse Blog — Frontend Agent Guide

This is a **Next.js 16 + React 19 + Tailwind CSS v4** project using the **App Router**.

## Project overview

A modern blog platform (Pulse) with:
- Public blog listing and post detail pages
- User registration and login (JWT auth via FastAPI backend)
- Professional, responsive design with violet/pink gradient palette

## Key conventions

- **App Router** — files in `src/app/` define routes via the filesystem
- **Server Components** by default — add `"use client"` only when you need interactivity (hooks, events, browser APIs)
- **`useSearchParams()`** — always wrap in `<Suspense>` when used in a client page
- **Tailwind v4** — uses `@import "tailwindcss"` in globals.css; `@theme` block for custom tokens; same utility classes as v3

## Components structure

```
src/
  app/                  # Pages (App Router)
    page.tsx            # Home — server component, fetches posts/categories
    blog/
      page.tsx          # Blog listing — client component (search + filter)
      [slug]/page.tsx   # Post detail — server component
    auth/
      login/page.tsx    # Login form — client component
      register/page.tsx # Register form — client component

  components/
    layout/
      Navbar.tsx        # Sticky navbar with auth state, mobile menu
      Footer.tsx        # Site footer
    blog/
      PostCard.tsx      # Post card (default + featured variant)
      CategoryBadge.tsx # Colorful category pill
    sections/
      Hero.tsx          # Homepage hero with gradient + dot pattern
    ui/
      Button.tsx        # Reusable button (primary/secondary/ghost/danger)
      Input.tsx         # Reusable input with label + error + icons

  context/
    AuthContext.tsx     # Auth state: login, logout, current user

  lib/
    types.ts            # TypeScript types mirroring backend schemas
    api.ts              # API client (fetch wrapper, typed methods)
    auth.ts             # JWT helpers (save/clear/parse token)
```

## API integration

- Backend runs at `http://localhost:8001` by default
- Override via `NEXT_PUBLIC_API_URL` env variable
- Auth uses Bearer token (JWT) stored in `localStorage`
- Register sends plain password in `password_hash` field — backend hashes it

## Design system

- **Color palette (editorial blue/orange):**
  - `#111111` — near-black (foreground, dark text, dark surfaces, code bg)
  - `#0077CC` — ocean blue (primary, links, focus rings, secondary actions)
  - `#FF6B35` — vibrant orange (CTAs, gradient accent end, highlights)
  - `#F5F3EF` — warm off-white (body background, light surfaces, auth pages)
  - `#E8E4DC` — warm beige (borders, dividers, subtle backgrounds)
- Primary gradient: `from-[#0077CC] to-[#FF6B35]`
- Background: `#F5F3EF` (warm off-white)
- Cards: white with `rounded-2xl` or `rounded-3xl`, border `#E8E4DC`
- CSS utilities: `.gradient-text`, `.dot-pattern`, `.card-hover`, `.link-underline`, `.prose-content`
- Font: Geist Sans / Geist Mono (Google Fonts)

## Read before writing code

Always check `node_modules/next/dist/docs/` for Next.js 16 API changes before assuming behaviour from older versions.
<!-- END:nextjs-agent-rules -->

