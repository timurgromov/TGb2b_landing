---
name: product-design-ux
description: Interview the owner for a new website, landing page, redesign or continuation. Use when designing or improving UX, visual direction, landing pages, funnels, Telegram Mini Apps, onboarding flows, dashboards, SaaS/admin tools, conversion pages, mobile-first interfaces, or before major frontend implementation.
---

# Product Design UX

Version: 1.7.0

Use this skill before meaningful UI/frontend work, not only after implementation.

See [Website design contour](../design-atlas/references/website-design-contour.md).
This skill owns the brief, page/content structure and UX contract: job, user, success event and primary action. It hands a common content brief to design-atlas.

## Website interview first

Before design, generation or implementation, follow the [site interview](../design-atlas/references/site-interview.md).
If this is a standalone copy, use ruslan-project-workflows:design-atlas or ~/.agents/skills/design-atlas/references/site-interview.md.
Review known decisions first. Ask the owner only what changes the brief, offer reference discovery, recommend a model per stage and wait for unresolved answers. Confirm the summary or record explicit delegation before starting visual work. Resume an accepted brief at the next open choice. Skip the full interview for a precise fix.

## Workflow

1. Identify the product type:
   - landing/funnel;
   - Telegram Mini App;
   - SaaS/admin/dashboard;
   - content/portfolio/site;
   - game/interactive tool.
2. Define the primary user and one primary flow.
3. Write or update `UX.md` before building:
   - screens;
   - states;
   - primary CTA;
   - mobile/desktop behavior;
   - copy that affects conversion or clarity.
4. For a new website or substantial redesign, map the pages/sections and navigation before visual research. Record the actual headline, CTA, representative real content/proof and remaining content gaps in the existing UX/product docs. On commercial sites use `marketing-launch` for the offer, objections, CTA destination and measurable conversion. Where organic search is an acquisition channel, use the relevant initial `seo-growth-operator` steps for search intent, URL map, internal links and indexability before design; do not bootstrap SEO for private tools or sites outside that scope. Define first-screen assets and cold mobile budget using `templates/performance-review.md`. Keep the same content brief across visual options.
5. Choose visual direction based on domain:
   - SaaS/admin: dense, calm, scan-friendly, workflow-first.
   - Landing/funnel: clear offer, trust signals, first-viewport product/person/place signal.
   - TMA/mobile: mobile-first, safe areas, fast first action, no cramped controls.
6. For a new website, landing, interface or substantial redesign with open visual direction, hand off to `design-atlas` for the linked visual choices and owner decision before production UI code. The handoff uses its research floor: an open new site needs 15–25 actually inspected references, a shortlist of 6–8 and a selection log; a narrow fix or an approved system stays at 2–3. A catalog count is not a viewed reference. It also carries source coverage across at least three source classes and a fair category balance — direct competitors are functional benchmarks (≤3, ≤1/3), at least half the visual references come from outside the product category (at least three of them whole pages/app screens), plus at least three same-category non-competitor visual references — plus a short task-based scorecard and one owner choice after a complete set of at least six rendered directions. The agent owns sources, shortlist and scoring; do not ask the owner to curate them. Avoid decoration that does not support the flow.
7. After implementation, hand off to `web-ui-verify`; for a requested visible
   delta in an existing UI, additionally require `ui-change-proof`.

## Acceptance

- `UX.md` exists or is updated for the changed flow.
- First screen supports the actual user task.
- Primary CTA is visible and unambiguous.
- Mobile layout is not an afterthought.
- Copy, layout, and states match the product goal.
- Where applicable, content structure, SEO decisions and the conversion destination/event are established before visual exploration.
