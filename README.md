# Navanagar Smart City

A one-page website for a concept smart city district: a scroll-driven film flies from the skyline into a tower apartment, then visitors pick a tower, floor and home, explore the city systems and masterplan, and fill in a visit form.

All visuals (film, photos, icons, logo) were generated with Higgsfield AI.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build   # outputs dist/
```

Every push to `main` builds the site and publishes it to GitHub Pages (see `.github/workflows/pages.yml`).

## Notes

- Plans, prices and availability are illustrative.
- This static version has no server, so the visit form checks the fields but does not send requests anywhere.
