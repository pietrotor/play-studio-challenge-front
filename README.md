# Play Studio Challenge — Frontend (React + SASS)

Small React app styled with **SASS** (no CSS frameworks) that consumes a backend proxy (Yelp API) using **native `fetch`**.
Architecture is intentionally simple for a small codebase: all feature components in `components/`, and **reusable, app‑agnostic UI** in `components/common/`.
Shared logic lives in **custom hooks** (e.g., a cached fetch hook to avoid repeat requests).
Includes **unit tests with Jest**.

## Tech

- React + Vite
- SASS (SCSS) — no CSS frameworks
- Native `fetch` (no data libraries) + custom hooks (with in‑memory **cache** and `AbortController`)
- Jest (+ React Testing Library)

## Project Structure

```
src/
  components/
    common/            # Reusable UI components
    ...                # Feature/page components
  pages/
    ...                # Diferente page views
  styles/
    index.scss         # SASS entry (imports tokens/reset/helpers)
  App.tsx
  main.tsx
```

> Keep styles per-component (CSS Modules) and global tokens/helpers in `styles/` if needed.

## Setup

```bash
# install deps
pnpm i   # or: pnpm i / yarn

echo "VITE_REVERSE_PROXY_URL=" > .env

# dev
pnpm run dev

# tests
pnpm run test

# production build
pnpm run build
# preview built app (optional)
pnpm run preview
```

## API & Data

- All requests go through **`VITE_REVERSE_PROXY_URL`**
- Implemented with **native `fetch`**. No axios/react‑query/etc.

## Testing

- Unit tests with **Jest** (+ React Testing Library).
- Suggested coverage targets: critical components & hooks (loading/error/empty states).

## Notes (per challenge)

- **SASS only**, no CSS frameworks.
- Follow the **provided mockups** and ensure responsive behavior (mobile/tablet/desktop).
- Keep code small, readable, and testable.
