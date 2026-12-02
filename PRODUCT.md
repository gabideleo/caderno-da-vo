# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JS, no build step, no dependencies. Installable PWA (manifest + service worker, works offline). Hosted on GitHub Pages (HTTPS). Confirmed by the user.

## Users

The user's family. Each person installs the app on their own phone and uses it in the kitchen to find and follow the grandmother's recipes. The granddaughter (the user) is the keeper of the notebook and the one who hand-redrew some pages.

## Product Purpose

A digital copy of the grandmother's handwritten recipe notebook. The main job is finding a recipe (by name or ingredient) and reading it while cooking. Adding new recipes exists but is secondary.

Success: it feels like the notebook itself, scanned, not like a recipe app.

## Positioning

These are the family's own recipes, in the notebook's own form. It is not a recipe catalog. The page you read should look like the one the granddaughter drew by hand.

## Operating Context

The kitchen, a phone propped on the counter, hands often busy or floury, daylight or kitchen light. Recipes are short and written informally ("1 lata", "colher de sopa", "pó royal"). Some recipes credit the person they came from (Isabel, Rose, Roseli, Neuzinha, Tati, Juliana, Dona Marynelle).

## Capabilities and Constraints

- 28 recipes from the notebook ship built into the app.
- Search by recipe name and by ingredient, accent-insensitive.
- New recipes are saved only on the device that added them (localStorage). There is no sync, no login, and no server.
- Works offline once installed.
- The Bavarouse de Laranja has no method in the notebook. It ships with ingredients only, by the user's decision.
- The method of the Bolo de Leite Fervendo was illegible in the photo; the user dictated it.

## Brand Commitments

- Binding visual constraint from the user: keep the look of her hand-drawn redesign (coloured brush lettering with a dark shadow line, coloured bullet dots, small coloured squares before section labels, neat hand-printed body text, coloured-pencil doodles with black outline) and apply it to every recipe, including the ones that exist only in ballpoint. It should look like she simply scanned the pages.
- Recipe text stays faithful to the notebook: wording, quantities, and credits.

## Evidence on Hand

- Photos of the notebook pages (grandmother's ballpoint originals and the granddaughter's four redrawn pages: Bolo de Cenoura, Bolo de Chocolate, Bolo Dona Marynelle, Cookies "by Gabi") plus the hand-lettered "receitas doces" cover.
- No other content exists; do not invent recipes, ratings, or authors.

## Product Principles

1. The notebook first: every screen should read as a page of it.
2. Finding beats browsing: search is always one tap away.
3. Faithful to the paper: never "improve" the family's wording or quantities.
4. Usable in the kitchen: large, legible text; nothing that needs precise taps.
5. Adding recipes is secondary.

## Accessibility & Inclusion

The grandmother herself reads it on her phone. This is a hard requirement from the user: the text size must be adjustable from inside the app (a control that is always within reach, with the choice remembered on the device), and it must stay large and high-contrast despite the handwritten style. The layout has to reflow cleanly at the largest size, and browser zoom must never be blocked.
