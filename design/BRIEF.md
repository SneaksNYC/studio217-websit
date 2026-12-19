# STUDIO217 homepage: design brief and tokens

Redesign, December 2026. Branch `redesign-2026-12`. This file is a working document for the studio; it is not served (it lives outside `public/`).

## 1. Brief (pro-web-design, five lines)

1. **Who lands and what they must feel in 3 seconds.** An owner or operations lead at a travel agency, hotel, shop, firm or software company whose business runs on customer relationships. In three seconds: "these people run real operations; this is not another slide-deck consultancy."
2. **The single action.** Email hello@studio217.ai ("Start a project").
3. **Brand voice.** Plain, direct, practitioner. New York, unhurried, no hype. Short sentences, concrete nouns.
4. **Reference sites that look expensive in this market.** Pentagram's case-study pages (ruled, typographic, confident scale), Collins (one committed colour field per page), the Vignelli/Unimark transit documentation (one route line carries a whole system). Used for craft level, never copied.
5. **The one visual signature.** A reflex-blue field carrying a hairline isometric drawing of a sorting rack (every message routed to its slot), and a single route line that carries the three-step process like a transit map.

## 2. World derivation (impeccable, done by hand)

- **Mechanism.** A New York agency that redesigns customer experience and builds AI tools, using them in its own operations before a client sees them.
- **The rut this page refuses.** The CX-agency default (cream ground, serif display, one gold italic word: the old site exactly) and its predictable opposite, the AI-agency default (near-black ground, neon glow).
- **Seven candidates from the audience's world**, by resonance: printed airline and rail timetables (two-colour print, ruled columns, tabular figures); a hotel front-desk pigeonhole rack; transit wayfinding and route maps; airline ticket coupon stock; airmail stationery; IATA bag tags; technical drawing and isometric illustration. Families: print graphics, objects, signage, paper ephemera, drawing.
- **Chosen world: "Routing desk."** Timetable print discipline (ruled rows, tabular alignment, one spot colour) joined to technical line drawing. The page is printed in one ink, reflex blue, on cool ticket-stock paper.
- **Rolls not run.** impeccable `concept-seed` is gated on a telemetry consent question only the owner can answer, so it was not run (`seed: none (unavailable)`). Hallmark dealt Broadside, Formwork and Brutal; all three are photograph-led and this site has no photography while the brief requires hairline drawings, so the deal was declined for a derived (custom) direction. taste-skill drew `terrain` (a route drawn in one stroke, Familjen Grotesk), which is kept: it became the process diagram and the display face.

## 3. Direction contract

- **THESIS:** The homepage reads as a well-run operations desk printed like a timetable: work is routed, ruled and moving. It refuses cream-and-serif agency polish and dark-neon AI styling.
- **OWN-WORLD:** Reflex-blue fields own the opening and the close; cool ticket-stock paper carries the reading sections; near-black ink; one signal yellow appears only as the bright stroke on blue. Hairline isometric line drawings, ruled timetable rows instead of cards, square corners everywhere.
- **STORY:** The visitor learns what the studio does (customer experience, AI tools, growth), sees how an engagement runs (listen, build, stay), reads one client's words, finds their own industry, and emails.
- **FIRST VIEWPORT:** Full-bleed blue field. Wordmark top left, four links top right. Headline at display scale over columns 1 to 7, one sentence under it, "Start a project" as a solid paper button beside a text link. The sorting-rack drawing fills columns 8 to 12, its one bright envelope lifted.
- **FORM:** Route diagram plus ruled index (taste draw `terrain`, kept). seed: none (unavailable).
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

## 4. Tokens

Implemented as CSS custom properties at `:root` in `app/globals.css`. Every colour and font in the page CSS goes through these.

### Type

| Role | Face | Weights | Notes |
| --- | --- | --- | --- |
| Display, labels, UI | Familjen Grotesk | 500, 600, 700 | Headings, nav, buttons, labels. Tracking -0.03em at display sizes. |
| Text | Source Serif 4 | 400, 600 | Body copy and the quote. Optical sizing on. |

Two families, self-hosted at build time through `next/font/google` with `display: swap` and metric-matched fallbacks (no layout shift).

Fluid scale (Utopia-style, 17px to 19px base, ratio about 1.25 on phones to 1.333 on desktop):

| Token | Phone (390) | Desktop (1440) | Use |
| --- | --- | --- | --- |
| `--step--1` | 14px | 15px | captions, footer |
| `--step-0` | 17px | 19px | body |
| `--step-1` | 20px | 24px | lead, industry names |
| `--step-2` | 24px | 32px | service names, step names |
| `--step-3` | 30px | 44px | the quote |
| `--step-4` | 36px | 64px | section headings |
| `--step-5` | 44px | 96px | the one h1 |

Body measure 60 to 68ch. Headings `text-wrap: balance`, one weight per level.

### Colour (Committed strategy: one saturated colour carries about a third of the surface)

| Token | Value | Role |
| --- | --- | --- |
| `--blue` | `#1D33A8` | reflex blue: hero and contact fields, route line, links on paper |
| `--blue-deep` | `#14247A` | pressed states, footer band |
| `--blue-soft` | `#C9D0F5` | secondary text on blue (7:1 on `--blue`) |
| `--signal` | `#FFD447` | the bright stroke on blue and focus rings on blue only (under 2% of the page) |
| `--paper` | `#EEF0EC` | ground of reading sections (cool ticket stock, not cream) |
| `--on-blue` | `#F6F7F3` | text on blue (9.6:1) |
| ink ramp 50 to 950 | `#F6F7F4` `#EEF0EC` `#E1E4DF` `#C9CDD3` `#9CA1B1` `#707690` `#525873` `#3B405A` `#262A43` `#171A31` `#10132A` | neutrals; `--ink` is 950, `--ink-2` is 600 (6.6:1 on paper) |

Light theme because the scene is daylight: an operations lead reading on a laptop at a desk during the working day.

### Space, shape, motion

- **Space:** 8px base: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160. Section padding `clamp(64px, 10vw, 160px)` vertical; gutters `clamp(20px, 4vw, 48px)`; container capped at 1320px and centred.
- **Shape:** sharp editorial. Radius 0 on every container and button. 1px ink rules carry structure; no shadows, no cards.
- **Motion:** one authored moment: the process route draws itself once as it scrolls into view (CSS scroll-driven animation where supported, fully drawn by default). Hovers on every link and button, 160 to 240ms, `cubic-bezier(.2,.7,0,1)`, transform and colour only. `prefers-reduced-motion: reduce` removes the draw and all transitions. Content is visible with scripting off.
- **Focus:** 2px solid ring, 3px offset; blue on paper, signal yellow on blue.

## 5. Content rules held

Sections and meaning kept: hero, services (CX Consulting, AI Innovation, Growth), process (We listen first / We build it fast / You ship. We stay.), the one client quote verbatim, industries (four), contact hello@studio217.ai. No new claims, names, numbers, logos, testimonials, awards or bios.
