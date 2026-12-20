---
title: "PSI / PORT Pneumonia Severity Engine"
track: "build"
tag: "ASTRO BUILD"
status: "Shipped"
date: 2026-12-18
summary: "20-variable community-acquired pneumonia risk engine featuring Class I screening and Fine (1997) mortality classes."
stack: ["Astro", "Web Components", "US / SI Sync", "Dark Mode"]
url: "https://medscience.in"
---

A full self-contained Astro island implementing Step 1 Class I screening followed by Step 2 20-variable point scoring (including age minus 10 for females).

- Automatic conversion across `mg/dL` / `mmol/L` and `°C` / `°F`.
- Outputs Risk Classes I–V with 30-day mortality context and care-setting guidance.
