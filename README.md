# Aadi Shakti Enterprises: Next.js website

Next.js (App Router) + TypeScript. Pages are pre-rendered to static HTML at build time, so they are fast and fully
readable by search engines. The only server code is one small API route that emails the contact form.

```
src/app/            pages (/, /about, /services, /projects, /quality, /clients, /contact), API route, sitemap, robots, icons, social card
src/components/     Header, Footer, Carousel, Gallery, Lightbox, ContactForm, Effects (scroll animation), JsonLd ...
src/lib/            site details, gallery data, image sizes
public/images/      all photographs from your PPT
next.config.mjs     security headers (CSP, HSTS, ...) and image settings
```

## 1. Run it locally

```bash
npm install
cp .env.example .env.local      # then fill in RESEND_API_KEY (step 2)
npm run dev                     # http://localhost:3000
npm run typecheck
npm run build && npm start      # production build
```
Needs Node 18.18 or newer.

## 2. Set up enquiry emails (Resend, free tier)

1. Create an account at https://resend.com using **chouhansandeep82@gmail.com**.
2. Dashboard > API Keys > create a key. Copy it.
3. Put it in `.env.local` as `RESEND_API_KEY=...` (and later in Vercel, step 3).

`ENQUIRY_TO` is already set to `chouhansandeep82@gmail.com`, and `ENQUIRY_FROM` uses Resend's sandbox sender
`onboarding@resend.dev`. **The sandbox sender can only deliver to the email your Resend account was created with**,
which is exactly what you want for now.

When you are ready to send to the company inbox instead (for example info@aadishaktigroup.in):
verify your domain in Resend (Domains > Add), then change two variables, no code changes:
```
ENQUIRY_TO=info@aadishaktigroup.in
ENQUIRY_FROM=Aadi Shakti Website <enquiries@aadishaktigroup.in>
```
Replies go straight to the visitor (the email's reply-to is their address).

## 3. Deploy on Vercel

1. Push this folder to a GitHub repository (the `.gitignore` already keeps `.env*` and `node_modules` out).
2. vercel.com > Add New > Project > import the repo. Framework is detected as Next.js. Do not change build settings.
3. Settings > Environment Variables, add for Production (and Preview):
   `RESEND_API_KEY`, `ENQUIRY_TO`, `ENQUIRY_FROM`, `NEXT_PUBLIC_SITE_URL`
   (use your real address, e.g. `https://www.aadishaktigroup.in`, no trailing slash).
4. Deploy. Then Settings > Domains to attach your domain.
5. Send yourself a test enquiry from the live Contact page and check chouhansandeep82@gmail.com (and spam).

Changing an environment variable requires a redeploy to take effect.

## 4. SEO checklist (what is built in, what is yours to do)

Built in: a unique title, description and canonical link on every page; Open Graph / Twitter cards with a 1200x630
image; `sitemap.xml` and `robots.txt`; JSON-LD structured data (Organization and GeneralContractor with both Indian
offices, Thailand, phone and email); one `<h1>` per page; descriptive alt text; images served as AVIF/WebP at the right size
with reserved dimensions (good for Core Web Vitals); self-hosted fonts; and the full photo gallery present in the HTML.

To do after launch:
- Set `NEXT_PUBLIC_SITE_URL` to the real domain (the default `https://aadishaktigroup.in` is an assumption).
- Add the site in Google Search Console and submit `/sitemap.xml`. Do the same in Bing Webmaster Tools.
- Create or claim a Google Business Profile for the Rohtak and Lucknow offices, using the same name, address and phone as the site.
- Keep adding real project pages and photos over time; fresh, specific content is what ranks.

## 5. Security notes

- The contact form posts to `/api/enquiry` on your own site. The route accepts same-origin requests only, checks content type
  and size, validates and cleans every field on the server, HTML-escapes the email body, uses a hidden honeypot field, and
  limits each IP to 5 enquiries per 10 minutes. Error responses are generic and never reveal internals.
- The Resend key exists only as a server environment variable. It is never sent to the browser. Never commit `.env.local`.
- `next.config.mjs` sends a Content-Security-Policy, HSTS, `X-Content-Type-Options`, `X-Frame-Options: DENY`, a strict
  Referrer-Policy, a restrictive Permissions-Policy and COOP on every response. Check them at https://securityheaders.com
  after deploying.
- The rate limiter is in memory, which on serverless is per warm instance (best effort). For strict limits, add Upstash Redis
  or Vercel KV. Also consider Vercel's Firewall / Bot Protection on the `/api/enquiry` path.
- The CSP keeps `'unsafe-inline'` for scripts because Next.js needs inline scripts to hydrate. The stricter option is a
  nonce-based CSP in middleware, at the cost of making every page render dynamically instead of static.
- Keep dependencies current (`npm outdated`, Dependabot on GitHub).

## 6. Content you may want to confirm

- Site-wide public email is `info@aadishaktigroup.in` (shown on the page). Enquiries go to the `ENQUIRY_TO` address above.
- GSTIN, PAN and the turnover certificate from the PPT are intentionally not published.
- Photo captions for the Tamil Nadu, OFC and Thailand images are inferred. Edit them in `src/lib/gallery.ts`.
- To change page text, edit the matching file in `src/app/<page>/page.tsx`. To add a photo: drop it in `public/images`, add
  its size to `src/lib/image-dims.ts`, and (for the gallery) an entry in `src/lib/gallery.ts`.
