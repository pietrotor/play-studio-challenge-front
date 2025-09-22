# Play Studio Challenge — Frontend (React + SASS)

Small React app styled with **SASS** (no CSS frameworks) that consumes a backend reverse proxy (Yelp API) using **native `fetch`**.  
Architecture is intentionally simple: all feature components in `components/`, reusable UI in `components/common/`, and shared logic in **custom hooks** (e.g., cached fetch).  
Includes **unit tests with Jest**. The app is automatically deployed on **Vercel**.

## Tech

- React + Vite
- SASS (SCSS) — no CSS frameworks
- Native `fetch` (no data libraries) + custom hooks (with in‑memory cache & cancellation)
- Jest (+ React Testing Library)
- Deployed on **Vercel** (automatic builds on push)

## Project Structure

```
src/
  components/
    common/            # Reusable UI components
    ...                # Feature/page components
  pages/
    ...                # Page views
  styles/
    index.scss         # SASS entry (imports tokens/reset/helpers)
  App.tsx
  main.tsx
```

## Environment Setup

You must configure a `.env` file with your backend reverse proxy URL:

```
VITE_REVERSE_PROXY_URL=http://localhost:5000/api   # local dev
# or for production (Fly.io backend)
# VITE_REVERSE_PROXY_URL=https://play-studio-server.fly.dev/api
```

> Do not commit `.env` to git. Make sure it is ignored.

## Scripts

```bash
# install deps
pnpm i   # or npm i / yarn

# dev
pnpm run dev

# tests
pnpm run test

# production build
pnpm run build

# preview build (optional)
pnpm run preview
```

## API

- All requests are made through the reverse proxy configured in `VITE_REVERSE_PROXY_URL`.
- The frontend never exposes the Yelp API key directly.

## Testing

- Unit tests with **Jest** (+ React Testing Library).
- Coverage includes critical components and hooks (loading/error/empty states).

## Notes (per challenge)

- **SASS only**, no CSS frameworks.
- Follow the **provided mockups** and ensure responsive behavior (mobile/tablet/desktop).
- Keep code small, clear, and testable.
