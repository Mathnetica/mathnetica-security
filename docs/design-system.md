# Design system

## Visual direction

Editorial / architectural security research identity — closer to independent European defence-tech studios than consultancy templates. Primary composition reference: critical-infrastructure editorial concepts; secondary: Helsing, Anduril restraint.

Avoid: generic card grids, table-like capability lists, all-caps display headlines, dense horizontal rules, WordPress/Webflow/shadcn aesthetics, decorative gradients and rounded chrome.

## Typography

| Use | Font |
| --- | --- |
| Display / nav | **Space Grotesk** 500 |
| Body / articles | **Inter** 400 |
| Technical labels / buttons / figure meta | **IBM Plex Mono** 400 |

Headlines are sentence case. Uppercase is reserved for mono labels and CTAs.

## Imagery

- Hero: `/public/images/hero/terrain-intelligence-map.png`
- Research: `/public/images/editorial/mint-satellite-dish.png`
- Closing: `MintSignalField` — mint network animation (Tokenex-inspired, brand palette)
- Optional editorial still: `/public/images/editorial/stealth-drone-mountains.png`

Images carry figure annotations (`Fig. 01 / …`) and sit inside the editorial grid — not as decorative banners.

## Colour tokens

Defined in `src/app/globals.css`.

- Page ground: warm technical grey (`#ECEEEA`)
- Section graphite: `#171C1A` (mission, labs)
- Section mint: `#D5E6DC` (quantum foundation, closing)
- Primary: deep green, not neon

## Layout

- Content shell 1440px (1520px at ≥1536px), centred; thin side borders
- Header / footer chrome full-bleed; inner content aligned to shell
- Halden-inspired editorial grid (~70%), Swiss type hierarchy (~20%), Mathnetica mint imagery (~10%)
- Selective graphite / mint panels — not full-page empty colour blocks
- Square black/white buttons (invert in dark mode)
