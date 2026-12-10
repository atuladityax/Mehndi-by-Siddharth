# Mehndi By Siddharth

A single-page portfolio and enquiry site for a mehndi artist in Samastipur, Bihar. It uses Next.js App Router, React, Tailwind CSS and Lucide, and exports static files. The enquiry form opens WhatsApp on the visitor's device.

## Run locally

Use Node.js 22 or later.

```sh
npm ci
npm run dev
npm run lint
npm run build
```

Open http://localhost:3000 during development. The production build writes to `out/`. Preview that directory with any static file server.

## Edit the site

- Update verified numbers, email, map and directories in `src/config/business.js`. Enter WhatsApp with its country code and the phone number in international format. Direct contact links and the enquiry form appear when their details are supplied.
- Store approved original WebP or AVIF photos in `public/images/`. Add records in `src/data/content.js` with `src` (for example `/images/bridal-lotus.webp`), `alt`, intrinsic `width` and `height`, `title` and `category`. Use the same photo shape for the hero, portrait and service cards. Resize photos and strip unnecessary metadata before adding them.
- Update confirmed services, the Justdial rating index and any approved testimonials in `src/data/content.js`.
- Update `instagramReels` in `src/data/content.js` with the IDs of public business-account Reels that allow embedding. The page uses lazy-loaded Instagram embeds in a responsive grid.
- The public facts come from Justdial, Dream Wedding Hub and the bridal directory linked in the business configuration. The design inspiration gallery contains credited Pexels photos. Original portfolio artwork and testimonial permissions are pending, and the hero shows a labelled development placeholder.

## SEO and static hosting

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to the final absolute home URL before publishing. This configures the canonical URL, sitemap, share preview and structured-data URL. Update the page title or social description in `src/app/layout.js`, and replace `public/branding/share.png` if you have an approved social image.

Build with `npm ci && npm run build` and publish `out/` as static files on Vercel, Netlify or Cloudflare Pages. For GitHub Pages at a repository path, also set `NEXT_PUBLIC_BASE_PATH` to `/Mehndi-by-Siddharth` and point the canonical URL at the full Pages URL including that path. Upload the contents of `out/` as the Pages artifact. A `.nojekyll` file is included for branch-based hosting.
