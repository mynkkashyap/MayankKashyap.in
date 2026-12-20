---
title: "CURB-65 Micro-Calculator Island"
track: "build"
tag: "ASTRO ISLAND"
status: "Shipped"
date: 2026-12-18
summary: "Zero-dependency Web Component supporting Urea (mmol/L) and BUN (mg/dL) toggles with care-disposition tiers."
stack: ["Astro", "Custom Elements", "TypeScript", "Scoped CSS"]
url: "https://medscience.in"
---

Built as a standalone `.astro` component that drops cleanly into any page or MDX article with zero client framework overhead.

- Instant unit synchronization between SI urea (`> 7 mmol/L`) and US BUN (`> 19 mg/dL`).
- Transparent step-by-step score tally paired with outpatient vs. inpatient escalation notes.
