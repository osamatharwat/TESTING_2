# Aliens Space — Next.js Refactor

This package is a premium Next.js App Router refactor of the legacy Aliens Space portal.

## What is included
- Next.js App Router + TypeScript
- Tailwind CSS with a glassmorphism / cyberpunk visual system
- Theme toggling via `next-themes`
- English default locale with Arabic RTL toggle
- Secure Supabase browser/server client wrappers
- Sidebar navigation and a slimmer top navigation
- Spaceship loader and skeleton-ready UI blocks
- Refined pages for:
  - Home
  - Auth
  - Application system
  - Admin dashboard
  - Projects / Store
  - Committees
  - Events
  - Gallery
  - Memories
  - Internships
  - Cultural hub
  - CV wizard
  - Passport booklet

## Setup
1. Install dependencies
   ```bash
   npm install
   ```
2. Create `.env.local`
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   NEXT_PUBLIC_TEAM_PHOTO_URL=/team-photo.svg
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```
3. Run the dev server
   ```bash
   npm run dev
   ```

## Notes
- The app falls back to demo content if Supabase is not configured yet.
- Replace `public/team-photo.svg` with your real team photo when ready.
- The backend role protection for `Head` vs `OG` must still be enforced in Supabase RPC/RLS.
- The code is structured to keep the top bar minimal and move the full portal into the sidebar.
