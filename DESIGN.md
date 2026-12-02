---
name: Receitas da Vovó
description: The grandmother's recipe notebook as a modern little book you leaf through page by page.
colors:
  page: "#fefefc"
  desk: "#f3f2ef"
  sheet-edge: "#fbf7f1"
  sheet-edge-deep: "#f6f0e7"
  ink-text: "#2b2420"
  text-soft: "#6d625a"
  label-brown: "#6e4630"
  outline-brown: "#4a2a1a"
  field-cream: "#f7f1e9"
  field-edge: "#e6dbcd"
  hover-cream: "#f4ece1"
  pressed-cream: "#efe4d6"
  struck-gray: "#9a8f86"
  struck-dot: "#cbbfb1"
  danger: "#a3291d"
  ink-marrom: "#7b4a32"
  ink-cafe: "#5a3420"
  ink-avela: "#9c6232"
  ink-caramelo: "#b9681f"
  ink-ocre: "#b07a16"
  ink-laranja: "#cc681a"
  ink-telha: "#b8452a"
  ink-vermelho: "#c8323c"
  ink-rosa: "#d63a5a"
  ink-pink: "#d4487f"
  ink-vinho: "#8e2c55"
  ink-roxo: "#7a46b0"
  ink-azul: "#3d6aa8"
  ink-verde: "#4f8a37"
typography:
  display:
    fontFamily: "'Norican', 'Brush Script MT', cursive"
    fontSize: "min(calc(clamp(54px, 16vw, 96px) * var(--escala-titulo)), 19vw)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "0"
  headline:
    fontFamily: "'Norican', 'Brush Script MT', cursive"
    fontSize: "min(calc(clamp(54px, 16.5vw, 86px) * var(--escala-titulo)), 17.5vw, 6.4rem)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "0"
  title:
    fontFamily: "'Ubuntu Mono', ui-monospace, monospace"
    fontSize: "1.3rem"
    fontWeight: 700
    lineHeight: 1.45
    letterSpacing: "0"
  body:
    fontFamily: "'Ubuntu Mono', ui-monospace, monospace"
    fontSize: "1.12rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0"
  body-simple:
    fontFamily: "'Atkinson Hyperlegible', system-ui, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.01em"
  label:
    fontFamily: "'Ubuntu Mono', ui-monospace, monospace"
    fontSize: "1.05rem"
    fontWeight: 700
    lineHeight: 1.45
    letterSpacing: "0.12em"
  caption:
    fontFamily: "'Ubuntu Mono', ui-monospace, monospace"
    fontSize: "0.88rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0"
rounded:
  step: "2px"
  sheet: "6px 14px 14px 6px"
  row: "10px"
  card: "12px"
  field: "14px"
  panel: "22px"
  pill: "999px"
spacing:
  xs: "0.4rem"
  sm: "0.6rem"
  md: "1.2rem"
  lg: "1.6rem"
  xl: "2rem"
  page-x: "clamp(1.3rem, 6vw, 2.6rem)"
components:
  search-field:
    backgroundColor: "{colors.field-cream}"
    textColor: "{colors.ink-text}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "0 0.6rem 0 1rem"
    height: "3.5rem"
  search-field-focus:
    backgroundColor: "#ffffff"
  button-ink:
    backgroundColor: "{colors.ink-marrom}"
    textColor: "#fffaf3"
    rounded: "{rounded.pill}"
    padding: "0 1.6rem"
    height: "3.4rem"
  button-link:
    backgroundColor: "transparent"
    textColor: "{colors.label-brown}"
    padding: "0 0.6rem"
    height: "3.4rem"
  button-action:
    backgroundColor: "#ffffff"
    textColor: "{colors.label-brown}"
    rounded: "{rounded.pill}"
    padding: "0 1.1rem"
    height: "3rem"
  button-action-danger:
    textColor: "{colors.danger}"
  control-pill:
    backgroundColor: "#fffdf9"
    rounded: "{rounded.pill}"
    padding: "6px"
  control:
    backgroundColor: "transparent"
    textColor: "{colors.label-brown}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "53px"
  control-hover:
    backgroundColor: "{colors.hover-cream}"
  control-open:
    backgroundColor: "{colors.pressed-cream}"
  ingredient-row:
    textColor: "{colors.ink-text}"
    typography: "{typography.body}"
    rounded: "{rounded.row}"
    padding: "0.2rem 0.45rem"
    height: "2.3rem"
  ingredient-row-struck:
    textColor: "{colors.struck-gray}"
  credit-chip:
    rounded: "{rounded.pill}"
    padding: "0.25rem 0.9rem"
  text-field:
    backgroundColor: "{colors.field-cream}"
    textColor: "{colors.ink-text}"
    rounded: "{rounded.field}"
    padding: "0.75rem 0.9rem"
    height: "3.2rem"
  letter-panel:
    backgroundColor: "{colors.page}"
    rounded: "{rounded.panel}"
    padding: "18px 19px 13px"
    width: "min(400px, calc(100vw - 22px))"
---

# Design System: Receitas da Vovó

## Overview

**Creative North Star: "The Little Recipe Book"**

A modern little book of family recipes. Each screen is one clean warm-white page: a big glossy brush-lettered title in that recipe's own ink, a polished cartoon illustration redrawn from the granddaughter's drawings tucked behind the title, then neat monospaced text with round ink bullets. You leaf through it like a book, by dragging the page around its spine or tapping the arrows in a floating pill. The page is the whole world; chrome is limited to that one pill and the letter-size panel it opens.

The density is low and the type is large because the reader is a cook at the counter and a grandmother on her phone. Text size is a first-class control (eight steps, `--escala` 0.9 to 2.1) that scales everything, lettering included, and an alternate "easier to read" face swaps the body type without changing the world. Colour comes from the ink, not the surfaces: surfaces are warm white and cream, and each recipe brings one ink for its title, bullets, focus ring and tints.

The world refuses the 2013 skeuomorph (recycled paper texture, spiral binding, kraft bars, Coming Soon handwriting) and the recipe-app grid of photo cards. The book is suggested by geometry and shading (a spine gradient, a page stack, a page-turn shade), not by textures.

**Key Characteristics:**
- One warm-white page per screen, edge to edge on phones, a lifted sheet on a pale desk on wider screens.
- Norican lettering in one ink per recipe, with a vertical sheen, a dark under-edge and a soft shadow.
- Ubuntu Mono body and bold brown labels; Atkinson Hyperlegible as the opt-in reading face.
- Round ink dots for ingredients, small rounded ink squares for method steps.
- Hand-authored SVG illustrations: dark-brown outlines, flat fills, soft shading, white highlights, a ground shadow.
- A floating translucent pill holds all navigation; a 3D page turn is the signature motion.

## Colors

Warm white and cream surfaces carrying a family of fourteen saturated-but-warm recipe inks, with brown as the house ink.

### Primary
- **Chocolate Brown Ink** (`ink-marrom`): the house ink. Cover, índice and form lettering, the filled "folhear" button, and the default ink for new recipes. When a recipe sets its own ink, it replaces this value through `--tinta`.

### Secondary
- **The Recipe Inks** (`ink-cafe`, `ink-avela`, `ink-caramelo`, `ink-ocre`, `ink-laranja`, `ink-telha`, `ink-vermelho`, `ink-rosa`, `ink-pink`, `ink-vinho`, `ink-roxo`, `ink-azul`, `ink-verde`): the CORES map. Each recipe picks one `tinta` (title lettering, focus outline, selection, search highlight, credit chip tint, note tint) and one `ponto` (bullet and step-square colour, which may differ from the title ink). The índice shows each recipe's `ponto` as its dot. Category colours (bolos orange, sobremesas rosa, biscoitos brown, beliscar red, salgados green, novas purple) come from the same map.
- **Rainbow lettering**: one recipe sets `arcoiris`, cycling its title letters through five inks (`#d9443f`, `#3f9a3c`, `#d99a12`, `#7d47bf`, `#e57b25`). This is a per-recipe variant, not a general treatment.

### Neutral
- **Page White** (`page`): every page, the letter panel, and on phones the desk too.
- **Pale Desk** (`desk`): the surface under the book at 46rem and up. It reads as a near-neutral warm gray, not beige.
- **Sheet Edges** (`sheet-edge`, `sheet-edge-deep`): the two offset sheets behind the page that suggest the stack, desktop only.
- **Cocoa Text** (`ink-text`): all body text (15:1 on page).
- **Soft Cocoa** (`text-soft`): subtitles, page numbers, hints, placeholders, small credits (5.9:1).
- **Label Brown** (`label-brown`): section labels ("Ingredientes:", "Modo de fazer:"), control icons and text, action buttons, field labels.
- **Outline Brown** (`outline-brown`): illustration outlines, the carrot plate border, swatch and choice focus rings.
- **Field Cream / Field Edge** (`field-cream`, `field-edge`): resting fill and 1.5px border of the search pill and form fields; fields turn white on focus.
- **Hover / Pressed Cream** (`hover-cream`, `pressed-cream`): control and panel button hover, and the open state of the "letra" control.
- **Struck Gray / Struck Dot** (`struck-gray`, `struck-dot`): a ticked ingredient's text and shrunken bullet; `struck-dot` also draws the índice's dotted leaders.
- **Danger Red** (`danger`): "Tirar do livro" and form errors only.

### Named Rules
**The One Ink Rule.** A page has one title ink and one bullet ink, both from CORES, set on the page as `--tinta` and `--ponto`. Every accent on that page (focus ring, highlight, chip tint, field focus glow) is a `color-mix` of that ink; never introduce a second accent.

**The Ink Is Not a Surface Rule.** Inks colour lettering, dots, squares, rings and light tints (8 to 20% mixes). The only solid ink fill is the "folhear o livro" button. Surfaces stay white and cream.

## Typography

**Display Font:** Norican (with Brush Script MT, cursive)
**Body Font:** Ubuntu Mono (with ui-monospace, monospace)
**Reading alternative:** Atkinson Hyperlegible (with system-ui, sans-serif), switched in by the "mais fácil de ler" option

**Character:** A plump, glossy brush script for the one big title per page against a neat, even monospace that reads like careful hand-printing. The contrast is the whole hierarchy; there is no third family.

### Hierarchy
- **Display** (Norican 400, cover size in tokens, 0.98): "Receitas da Vovó" on the cover, centred. The índice (`clamp(52px, 15vw, 80px)`) and form (`clamp(44px, 13vw, 66px)`) titles are smaller steps of the same role.
- **Headline** (Norican 400, recipe size in tokens, 1.02): the recipe title, lowercase as written in the notebook, `max-width: 7.2em`, balanced wrap, shrunk by `--encolher` when the longest word exceeds eight characters.
- **Title** (Ubuntu Mono 700, 1.3rem): recipe section labels in Label Brown, first letter capitalised.
- **Body** (Ubuntu Mono 400, 1.12rem, 1.45): ingredients, steps, method paragraphs (max 60ch).
- **Label** (Ubuntu Mono 700, 1.05rem, 0.12em, uppercase): índice category headings only.
- **Caption** (Ubuntu Mono 400, 0.82 to 0.95rem): page numbers (0.1em tracking), hints, credits under índice entries, search result snippets.

### Named Rules
**The Scales-Together Rule.** All sizes are rem off `html { font-size: calc(100% * var(--escala)) }`; lettering follows through `--escala-titulo` (0.45 + 0.55 x escala) and is capped by a vw ceiling so the largest step still fits a phone. Never set text in fixed px inside the page. The pill and letter panel are the deliberate exception (17px), so the control to change size never moves.

**The Lettering Treatment Rule.** Norican is never flat-coloured: it is clipped to a vertical gradient of its ink (62% ink + white at the top, full ink at 42%, ink darkened at the bottom), with a 0.6px translucent white stroke, a 1.5px dark under-edge (ink mixed 55% with near-black) and a soft 6px/8px warm drop shadow. The user chose Norican with this finish; do not change the lettering face or finish without asking her. Use it for one title per page, never for body, labels or buttons.

## Layout

The book is a single column, `max-width: 38rem`, centred. The page scrolls internally (`overflow-y: auto`, contained overscroll) while the body never scrolls. Page padding is `1.6rem` top, `clamp(1.3rem, 6vw, 2.6rem)` right, and a slightly wider `clamp(1.6rem, 7vw, 3rem)` left to clear the spine shade.

Below 46rem the page is the screen: the desk takes the page colour, the sheet loses its radius and shadow, the stack sheets disappear, and top padding respects the safe area. At 46rem and up the sheet floats on the desk with `2rem` above and room for the pill below.

Recipe headers stack the illustration (right-aligned, `min(44%, 200px)`) over the title with negative margins so the drawing tucks behind the first line of lettering. Lists use a two-column grid (`0.6rem` marker, text) with a `0.65rem` gap and baseline alignment. The índice uses name, dotted leader, page number on a four-column grid. Vertical rhythm steps through 0.4 / 0.6 / 1.2 / 1.6 / 2rem; section labels sit `1.5rem` above their list. Every tappable row is at least 2.3rem tall and every button at least 3rem.

## Elevation & Depth

Depth is soft, warm and ambient, always tinted with Outline Brown (`rgb(74 42 26 / a)`), never neutral black and never a hard offset. It exists to make the book read as a physical object: a lifted sheet, a page stack, a spine, a turning leaf. On phones the page itself is flat; only the pill and the panel float.

### Shadow Vocabulary
- **Sheet lift** (`0 1px 2px rgb(74 42 26 / .06), 0 10px 30px -12px rgb(74 42 26 / .22)`): the page on the desk, 46rem and up.
- **Pill float** (`0 1px 2px rgb(74 42 26 / .08), 0 10px 28px -10px rgb(74 42 26 / .35)`, softened to `0 6px 20px -8px` on phones): the control pill, over a 92% page-white fill with 12px backdrop blur.
- **Panel float** (`0 2px 4px rgb(74 42 26 / .08), 0 22px 44px -14px rgb(74 42 26 / .45)`): the letter-size panel.
- **Spine shade** (26px `linear-gradient(90deg, rgb(74 42 26 / .09), transparent)`): the left edge of every page, on all sizes.
- **Turn shade** (`rgb(40 22 12)` gradient, 0 to .35 on the turning leaf, .28 to 0 on the page beneath, driven by `--dobra` / `--sombra`): only during a page turn.
- **Ink button glow** (`0 6px 16px -6px` ink at 70%): the filled ink button.
- **Photo lift** (`0 8px 24px -10px rgb(74 42 26 / .35)`): notebook photos.

### Named Rules
**The Book-Object Rule.** Shadows describe the book (sheet, stack, spine, turn) and the two floating controls. Content inside a page does not get shadows; recipe content stays flat on the page.

## Shapes

Round and soft. Pills (`999px`) for every control, the search field, action buttons and credit chips; circles for bullets, the clear button, size buttons and colour swatches. Cards and fields are gently rounded (`12px` to `14px`), the panel more so (`22px`). The page has a book silhouette: tight at the spine, rounder at the fore-edge (`6px 14px 14px 6px`). The single deliberately square-ish mark is the method step marker (`0.6rem`, `2px` radius), which keeps steps distinct from round ingredient dots. Borders are thin (1.5px) and warm; dashed only for the "Escrever receita nova" invitation, dotted only for índice leaders.

## Components

### Buttons
Soft, warm and quiet; brown text on white or cream, almost never a solid fill.
- **Shape:** full pill (999px), 3rem minimum height.
- **Ink button** (`button-ink`): solid page ink, cream text, bold, soft ink glow, scales to .97 on press. Used to start leafing.
- **Link button** (`button-link`): on the cover the ink button is demoted to bold Label Brown text with a 1.5px underline at 0.3em offset and a trailing arrow.
- **Action** (`button-action`): white fill, 1.5px `#e3d8ca` border, Label Brown bold 0.95rem with a 1.2rem stroke icon; hover `#faf5ee`. Danger variant changes only the text colour.
- **Focus:** global 2.5px outline in the page ink, 3px offset, 8px radius.

### Inputs / Fields
- **Search pill** (`search-field`): 3.5rem pill in Field Cream with a Field Edge border, a Label Brown search icon, 1.15rem input text and a round clear button. On focus it turns white, the border mixes 55% ink, and a 4px ring of 14% ink appears.
- **Form fields** (`text-field`): same fill, border and focus treatment at 14px radius; textareas start at 9rem and resize vertically.
- **Ink swatches:** 2.6rem circles in each CORES ink with an inset bottom shade; checked adds a page-white gap and a 2.5px Outline Brown ring.
- **Drawing choices:** square tiles at 14px radius; checked gets an ink border and an 8% ink tint.

### Navigation
- **Control pill** (`control-pill`): fixed, centred 11px above the bottom safe area; previous arrow, "início" with a book icon, "letra" with an Aa icon, next arrow. 53px controls, Label Brown bold 17px Ubuntu Mono, 24px (21px for labelled) 2.2-stroke round-cap icons. Hover Hover Cream, open Pressed Cream, disabled at 30% opacity.
- **Letter panel** (`letter-panel`): rises above the pill (`sobe`, 0.35s). Round 58px A- / A+ buttons around a live sample line ("2 xícaras de açúcar"), two radio tiles for "do livro" and "mais fácil de ler", and a "Pronto" text pill.
- **Índice:** entries are rows of ink dot, name, dotted leader and page number, with credit as a caption below; hover and focus turn the name to the ink.

### Ingredient Row (signature)
A full-width button per ingredient: ink dot plus text. Hover and press tint the row 7% / 14% with the bullet ink. Tapping strikes it: a 2px line draws across left to right over 0.35s, the text fades to Struck Gray and the dot shrinks to 55% in Struck Dot. A one-time hint ("Toque no ingrediente para riscar...") shows above the first list, and one ingredient demonstrates the strike once, then the hint collapses.

### Page Turn (signature)
The page rotates around the spine (`rotateY` to -100deg, origin left, `perspective: 2200px`), following the finger when dragged, with ease-out-cubic tweening over 620ms scaled by remaining distance (minimum 160ms). The turning leaf darkens toward its fore-edge and the page beneath darkens at the spine, both fading with progress. Arrows and keys run the same animation; reduced motion removes it.

### Illustrations
Hand-authored inline SVG on a 160-wide box, shared classes: outline (3px Outline Brown, round joins), detail line (2.4px), soft shading (`#2b1408` at 12%), white highlight strokes (3.2px at 60%), and a flat ground ellipse (`#4a2a1a` at 9%). Fills are flat warm food colours. Characters get small faces and pink cheeks. They sit tilted slightly (±5 to 6deg) on the cover and behind the title on recipes, and at 3.2rem in search results.

### Credit Chip and Note
- **Credit chip** (`credit-chip`): "da Isabel" in a pill tinted 12% ink, text 80% ink darkened, bold 0.95rem.
- **Note:** an inline block at 12px radius, 10% ink tint, bold.

### Carrot Plate (one recipe)
The Bolo de Cenoura ingredients sit on an orange board (`linear-gradient(170deg, #fbb468, #f39a45 60%, #ec8a35)`, 2.5px Outline Brown border, 14px radius) with drawn frosting and legs, and cream dots ringed in brown, as the granddaughter drew it. It is specific to that recipe.

## Do's and Don'ts

### Do:
- **Do** give every recipe exactly one `tinta` and one `ponto` from CORES, and derive all page accents from them with `color-mix`.
- **Do** set one Norican title per page with the gradient sheen, the 1.5px dark under-edge and the soft drop shadow; keep everything else in the body face.
- **Do** use round ink dots for ingredients and 2px-radius ink squares for method steps.
- **Do** size everything in rem so the eight `--escala` steps reflow the whole page, and test at the largest step (2.1).
- **Do** draw new illustrations with the shared outline, line, shade, highlight and ground classes on the 160-wide box.
- **Do** keep shadows warm (`rgb(74 42 26 / a)`), soft and reserved for the book object and floating controls.
- **Do** keep controls in the floating pill with 53px targets and fixed 17px type.

### Don't:
- **Don't** bring back the old skeuomorph: no paper texture, spiral binding, kraft bars or Coming Soon handwriting.
- **Don't** lay recipes out as a grid of photo cards; one recipe is one page.
- **Don't** fill surfaces with ink; cream and white carry the page, ink carries the marks.
- **Don't** add an accent beyond the page's `tinta` and `ponto`, or use neutral-black or hard offset shadows.
- **Don't** use Norican for labels, buttons or running text.
- **Don't** block browser zoom or set page text in px.

### Recipe giver scene

When a recipe's credit matches an entry in `PESSOAS` (js/receitas.js), the header shows that person's transparent illustration (`img/pessoas/<nome>.webp`) standing at full illustration scale beside the recipe's food illustration, both on one shared soft ground shadow (`.ilus-topo.cena`, about 70% of the column, max 280px, 4:3). The search result thumbnail pairs the same two images (`.miniatura-dupla`). Never crop the person into a round avatar; the user rejected that.

### Cover logo lockup

The cover title is a logo lockup: "Receitas" on the first line (slightly indented), "da Vovó" pushed left on the second, and the granddaughter-and-grandmother illustration (`img/pessoas/vovo.webp`, about 27vh, 170–240px tall) standing right against the lettering on the right, its top reaching the "Receitas" line. Lettering and illustration touch but do not overlap. At the three largest text sizes the illustration drops below the title, still on the right.
