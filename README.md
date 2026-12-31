# Kithulgala Rafting: public website

Next.js 16, React 19 and Tailwind CSS 4, designed for phones first. The API and the instructions for running the whole platform are in the `White-water-Rafting-Kithulgala` repository.

```bash
npm ci
cp .env.example .env.local   # the API must be running on port 8000
npm run dev                  # http://localhost:3000
```

| Check | Command |
|---|---|
| Lint, types, unit tests | `npm run lint && npm run typecheck && npm test` |
| Browser tests, on a running stack | `npm run test:e2e` |

The browser tests cover a guest choosing a trip, registering, returning to that trip and booking it, and check every page for accessibility and for fitting small screens. Set `E2E_CHANNEL=msedge` or `chrome` to use an installed browser.

| Setting | Read | |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | when building | The API's public address, used by the browser |
| `API_INTERNAL_URL` | when running | The API's private address, used by the server |
| `SITE_URL` | when running | This website's address, for search engines |
| `REVALIDATE_SECRET` | when running | Same value as the API. Lets it refresh cached content |

**Photos.** Upload them in the admin app. A phone shows the "tall photo" at the top of the home page, so choose that one with most care. The pictures in `public/prototype` are stand-ins until real ones are uploaded.

**The water.** `LiveWater.tsx` makes the river in the hero photo flow, using the graphics chip. It finds the water by itself: the lower, greyish part of the photo, away from bright vests and rafts. It switches itself off on slow devices, for people who ask for less motion, and with the pause button. Photos linked from other websites stay still, so upload the hero photo instead. `Wave.tsx` draws the running edges; their size on a package is its difficulty.

**Where things are.** `src/lib/selection.ts` keeps a booking's choices in the address and decides where sign-in may return to. `src/lib/session.tsx` handles sign-in. `src/lib/content.ts` loads and caches content. Colours and type are at the top of `src/app/globals.css`.
