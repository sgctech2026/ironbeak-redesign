# Iron Beak Foundation

Build the FOUNDATION for "Iron Beak Philippines" — a conversion-focused DTC e-commerce site selling gamefowl (panabong) supplements to Filipino sabungeros. Orders are COD only.

SCOPE OF THIS PROMPT — build ONLY this. Do not invent extra features, pages, sections, or content:
- Design system (tokens, fonts, base styles)
- Global layout shell (announcement bar, nav, footer, sticky order bar)
- Routing + stub pages for every route
- Responsive rules
- Centralized DRAFT content config

HARD CONSTRAINTS:
- DO NOT enable Lovable Cloud. DO NOT create any database, tables, columns, edge functions, or backend of any kind. This project uses an EXTERNAL Supabase that will be connected manually in a later step. If you think a backend is needed, STOP and ask me.
- No authentication in this prompt.
- No product data fetching. All content comes from the static config file specified below.
- Do not add analytics, pixels, chat widgets, or third-party scripts.

=== AUDIENCE + UX RULES (critical, applies to whole site) ===
Users are mostly older Filipino men (tatay/lolo), NOT tech-savvy, mostly on mobile.
- Minimum tap target 48x48px. Minimum body font size 16px (never smaller than 14px anywhere).
- High contrast, big bold type, minimal steps, one obvious action per screen.
- Copy is Taglish, direct and confident.
- Bold and powerful — NOT minimalist, NOT techy.

=== 1. DESIGN TOKENS ===
Replace the contents of src/index.css theme layer with these tokens. Keep Tailwind working.

Add to src/index.css:

@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&display=swap');

@layer base {
  :root {
    --ib-red: #B30D0D;
    --ib-gold: #FFC107;
    --ib-bg: #0D0D0D;
    --ib-surface: #1A1A1A;
    --ib-surface-2: #232323;
    --ib-text: #F5F5F5;
    --ib-cta: #FF3B30;
    --ib-cta-hover: #E02D22;
    --ib-success: #00E676;
    --ib-muted: #9A9A9A;
    --ib-border: #2D2D2D;
    --ib-radius: 16px;
  }
  html { scroll-behavior: smooth; }
  body {
    background-color: var(--ib-bg);
    color: var(--ib-text);
    font-family: 'Montserrat', system-ui, sans-serif;
    font-size: 16px;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
  }
  h1,h2,h3,h4 { font-family: 'Montserrat', sans-serif; font-weight: 900; line-height: 1.1; letter-spacing: -0.01em; }
  ::selection { background: var(--ib-gold); color: #0D0D0D; }
  :focus-visible { outline: 3px solid var(--ib-gold); outline-offset: 2px; }
}

Extend tailwind.config.ts theme.extend with:
colors: {
  ib: {
    red: '#B30D0D',
    gold: '#FFC107',
    bg: '#0D0D0D',
    surface: '#1A1A1A',
    surface2: '#232323',
    text: '#F5F5F5',
    cta: '#FF3B30',
    ctaHover: '#E02D22',
    success: '#00E676',
    muted: '#9A9A9A',
    border: '#2D2D2D',
  }
},
fontFamily: { sans: ['Montserrat', 'system-ui', 'sans-serif'] },
borderRadius: { ib: '16px' },
boxShadow: { ib: '0 8px 32px rgba(0,0,0,0.5)', glow: '0 0 24px rgba(255,193,7,0.25)' }

TYPOGRAPHY SCALE (mobile → desktop):
- H1: text-[32px] md:text-[56px], font-weight 900, uppercase, tracking-tight
- H2: text-[26px] md:text-[40px], font-weight 900, uppercase
- H3: text-[20px] md:text-[26px], font-weight 800
- Eyebrow/label: text-[12px] md:text-[14px], font-weight 800, uppercase, tracking-[0.18em], color ib-gold
- Stat number: text-[36px] md:text-[52px], font-weight 900, color ib-gold, tracking-tight
- Body: text-[16px] md:text-[18px], font-weight 400, color ib-text
- Small/legal: text-[13px], color ib-muted

DARK THEME ONLY. No light mode toggle.

=== 2. CENTRALIZED DRAFT CONFIG (critical — Rule: no unverified data ships) ===
Create src/config/draft-content.ts EXACTLY as below. Every page must import content from here — never hardcode prices or claims in components.

// ============================================================
// ⚠️ DRAFT CONTENT — DO NOT SHIP TO PRODUCTION
// Every value flagged draft:true is UNVERIFIED and must be
// confirmed by the brand owner before launch.
// Pre-launch: run through PRELAUNCH_CHECKLIST below.
// ============================================================

export const DRAFT_MODE = true; // set false ONLY when all items verified

export const BRAND = {
  name: 'Iron Beak Philippines',
  shortName: 'IRONBEAK',
  tagline: 'Para sa tapang na hindi bumibitaw.',
  origin: 'Made in Thailand', // VERIFIED
};

export const PRODUCTS = [
  {
    id: 'power-on-120',
    slug: 'power-on',
    name: 'Power On',
    subtitle: 'All-in-1 Daily Feed Maintenance Liquid',
    size: '120 mL',
    price: 399,          // ⚠️ DRAFT
    compareAt: null,     // ⚠️ DRAFT
    draft: true,
    image: null,         // no asset yet
    benefits: [
      'Pang-araw-araw na conditioning',
      'Suporta sa stamina at resistensya',
      'Tulong sa gana at bulto ng katawan',
    ],
  },
  {
    id: 'ironbeak-drops-30',
    slug: 'gamefowl-drops',
    name: 'Iron Beak Gamefowl Drops',
    subtitle: 'Triple Edge Bio-Boost Formula',
    size: '30 mL',
    price: null,         // ⚠️ DRAFT — CONFLICTING SOURCES (550 vs 1200)
    compareAt: null,
    draft: true,
    image: null,
    benefits: [
      'Suporta sa stamina at endurance',
      'Tulong sa mabilis na recovery',
      'Suporta sa focus at alertness',
    ],
  },
];

export const BUNDLES = [
  { id: 'po-1', label: '1 Bote', productId: 'power-on-120', qty: 1, price: 399, draft: true, highlight: false },
  { id: 'po-2', label: '2 Bote', productId: 'power-on-120', qty: 2, price: 649, draft: true, highlight: true,  ribbon: 'PINAKASULIT' },
  { id: 'po-3', label: '3 Bote', productId: 'power-on-120', qty: 3, price: 949, draft: true, highlight: false },
  { id: 'combo', label: 'Power On + Drops', productId: 'combo', qty: 1, price: 699, draft: true, highlight: false, ribbon: 'COMBO' },
];

// ⚠️ EMPTY BY DESIGN. Never invent reviews or UGC.
export const TESTIMONIALS: any[] = [];
export const UGC_IMAGES: any[] = [];

export const TRUST_BADGES = [
  { label: 'COD Nationwide', icon: 'truck' },      // VERIFIED
  { label: 'Bayad Pagdating', icon: 'wallet' },    // VERIFIED
  { label: 'Made in Thailand', icon: 'globe' },    // VERIFIED
  { label: 'Sariwa at Selyado', icon: 'shield' },  // VERIFIED
];

// ⚠️ BLOCKED CLAIMS — do NOT display anywhere until proof is provided:
// - "Veterinarian Approved"  (no endorsement doc)
// - "100% Natural"           (formula contains synthesized vitamins/minerals)
// - Any star rating, review count, or customer count
// - Any cure/treat/guaranteed-win language

export const LEGAL_DISCLAIMER =
  'Para sa hayop lamang. Ang produktong ito ay pandagdag-sustansya at hindi gamot. ' +
  'Ang resulta ay maaaring mag-iba depende sa alaga, pagkain, at kondisyon.';

export const ANNOUNCEMENT = 'COD Nationwide · Bayad pagdating ng padala'; // VERIFIED

export const PRELAUNCH_CHECKLIST = [
  'B1 — Confirm final LIVE price for every SKU',
  'B2 — Obtain cert/registration before showing any authority claim',
  'B3 — Load real testimonials + UGC images (no stock, no fabricated)',
  'B4 — Confirm hero product (Power On vs co-equal)',
  'B5 — Confirm exact SKU list for POS mapping',
  'Set DRAFT_MODE = false only after all above are cleared',
];

=== 3. DRAFT BADGE COMPONENT ===
Create src/components/DraftBadge.tsx — a small pill rendered next to any draft value.
- Only renders when DRAFT_MODE is true.
- Style: inline-flex, text-[10px], font-weight 800, uppercase, tracking-wide, px-2 py-0.5, rounded-full, bg #FF3B30, text white, ml-2.
- Text: "DRAFT"
- Add title attribute: "Unverified — do not ship"

=== 4. GLOBAL LAYOUT SHELL ===
Create src/components/layout/ with: AnnouncementBar.tsx, SiteNav.tsx, SiteFooter.tsx, StickyOrderBar.tsx, Layout.tsx
Layout.tsx composes:   {children}  
Wrap all routes in Layout.

--- 4a. ANNOUNCEMENT BAR ---
- Full width, bg var(--ib-red), text var(--ib-gold), height 36px mobile / 40px desktop.
- Centered text, text-[12px] md:text-[14px], font-weight 800, uppercase, tracking-[0.1em].
- Content from ANNOUNCEMENT config.
- Mobile: if text overflows, allow a slow horizontal marquee (CSS animation, 20s linear infinite). Respect prefers-reduced-motion (no animation).
- Not sticky. Scrolls away.

--- 4b. SITE NAV — CENTERED LOGO STYLE ---
Sticky top-0 z-50. Background rgba(13,13,13,0.92) with backdrop-blur-md. Border-bottom 1px var(--ib-border).
Height 64px mobile / 80px desktop.

DESKTOP (md and up), 3-column grid:
- Left column: nav links "Home", "Products", "How to Use" — text-[14px], font-weight 700, uppercase, tracking-[0.08em], color ib-text, hover color ib-gold with 150ms transition.
- Center column: LOGO, horizontally centered. Since no logo asset exists yet, render a text logo: "IRON" in white + "BEAK" in ib-gold, font-weight 900, text-[22px], uppercase, tracking-[0.05em], with a small "PHILIPPINES" line under it in text-[9px], tracking-[0.3em], color ib-muted. Wrap in a component src/components/layout/Logo.tsx so a real image can replace it in one place later. Logo links to "/".
- Right column: nav links "FAQ", "About" + a primary CTA button.
- CTA button: bg var(--ib-cta), text white, font-weight 800, uppercase, text-[13px], tracking-[0.06em], px-5 py-3, rounded-ib, min-height 48px. Label: "I-ORDER (COD)". Hover: bg var(--ib-cta-hover) + translateY(-1px), 150ms. Active: translateY(0). Links to /checkout.

MOBILE (below md):
- Left: hamburger button, 48x48px tap area, 3 bars, color ib-text. aria-label "Buksan ang menu".
- Center: Logo (smaller — text-[18px], hide the "PHILIPPINES" subline).
- Right: a compact CTA — icon+text "ORDER", bg ib-cta, px-3, min-height 44px, text-[12px], font-weight 800.
- Hamburger opens a full-screen overlay drawer: bg var(--ib-bg), slides in from left 250ms ease-out. Contains: close button (48x48, top-right), Logo at top, then vertical links each min-height 56px, text-[18px], font-weight 800, uppercase, border-bottom 1px ib-border, with 20px horizontal padding. Links: Home, Products, How to Use, FAQ, About, Contact. Bottom of drawer: full-width CTA button "I-ORDER (COD)" min-height 56px.
- Drawer traps focus, closes on ESC, closes on route change, and locks body scroll while open.

STATES: all links have visible focus ring (3px ib-gold). Active route link gets color ib-gold + 2px bottom border ib-gold (desktop) or left border (mobile drawer).

--- 4c. STICKY ORDER BAR ---
Purpose: always-visible conversion CTA.
MOBILE (below md): fixed bottom-0 left-0 right-0 z-40. Height 72px. bg var(--ib-surface), border-top 1px var(--ib-border), box-shadow 0 -4px 20px rgba(0,0,0,0.6). Layout: left side = price slot (currently shows "Mula ₱399" + , text-[16px] font-weight 900, color ib-gold); right side = CTA button "I-ORDER (COD)", bg ib-cta, min-height 52px, px-6, rounded-ib, font-weight 900, uppercase, text-[15px].
DESKTOP (md and up): hidden by default. Appears as a slim fixed bottom bar ONLY after the user scrolls past 800px — height 64px, same styling, max-width container, price left + CTA right. Fade+slide in 200ms.
- Hide the sticky bar entirely on /checkout and /thank-you routes.
- Main content must have bottom padding (pb-24 mobile) so the bar never covers content.
- Respect prefers-reduced-motion.

--- 4d. SITE FOOTER — COD TRUST BADGES STYLE ---
bg var(--ib-surface), border-top 1px var(--ib-border), padding 48px 20px mobile / 64px desktop.

Row 1 — TRUST BADGE STRIP (top of footer, most prominent):
- 4 badges from TRUST_BADGES config. Mobile: 2x2 grid, gap 12px. Desktop: single row, 4 columns, gap 24px.
- Each badge: bg var(--ib-surface-2), border 1px var(--ib-border), rounded-ib, padding 16px, centered. Icon (lucide-react: Truck, Wallet, Globe, ShieldCheck) 28px, color ib-gold, above label. Label text-[13px] md:text-[14px], font-weight 700, color ib-text, centered.
- ⚠️ IMPORTANT: Do NOT add credit card, Visa, Mastercard, GCash, PayPal, or any online payment icons. This store is COD ONLY. Payment-method icons would mislead customers.

Row 2 — 3-column link area (mobile: stacked, gap 32px):
- Col 1: Logo + BRAND.tagline (text-[14px], color ib-muted) + "Iron Beak Philippines" line.
- Col 2: "Mga Pahina" — Home, Products, How to Use, FAQ, About, Contact. Each min-height 44px tap target, text-[15px], hover color ib-gold.
- Col 3: "Makipag-ugnayan" — placeholder Messenger link (href "#", label "Message us sa Facebook"), placeholder phone line "[Phone — to be added]" in ib-muted.

Row 3 — LEGAL:
- Divider 1px ib-border, margin-top 32px, padding-top 24px.
- LEGAL_DISCLAIMER from config, text-[13px], color ib-muted, max-width 720px, line-height 1.6.
- Below it: "© 2026 Iron Beak Philippines. All rights reserved." text-[12px], color ib-muted.
Make the disclaimer a reusable component src/components/LegalDisclaimer.tsx so other pages can drop it in.

=== 5. ROUTING ===
Set up react-router routes, all wrapped in Layout:
/                → Home
/products        → Shop / Collection
/product/:slug   → Product page
/checkout        → Checkout (COD)
/thank-you       → Thank You
/faq             → FAQ
/how-to-use      → How to Use / Dosage
/about           → About
/contact         → Contact
*                → NotFound (404)

For THIS prompt, every page except the shell is a STUB. Each stub renders:
- A container (max-width 1200px, mx-auto, px-5 md:px-8, py-16)
- H1 with the page name (uppercase, font-weight 900)
- One line of ib-muted text: "Section to be built in the next step."
Do NOT build any page content yet — that comes in later prompts.
Scroll to top on every route change.

=== 6. SHARED PRIMITIVES ===
Create these reusable components now so later pages stay consistent:
- src/components/ui/Section.tsx — wrapper: 

 with max-width 1200px, mx-auto, px-5 md:px-8, py-14 md:py-20. Props: id, className, children.
- src/components/ui/SectionHeading.tsx — props: eyebrow?, title, subtitle?. Renders eyebrow (gold, uppercase, tracking-wide), H2 title, optional subtitle (ib-muted, max-width 640px). Centered by default, prop to left-align.
- src/components/ui/CTAButton.tsx — variants: 'primary' (bg ib-cta, white text), 'secondary' (transparent, 2px border ib-gold, gold text, hover bg gold/text black), 'ghost'. Sizes: 'md' (min-h 48px) and 'lg' (min-h 56px). All uppercase, font-weight 800, rounded-ib, full-width option. Include hover, active, focus-visible, and disabled (opacity 50%, cursor-not-allowed) states.
- src/components/ui/ImagePlaceholder.tsx — ⚠️ IMPORTANT: no real product photos exist yet. Renders a div with bg var(--ib-surface-2), border 1px dashed var(--ib-border), rounded-ib, centered lucide "ImageOff" icon (32px, ib-muted) + caption text-[12px] ib-muted showing a label prop (e.g. "Power On bottle"). Props: label, aspect ('square' | '4/5' | '16/9'), className. Use this everywhere an image will eventually go.

=== 7. RESPONSIVENESS ===
Mobile-first. Breakpoints: base (<768px), md (768px+), lg (1024px+).
- Container padding: 20px mobile, 32px desktop. Max content width 1200px.
- Vertical section rhythm: 56px mobile, 80px desktop.
- No horizontal scroll at any width from 320px up. Test 320, 375, 414, 768, 1024, 1440.
- All interactive elements min 48x48px on mobile.
- Images/placeholders never overflow their container.

=== 8. PERFORMANCE ===
- Preconnect to fonts.googleapis.com and fonts.gstatic.com in index.html.
- Only load Montserrat weights 400, 600, 700, 800, 900.
- No heavy animation libraries. CSS transitions only.
- Respect prefers-reduced-motion globally (disable transforms/marquee).

=== ACCEPTANCE CHECKLIST — Lovable must satisfy all before finishing ===
1. Lovable Cloud is NOT enabled. No database, tables, or backend created.
2. src/config/draft-content.ts exists with the DRAFT_MODE flag and the DO-NOT-SHIP header comment intact.
3. All 10 routes render a stub page inside the shared Layout without errors.
4. Nav uses CENTERED logo on desktop (links left, logo center, CTA right).
5. Mobile nav opens a full-screen drawer that closes on ESC, on route change, and locks body scroll.
6. Sticky order bar is visible on mobile at all times, appears on desktop only after 800px scroll, and is hidden on /checkout and /thank-you.
7. Footer shows 4 COD/courier trust badges and contains ZERO credit-card or online-payment icons.
8. Legal disclaimer renders in the footer from config.
9. Every price shown anywhere renders a red "DRAFT" badge beside it.
10. Zero testimonials, zero reviews, zero star ratings, zero customer counts, zero press logos anywhere.
11. No horizontal scrolling from 320px to 1440px.
12. All tap targets on mobile are at least 48x48px; body text is at least 16px.
13. Fonts: Montserrat only. Colors: only the tokens defined above.
14. No extra pages, sections, or features beyond what this prompt specifies.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://ironbeak-core-foundation.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/c8996e51-6441-49db-bc1d-331e82cc6a8f).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
