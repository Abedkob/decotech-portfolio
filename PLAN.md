# PLAN.md — Architecture Studio Template

## Token System

| Variable     | Value                        | Role                          |
|--------------|------------------------------|-------------------------------|
| `--paper`    | `#F2F1EC`                   | Canvas / page background      |
| `--ink`      | `#1A1815`                   | Primary text & borders        |
| `--muted`    | `#56524B`                   | Secondary text                |
| `--hairline` | `rgba(26,24,21,0.13)`       | Dividers, subtle borders      |
| `--accent`   | `var(--ink)` (default)      | Hover color, arrows, counter  |

Accent variants via `data-accent` on `<html>`:
- `"warm"` → `#9C4A2A` (muted clay)
- `"cool"` → `#3C4A5A` (slate blue-gray)

**Type scale (fluid `clamp`):**
- Hero display: `clamp(40px, 8vw, 96px)`, Space Grotesk 500
- Section heading: `clamp(28px, 4vw, 48px)`, Space Grotesk 500
- Service row: `clamp(20px, 3vw, 32px)`, Space Grotesk 500
- Body: 15px, Space Grotesk 400, `line-height: 1.55`
- Mono labels: 12px, JetBrains Mono 400, `letter-spacing: 0.08em`

**Motion:** Lenis smooth scroll synced to GSAP ticker. ScrollTrigger for scroll-driven effects. All animations gated behind `prefers-reduced-motion` check.

---

## Section List

1. **Nav (overlay)** — fixed top bar + full-screen menu overlay with focus trap
2. **Hero** — clip-reveal display lines on load, bracket eyebrow, muted tagline
3. **About** — mission statement + parallax placeholder image
4. **Services (list)** — numbered `01–06` rows with hover accent, CTA pill
5. **Featured Projects** — `pin + scrub` ScrollTrigger showpiece; counter ticks `01/06 → 06/06`, images cross-fade; reduced-motion fallback = stacked list
6. **Services Detail** — image-card grid, one per service, closing CTA
7. **Process** — four numbered steps with placeholder images
8. **Testimonials** — quote viewer with dot navigation
9. **Contact CTA** — display headline + `mailto:`-wired form
10. **Footer** — wordmark, address, quick links, socials, copyright

---

## File & Folder Structure

```
src/
  app/
    globals.css       ← design tokens, @theme inline, base styles
    layout.tsx        ← Space Grotesk + JetBrains Mono via next/font
    page.tsx          ← assembles all sections inside SmoothScrollProvider
  components/
    Placeholder.tsx   ← drop-in for next/image; same sizing API
    SmoothScrollProvider.tsx  ← Lenis + GSAP ticker, async import, no SSR
    ThemeSwitcher.tsx ← dev-only fixed control (hidden in production)
  sections/
    Nav.tsx, Hero.tsx, About.tsx, Services.tsx
    FeaturedProjects.tsx, ServicesDetail.tsx
    Process.tsx, Testimonials.tsx, Contact.tsx, Footer.tsx
  config/
    site.ts           ← STUDIO_NAME, tagline, email, phone, address, socials
  data/
    services.ts, projects.ts, process.ts, testimonials.ts
```

---

## Theme Strategy

`data-accent` on `<html>` drives the palette via CSS custom property cascade. The dev ThemeSwitcher cycles `none → warm → cool` by writing this attribute. In production the switcher is hidden (`process.env.NODE_ENV === "production"`). Accent usage is intentionally sparse — only arrows, active counter, CTA hover, link underlines.
