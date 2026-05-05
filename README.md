# Bechtel Jewelers — Pitch Site

Static, hand-crafted, zero-build redesign of bechteljewelersinc.com.
Designed for the **$1,999 takeover + $300/edit** pitch model.

## Local preview

No build step. Open in any static server:

```bash
cd ~/bechtel-redesign
python3 -m http.server 4321
# → http://localhost:4321
```

Or:

```bash
npx serve .
```

## Deploy (Cloudflare Pages — free, 10-yr-friendly)

1. Push this directory to a GitHub repo.
2. Cloudflare Dashboard → Pages → "Create a project" → connect repo.
3. **Build command:** *(blank)*
4. **Output directory:** `/`
5. Each push to `main` redeploys. Custom domain: Pages → project → Custom domains → `bechteljewelersinc.com`.

## What's a "$300 edit"?

Anything in this list is roughly 5–15 minutes of work and triggers the flat-fee:

- Swap any `<!-- PLACEHOLDER -->` photo for a client-supplied image
- Update copy in any section of `index.html` or `contact.html`
- Add or remove a featured piece from the grid
- Update hours / address / phone / social handles
- Change a service tile

Edit the relevant HTML, commit, push — Cloudflare redeploys automatically.

## Photo placeholders

All product/jewelry images are pulled from Unsplash CDN (free, no
attribution required for embedding). Each is tagged in the markup as
`PLACEHOLDER` so swap-out is a `Cmd+F`.

For the production launch, replace with:
- A single hero photo of the Wagg Building exterior or shop interior
- 5–7 jewelry photos shot in the shop (window light, dark velvet bg)

## Form backend

`js/app.js` currently simulates a successful submit. Before launch,
wire it to either:

- **Formspree** (free tier, 50 submissions/mo): change the `fetch` block
  to `POST` to your `https://formspree.io/f/{id}` endpoint, or
- **Cloudflare Pages Function**: add `functions/api/contact.js` that
  forwards via Resend / Postmark / SendGrid.

## Stack

- Pure HTML + hand-crafted CSS (design tokens via custom properties)
- Vanilla JS (no framework, no build)
- Google Fonts: Cormorant Garamond + Newsreader
- OpenStreetMap iframe for the map (no API key, free forever)

## File map

```
index.html         ← long-scroll landing page
contact.html       ← appointment request form
css/tokens.css     ← design system: colors, type, spacing
css/style.css      ← everything else
js/app.js          ← sticky nav, scroll-reveal, form handler
images/ags-seal.svg← decorative seal (not the actual AGS trademark)
```

## License

Site code is yours to do whatever with. Photos used in the demo are
Unsplash (free). The actual American Gem Society logo is a trademark
and must be replaced with the real one (provided by the client) before
launch — the included `ags-seal.svg` is a generic decorative placeholder.
