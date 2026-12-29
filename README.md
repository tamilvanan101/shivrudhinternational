# Shivrudh International

Marketing and product-showcase website for **Shivrudh International**, a Tamil
Nadu based trading company exporting jasmine, turmeric and quality spices to
buyers worldwide.

Buyers browse the product catalogue and send an enquiry through a
**Request a Quote** form. There is no online checkout — this is a B2B
inquiry-led site.

---

## Tech stack

| Layer      | Choice                                  |
| ---------- | --------------------------------------- |
| Framework  | [Astro](https://astro.build) (static)   |
| Styling    | Tailwind CSS v4                         |
| Fonts      | Inter + Source Serif 4                  |
| Forms      | [Web3Forms](https://web3forms.com) (static form handler) |
| Output     | Fully static (`output: 'static'`)       |

Every page is prerendered at build time. There is no server and no database.

---

## Hosting & domain

| Concern             | Where                                                    |
| ------------------- | -------------------------------------------------------- |
| **Domain registrar** | **Hostinger** — `shivrudhinternational.com` (registered here, renews 2029-09-02) |
| **DNS management**   | **Cloudflare** — the domain's nameservers were changed at Hostinger to point to Cloudflare (`gail.ns.cloudflare.com` / `ignat.ns.cloudflare.com`) |
| **Website hosting**  | **Cloudflare Workers (static assets)** — project `shivrudhinternational` under Workers & Pages |
| **Source control**  | GitHub — [`tamilvanan101/shivrudhinternational`](https://github.com/tamilvanan101/shivrudhinternational) |

### How it fits together

1. The **domain** `shivrudhinternational.com` is bought and owned at **Hostinger**.
2. Its **nameservers were repointed** (at Hostinger) to **Cloudflare**, so all DNS
   for the domain is now managed inside the Cloudflare dashboard.
3. The **site itself is hosted on Cloudflare** as a Worker serving static assets
   from the `dist/` build output (see `wrangler.toml`).
4. The custom domain is attached to the Worker via
   Cloudflare → Workers & Pages → `shivrudhinternational` → **Domains**.

> Note: Hostinger is the **registrar only**. The website files are not hosted on
> Hostinger — they run on Cloudflare's network with automatic HTTPS.

### URLs

- Production (custom domain): `https://shivrudhinternational.com`
- Cloudflare Worker URL: `https://shivrudhinternational.tamilvanan101.workers.dev`

---

## Deploying

Deployment is wired to Cloudflare from the GitHub repo.

- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`
- **Environment variable:** `NODE_VERSION = 22`

`wrangler.toml` declares the site as a static-asset Worker:

```toml
name = "shivrudh-international"
compatibility_date = "2024-12-01"

[assets]
directory = "./dist"
```

Every push to `main` triggers a new build and deploy on Cloudflare.

---

## Local development

```bash
npm install       # install dependencies
npm run dev       # start dev server at http://localhost:4321
npm run build     # build the static site into dist/
npm run preview   # preview the production build locally
```

> On Windows PowerShell, if `npm` is blocked by execution policy, run commands
> via `cmd /c "npm.cmd ..."`.

---

## Project structure

```
src/
  data/products.ts        Single source of truth for the product catalogue
  layouts/Base.astro      Shared HTML shell (head, header, footer)
  components/             Header, Footer, ProductCard
  pages/
    index.astro           Homepage (hero, featured products, story, CTA)
    products/index.astro  Full product listing
    products/[slug].astro Product detail pages (one per product)
    quote.astro           Request-a-Quote form
    about.astro           Company story
    contact.astro         Contact details
  styles/global.css       Design tokens (spice-green / turmeric-gold / cream)
public/
  favicon.svg
  products/               Drop real product photos here (see below)
```

---

## Editing content

- **Products:** edit `src/data/products.ts`. Each entry drives its card, detail
  page, and the quote-form dropdown. Set `featured: true` to surface a product on
  the homepage.
- **Product photos:** currently each product shows an emoji tile placeholder.
  Add real images to `public/products/` and wire them into `ProductCard.astro`
  and `products/[slug].astro`.

---

## Videos

Short muted looping clips live in `public/video/` (each about 1 MB, with a
`-poster.jpg` still shown first). They are AI-generated, so the site labels them
"Illustrative video". Used on the home hero (turmeric), the "Packed for export"
section (packing), and all six product pages (jasmine, turmeric, chilli, pepper,
cardamom, moringa). Each product's clip and poster are set in
`src/data/products.ts`.

To replace a clip: crop any watermark, remove audio and keep it under about
5 MB, for example:

```
ffmpeg -i in.mp4 -an -vf "crop=704:1216:0:0" -c:v libx264 -crf 27 -pix_fmt yuv420p -movflags +faststart out.mp4
```

Clips pause for visitors who set "reduce motion" in their system settings.

## Origin map

The Tamil Nadu map on Home and About is drawn from
[Natural Earth](https://www.naturalearthdata.com/) 1:50m Admin 1 boundaries
(public domain), converted once into SVG paths in `src/data/map-tamil-nadu.ts`.
Pins and their links are set in `src/data/origins.ts`. To add a pin, add an
entry with its latitude, longitude and the product page it links to.

## To do

- [x] Attach the custom domain to the Worker (done, site serves on
      `shivrudhinternational.com`).
- [x] Mobile header shows all page links.
- [x] Quote form preselects the product from `/quote?product=Name`.
- [x] `sitemap.xml`, `robots.txt`, canonical and `og:url` tags, custom 404 page.
Temporary placeholders still in the site (replace before going live):

- [ ] **Web3Forms key:** set `PUBLIC_WEB3FORMS_KEY` as a build variable in
      Cloudflare. Until it is set, the quote form shows an "email us" message.
- [ ] **Real product photos:** the clips and posters are AI-generated. Replace
      them with real photos or footage when available. The old
      `public/products/*.svg` placeholders are no longer used.
- [ ] **Contact details:** phone, address, IEC and GSTIN in
      `src/data/company.ts` are placeholders. Replace them, then set
      `CONTACT_IS_PLACEHOLDER` to `false`.
- [ ] **Email:** confirm `info@shivrudhinternational.com` actually receives mail
      (for example Cloudflare Email Routing forwarding to your inbox).
