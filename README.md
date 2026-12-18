# [BUSINESS NAME] — Night Dispatch Console Landing Page

Production-ready, mobile-first local SEO / AEO / GEO landing page for a 24/7 towing and roadside assistance business.

## Project Files
- `index.html` — Page `<head>` with SEO meta tags, preload hints, Open Graph, Twitter Card, `dataLayer` initialization, and JSON-LD (`WebPage`, `ImageObject`, `AutomotiveBusiness`, `OfferCatalog`, `FAQPage`).
- `src/data/siteContent.ts` — Single source of truth for all business placeholders, services, situations, pricing factors, area copy, safety steps, and 10 FAQ items.
- `src/utils/dispatch.ts` — Pure helpers for `?service=` ad message-match, form validation, honeypot spam protection, `tel:` link formatting, and `dataLayer` events.
- `src/utils/dispatch.test.ts` — Unit tests for pure dispatch helpers (`npx --yes tsx --test src/utils/dispatch.test.ts`).
- `public/robots.txt` — Search and AI crawler permissions (`GPTBot`, `OAI-SearchBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`).
- `public/sitemap.xml` — XML sitemap ready for your live domain.
- `public/llms.txt` — Concise machine-readable business summary for AI answer engines.
- `public/404.html` — Custom styled 404 page with direct click-to-call fallback.
- `images-manifest.md` — Specs, alt texts, real-photo notes, and AI prompts for all 8 image slots + OG image.

---

## Every `[PLACEHOLDER]` to Replace Before Launch

Search across the entire project (especially `index.html`, `src/data/siteContent.ts`, `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`, and `public/404.html`) and replace every bracketed token with verified real information:

| Placeholder | Description / Example |
| :--- | :--- |
| `[BUSINESS NAME]` | Full legal or DBA business name |
| `[BRAND]` | Short brand name used in the `<title>` tag (keep title ≤ 60 chars) |
| `[PHONE]` | Primary 24/7 dispatch phone number (identical everywhere) |
| `[CALL-TRACKING NUMBER]` | Optional dynamic tracking number swapped via call-tracking script |
| `[CITY, STATE]` | Primary city and state (e.g., `Austin, TX`) |
| `[CITY]` | Primary city name only |
| `[STATE]` | Primary 2-letter state code |
| `[ZIP]` | Postal code (or omit if hiding street address as a service-area business) |
| `[COUNTY]` | Primary county served |
| `[AREA 2]`, `[AREA 3]`, `[AREA 4]`, `[AREA 5]` | Nearby cities/suburbs served |
| `[DESTINATION CITY]` | Common long-distance tow destination city |
| `[MAIN HIGHWAYS]` | Real interstates, highways, and major routes |
| `[NEIGHBORHOODS]` | Real neighborhoods served |
| `[LANDMARKS]` | Real local exits, bridges, parks, malls, or downtown districts |
| `[ADDRESS]` | Real street address, or `"Service-area business"` if unlisted |
| `[LATITUDE]` / `[LONGITUDE]` | Real service-area coordinates for `GeoCoordinates` JSON-LD |
| `[XX]` | Real average arrival time in minutes (never guess or exaggerate) |
| `[yes/no]` | Licensed and insured confirmation |
| `[LICENSE # IF ANY]` | State tow carrier / DOT / USDOT license number if applicable |
| `[PAYMENT METHODS]` | Accepted methods (e.g., `Major credit/debit cards, cash, tap-to-pay`) |
| `[PRICE RANGE e.g. $$]` | Accurate `priceRange` for schema |
| `[STARTING RATE / HOOK-UP FEE]` | Real base hook-up fee (never leave an unverified dollar claim) |
| `[REAL RATING]` | Verified Google Business Profile rating & count (remove strip line if none yet) |
| `[REAL REVIEW HERE]` | Actual verbatim customer quotes (3 cards) + reviewer first name & area |
| `[GOOGLE BUSINESS PROFILE URL]` | Direct link to your GBP listing |
| `[GOOGLE REVIEW LINK]` | Direct `"Write a review"` link from GBP |
| `[GOOGLE MAP EMBED URL]` | Real Google Maps iframe embed `src` URL |
| `[FACEBOOK URL]` | Official social link (remove empty entries from `sameAs`) |
| `[SITE-DOMAIN]` | Production domain without protocol (e.g., `exampletowing.com`) |
| `[FORM ENDPOINT]` | Real backend POST endpoint or form service (Formspree, Basin, custom API) |
| `[DATE]` | Last updated date in ISO format (`YYYY-MM-DD`) and readable format |
| `[EMAIL]` | Business dispatch/privacy contact email |

> **Important**: Never claim `"no hidden fees"`, `"fastest"`, or `"#1"` unless you can legally substantiate it. Keep copy factual and verifiable.

---

## Pre-Launch Checklist

- [ ] **Exact NAP Match**: Business name, address (or service-area designation), and phone match verbatim across Utility Bar, Header, Form section, Footer, JSON-LD schema, `llms.txt`, and Google Business Profile.
- [ ] **FAQ Schema Parity**: Confirm every Q&A inside `index.html` JSON-LD `FAQPage` matches the visible FAQ section verbatim after replacing placeholders.
- [ ] **Schema Validation**: Test your live URL in Google Rich Results Test and Schema.org Validator (`AutomotiveBusiness`, `OfferCatalog`, `FAQPage`, `WebPage`, `ImageObject`).
- [ ] **Mobile Speed & Core Web Vitals**: Run PageSpeed Insights on mobile targeting LCP < 2.0s, CLS < 0.05, INP < 200ms. Replace generated JPGs with optimized WebP (hero < 180 KB, cards < 100 KB) and export `og-towing-roadside-dispatch-1200x630.jpg`.
- [ ] **Call-Tracking Script Test**: Verify `[data-call-tracking="true"]` `tel:` links swap cleanly on test visits and fire `call_click` events in `window.dataLayer`.
- [ ] **Form Submission Test**: Connect `[FORM ENDPOINT]`, confirm honeypot field stays hidden from real users, test inline validation, test `"Use my location"` on HTTPS mobile device, and confirm in-page confirmation appears with no reload.
- [ ] **URL Message-Match Test**: Load `/?service=flatbed-towing`, `/?service=jump-start`, `/?service=lockout`, `/?service=flat-tire`, `/?service=fuel-delivery`, and `/?service=emergency-towing`. Confirm hero subhead changes while static `<h1>` stays intact.
- [ ] **Invalid Input Safety Test**: Load `/?service=<script>alert(1)</script>` and confirm default subhead renders with zero HTML injection.
- [ ] **Google Business Profile**: Link your GBP review button, upload real fleet photos matching `images-manifest.md`, and verify categories match `AutomotiveBusiness` services.
- [ ] **No-JS Crawlability Check**: Disable JavaScript in DevTools and confirm all 6 situation answers and 10 FAQ items remain readable via native `<details>`/`<summary>` elements.
- [ ] **Accessibility Check**: Verify keyboard tabbing, visible orange focus rings, WCAG AA contrast on all navy/orange buttons, and `prefers-reduced-motion` disabling pulse/radar animations.
