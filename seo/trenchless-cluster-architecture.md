# Trenchless Sewer & Pipe Bursting Cluster — Gardner Plumbing Co.

**Status:** SHIPPED to production 2026-12-15 — 27 pages live
**Date:** 2026-12-15
**Source brief:** `Gardner-Pipe-Bursting-SEO-Guide.pdf` (TD Marketing Group / SEO, December 2026)
**Trade:** Plumbing — CSLB **#1073177** (C-36 Plumbing · B · C-4)
**Licensing gate:** **NONE.** Trenchless sewer work is C-36 scope and Gardner holds C-36.
Unlike the HVAC and Electrical verticals, no page in this cluster asserts a classification
the company does not hold.

---

## 1. Why this cluster, and what it is not

The brief proposes 38 pages. 38 is a planning estimate, not a target. This document records
what is actually being built, what was cut, and why — so Phases 2–6 do not re-litigate it.

The cluster has one hub (`trenchless-sewer-repair`), two method pages beneath it
(`pipe-bursting`, `trenchless-sewer-replacement`), three supporting service pages, and a
city tier. Guides and articles feed the service pages; they are not standalone destinations.

**Net build: 27 new URLs** against the brief's 38 — 26 at first ship, plus the
CIPP lining page once lining was confirmed self-performed. The delta is accounted for in §5.

---

## 2. Existing-coverage audit (run 2026-12-15, before any URL was created)

The brief's first instruction is to review the CMS and sitemap for pages already serving the
same purpose. Result:

| Brief item | Existing coverage | Action |
|---|---|---|
| All 6 core service URLs | **None exist.** No trenchless, pipe bursting, sewer line repair/replacement, or camera inspection page. | Clean build, no redirects |
| Trenchless as a topic | [`/services/plumbing/sewer-and-septic`](../app/services/plumbing/sewer-and-septic) — `SewerSeptic.tsx` carries a "Trenchless Sewer Repair" card and an FAQ claiming lining + bursting are offered | **De-conflict.** Parent links down to children; stops competing for the method queries |
| Guide "Pipe Bursting vs. Pipe Lining" | **Already published** — `/blog/trenchless-sewer-repair-lining-vs-bursting` (Sept 19 2026, 7 min) | Do **not** rewrite. Update + link from `pipe-bursting` |
| Article "Signs You Need Sewer Line Replacement" | Substantially covered by `/blog/warning-signs-sewer-line-problem` | Update + link, do not duplicate |
| Camera inspection article | Covered by `/blog/sewer-camera-inspection-what-it-shows` | Becomes the support article for page 06 |
| Root intrusion | Covered by `/blog/tree-root-intrusion-plumbing` | Link only |
| Pricing | `/transparent-pricing` already carries approved ranges (see §6) | Reuse verbatim. Do not invent new numbers |

**Consequence:** of the brief's 15 editorial pieces (5 guides + 10 articles), **4 already
exist** in some form. Writing them again would create the competing-pages problem the
brief's own launch checklist warns against.

---

## 3. URL map

### Phase 1 — core trio (in build)

| # | URL | H1 | Primary intent |
|---|---|---|---|
| 01 | `/services/plumbing/trenchless-sewer-repair` | Trenchless Sewer Repair in Murrieta, CA | Regional overview / choose a next step |
| 02 | `/services/plumbing/pipe-bursting` | Pipe Bursting Services in Murrieta, CA | Method explainer / estimate |
| 03 | `/services/plumbing/trenchless-sewer-replacement` | Trenchless Sewer Line Replacement in Murrieta, CA | Project comparison / quote |

### Phase 2 — supporting services

| # | URL | Parent |
|---|---|---|
| 04 | `/services/plumbing/sewer-line-replacement` | `sewer-and-septic` |
| 05 | `/services/plumbing/sewer-line-repair` | `sewer-and-septic` |
| 06 | `/services/plumbing/sewer-camera-inspection` | `trenchless-sewer-repair` |

### Phase 3 — city pages (9, see §4)

`/services/plumbing/<city>-trenchless-sewer-repair`

### Phase 6 — partially shipped, remainder gated

| URL | Status |
|---|---|
| `sewer-pipe-lining` | **SHIPPED** — lining confirmed self-performed (Kenneth, 2026-12-15); `/transparent-pricing` already published $80–$250/ft for it |
| `commercial-trenchless-sewer-services` | **BLOCKED** — unanswered whether commercial trenchless is offered |
| `trenchless-water-line-replacement` | **BLOCKED** — unanswered whether water line trenchless is offered |
| `underground-pipe-replacement` | **NOT BUILDING** — scope is identical to sewer line replacement; the brief says keep it within that page rather than creating a URL |

---

## 4. City tier — corrected against the approved service area

**The brief's city tiers do not match Gardner's service area and cannot be used as written.**

Canonical service area is the 20-city list trimmed 2026-11-24 (`seo/content-facts.md`).
Nothing east of Banning is in scope.

**Out of scope — do not build, do not name in copy:**
Winchester · Sun City · French Valley · Holland · Romoland · Homeland · Nuevo · Fallbrook ·
Bonsall · Rainbow · Canyon Hills · Woodcrest · Mead Valley · Aguanga · Anza · Pala ·
Valley Center · South Corona (not a distinct city)

**Flagged, not built:** Wildomar and Canyon Lake appear in the brief's Tier 1 and have
legacy `*-drain-cleaning` pages on the site, but neither is on the trimmed 20-city list.
They are a pre-existing inconsistency, not something this cluster should extend. Resolve
the legacy pages separately before adding trenchless city pages for them.

**Approved build list (9):**

| Tier | Cities |
|---|---|
| 1 | Temecula · Menifee · Lake Elsinore · Perris |
| 2 | Hemet · San Jacinto |
| 3 | Corona · Riverside · Moreno Valley |

Murrieta is served by the hub page (01), per the brief.

**Framing rule:** the brief's "roughly 35 miles of Murrieta" is a dispatch planning figure
and must never appear in copy. Use named cities, or the canonical phrase
*"across Riverside County and neighboring communities."* No "Inland Empire" as a service-area
claim, no county labels beyond Riverside.

---

## 5. 38 → 26 reconciliation

| Brief phase | Proposed | Building | Why the difference |
|---|---|---|---|
| 01 Core services | 6 | 6 | — |
| 02+05 City pages | 17 | 9 | 8 proposed cities are outside the approved service area |
| 03 Decision guides | 5 | 4 | Pipe Bursting vs. Pipe Lining already published |
| 04 Articles | 10 | 7 | 3 already covered; updated and linked instead |
| Optional services | 4 | 1 | CIPP shipped; 2 gated on confirmation; underground folded into sewer line replacement per the brief |
| **Total** | **38** | **27** | |

---

## 6. Approved facts for this cluster

Pricing — from `/transparent-pricing`, already client-approved. **Use these verbatim.**

| Service | Approved range |
|---|---|
| Sewer camera inspection | $250 – $400 |
| Trenchless sewer line repair (CIPP) | $80 – $250 per linear foot |
| Traditional sewer line replacement | $50 – $250 per linear foot ($3,000 – $20,000 complete residential) |
| Hydro jetting | $350 – $800 |

**There is no approved pipe-bursting price.** Until the client supplies one, pipe bursting
pages explain *what moves the estimate* (length, depth, access, pit locations, surface
restoration, permits) and route to a written estimate. No invented per-foot figure.

Other required facts: CSLB #1073177 · (951) 246-4337 / `tel:9512464337` · 30+ years ·
900+ five-star Google reviews · The Gardner Promise four pillars verbatim.

**Prohibited claims** (brief's launch checklist + house rules): no "zero digging"
(access pits are always required), no fixed timelines, no warranty language beyond the
30-Day Callback Guarantee, no price not listed above.

---

## 7. Navigation

Under **Plumbing Services**, a new menu entry **"Trenchless Sewer & Pipe Services"** points
at page 01. Pages 02, 03 and 06 nest beneath it. Pages 04 and 05 are linked from the
existing Sewer & Septic page. Both groups cross-link.

`Header.tsx` carries separate desktop and mobile trees plus a hardcoded `serviceLinks` map —
all three need the new entries. `app/sitemap.ts` is a hand-maintained array; every new URL
must be appended there or it will not be submitted.

---

## 8. Open client dependencies

Blocking Phase 6, and partially Phase 4:

1. ~~**CIPP lining** — self-performed?~~ **ANSWERED 2026-12-15: yes.** Page shipped.
2. **Commercial trenchless** — offered?
3. **Trenchless water line replacement** — offered?
4. **Pipe bursting pricing** — per-foot and typical total project.
5. **Project evidence** — the brief requires a verified job per service and city page
   (inspection finding, method chosen, restoration, photo or customer quote). None supplied.
   Pages ship with marked placeholders rather than invented examples.

---

## 9. Image assets

No trenchless photography exists in `/public`. Note the naming collision: the existing
`pipe-burst-*.webp` files depict **burst pipe emergencies**, not the pipe bursting method —
do not reuse them on this cluster.

Hero and before/after slots use `<ImagePromptPlaceholder />` with prompts in
`seo/trenchless-image-prompts/`. Generic crew photography already in `/public`
(`gardnertecharrival.webp`, `GardnerTechVanTools.webp`, `gardnerhydrojetservice.webp`) is
reused for supporting slots.

Per house rule: image prompts must not name equipment brands or models.
