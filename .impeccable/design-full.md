---
name: SantaElf
description: Free, accountless Secret Santa for groups of 3–20, run from a cosy paper post office by Santa and one elf.
colors:
  oxblood: "#430c15"
  oxblood-deep: "#2c0810"
  oxblood-soft: "#5c1a24"
  persimmon: "#c45a39"
  persimmon-light: "#df7950"
  persimmon-dark: "#a7462f"
  buttercream: "#fff0cc"
  teal: "#145851"
  teal-deep: "#0e403b"
  teal-wash: "#e3eddd"
  brass: "#eebc65"
  brass-deep: "#b98431"
  gold-200: "#f8e2b5"
  walnut: "#60371e"
  ink: "#301c22"
  ink-soft: "#5a3e40"
  ink-500: "#6e5355"
  cherry: "#962e40"
  cherry-wash: "#f8e1e4"
  parchment: "#f5e8cc"
  cream-50: "#fff6df"
  cream-100: "#f9ecd0"
  cream-300: "#e6cd9e"
  field-paper: "#fffdf5"
  paper-line: "#cbb690"
  line: "#e3d2ad"
  line-strong: "#8c776b"
typography:
  display:
    fontFamily: "Barlow Condensed, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3.5rem, 8vw, 5.5rem)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "0em"
  headline:
    fontFamily: "Barlow Condensed, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "0em"
  title:
    fontFamily: "Barlow Condensed, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.6rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0em"
  body:
    fontFamily: "Atkinson Hyperlegible Next, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Atkinson Hyperlegible Next, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 700
    lineHeight: 1.4
  hand:
    fontFamily: "Shantell Sans, Comic Sans MS, ui-rounded, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.3
rounded:
  slip: "0.375rem"
  panel: "0.5rem"
  tile: "0.75rem"
  sheet: "1.25rem"
  pill: "9999px"
spacing:
  gutter-phone: "16px"
  gutter-desktop: "32px"
  panel: "20px"
  panel-lg: "28px"
  field-gap: "6px"
  form-max: "36rem"
  page-max: "48rem"
  wide-max: "72rem"
components:
  button-primary:
    backgroundColor: "{colors.oxblood}"
    textColor: "{colors.buttercream}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.oxblood-soft}"
    textColor: "{colors.buttercream}"
  button-light:
    backgroundColor: "{colors.buttercream}"
    textColor: "{colors.oxblood}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-light-hover:
    backgroundColor: "{colors.cream-50}"
    textColor: "{colors.oxblood}"
  button-secondary:
    backgroundColor: "{colors.cream-50}"
    textColor: "{colors.teal}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-secondary-hover:
    backgroundColor: "{colors.cream-100}"
    textColor: "{colors.teal}"
  button-ghost:
    textColor: "{colors.teal}"
    rounded: "{rounded.panel}"
    padding: "0 8px"
    height: "44px"
  button-danger:
    backgroundColor: "{colors.cream-50}"
    textColor: "{colors.cherry}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-danger-hover:
    backgroundColor: "{colors.cherry-wash}"
    textColor: "{colors.cherry}"
  input:
    backgroundColor: "{colors.field-paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.slip}"
    padding: "12px 16px"
    height: "48px"
  card-paper:
    backgroundColor: "{colors.cream-50}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "{spacing.panel}"
  card-felt:
    backgroundColor: "{colors.teal}"
    textColor: "{colors.buttercream}"
    rounded: "{rounded.panel}"
    padding: "{spacing.panel}"
  badge-neutral:
    backgroundColor: "{colors.cream-50}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "2px 10px"
  badge-green:
    backgroundColor: "{colors.teal-wash}"
    textColor: "{colors.teal-deep}"
    rounded: "{rounded.pill}"
    padding: "2px 10px"
  badge-red:
    backgroundColor: "{colors.cherry-wash}"
    textColor: "{colors.cherry}"
    rounded: "{rounded.pill}"
    padding: "2px 10px"
  site-header:
    backgroundColor: "{colors.teal}"
    textColor: "{colors.buttercream}"
    padding: "8px 16px"
---

# Design System: SantaElf

## Overview

**Creative North Star: "North Pole Post"**

SantaElf is a cosy paper post office run by Santa and one elf. Everything sits on buttercream and cream paper under a teal masthead: flat paper-theatre cutouts of Santa, the elf, the stamper and the sealed envelope, oxblood headings, petrol-teal ink. The editable [desktop and mobile designs](https://www.figma.com/design/i48UFCtzrDzR4dg4GxNJB9) guide the landing, setup and sealed-envelope screens. One fixed light theme.

The home page opens on buttercream: the headline and Start a group on the left, Santa beside the elf wrapping a gift against a round `cream-300` backdrop on the right, and a quiet "Got an invite?" line under the button that sends invited people to `/recover` instead of making them organizers. "How it works" shows steps 1 to 3 as a list, each with its own cutout (pencil, stamper and envelope, waving elf), and sets step 4, "Let the elves draw", apart as the page's peak: an oxblood panel with the open envelope and the second Start a group in the light pill. Privacy rules sit on one cream paper sheet over parchment. The page closes with a sealed envelope and private-link recovery (a secondary pill) on teal-wash. Start a group links open `/new` directly.

The supplied cutouts are decorative. Give them explicit dimensions and empty alt text. Keep headings, controls, status and participant data in HTML.

Motion is a few replayable paper beats (the elf ties the bow, the stamper seals an envelope, the envelope opens, the pencil confirms a wishlist save), each with a static end state under reduced motion and no product state that depends on an animation finishing. Use the stamper for organizing, the sealed envelope for correspondence and the elf for wishlists.

**Key Characteristics:**
- Buttercream and cream paper, teal masthead, oxblood headings and wine actions, petrol-teal ink, brass light and focus.
- Supplied paper cutouts as decoration; all text and controls in HTML.
- Barlow Condensed signs and titles, Atkinson Hyperlegible Next for everything you read or operate, Shantell Sans handwriting only where a person's name is written.
- Pill buttons with a pressed-flat contact edge; paper panels with a tonal ledge and walnut shadow.
- Signature motion on deliberate actions only; reduced motion and direct links always land at the result.

## Colors

A warm, low-key palette of wine, cream and petrol teal, with brass as the only light source and persimmon kept as a painted material.

### Primary
- **Oxblood** (`oxblood`): headings on cream, the fill of the main action, the home page's step-4 draw panel. Deep (`oxblood-deep`) is the pressed edge under buttons; Soft (`oxblood-soft`) is the button hover.
- **Buttercream** (`buttercream`): the home hero and postal banners, type on oxblood and teal, the light pill on oxblood, and invitation paper.

### Secondary
- **Petrol Teal** (`teal`): the site header and the 6px rule under hero and banners, links and ghost actions on cream, the focus ring on light grounds, completed stepper steps, and the one felt panel a screen may carry. Deep (`teal-deep`) is the footer, success text, the privacy heading; Wash (`teal-wash`) is the info and success alert fill.
- **Brass** (`brass`): lamplight. The focus ring on dark grounds, the current-page underline in participant navigation. `gold-200` is the warning fill and the text selection colour. `brass-deep` is the darker metal.

### Tertiary
- **Persimmon** (`persimmon`, light `persimmon-light`, dark `persimmon-dark`): a painted material in the cutouts; `persimmon-dark` numbers "how it works" steps 1 to 3 on the home page (step 4 is brass on oxblood). It is never a button, link or UI accent.
- **Cherry** (`cherry`): errors, destructive outlines, and the wax seal on the envelope. `cherry-wash` is the error fill. Status always pairs cherry with text and an icon.

### Neutral
- **Letter Ink** (`ink`): primary text on paper. `ink-soft` for secondary prose, `ink-500` for hints, placeholders and to-do steps.
- **Parchment** (`parchment`): the page background behind panels.
- **Cream Paper** (`cream-50`): every reading panel, card, secondary and danger button. `cream-100` for hover fills and the participant nav strip. `field-paper` is the near-white inside of inputs.
- **Backdrop disc** (`cream-300`): the round paper backdrop behind Santa and the elf in the home hero.
- **Paper Line** (`paper-line`): panel borders and stepper connectors. `line` is a soft divider; `line-strong` the input border.
- **Walnut** (`walnut`): painted shelves and edges, envelope linework.

Legacy token names are kept as aliases so older markup paints into the same world: `pine-*` is teal, `cream-*` is paper, `berry-*` is cherry, `gold-*` is brass, `ink-900`, `ink-700` and `ink-500` are letter ink; the village names `sky`, `snow`, `paper`, `evergreen`, `golden`, `timber`, `midnight` map to parchment, paper, teal, brass, walnut and ink. Watch two: `cranberry` is oxblood, but `cranberry-deep` is cherry. New markup uses the workshop names.

Measured contrast (WCAG 2.1): buttercream on oxblood 14.3:1; ink on paper 14.8:1; ink-soft on paper 8.9:1; ink-500 on paper 6.4:1 and on parchment 5.7:1; teal on paper 7.7:1; cherry on paper 7.1:1; paper on teal 7.7:1; brass on oxblood 9.2:1.

### Named Rules
**The Lamplight Rule.** Brass is light, never text on paper. It appears as focus on dark grounds, small glints and the current-page underline. Persimmon is never text on paper either.

**The Persimmon Is Paint Rule.** Persimmon lives in the art and the home step numerals. Calls to action are oxblood, or buttercream on oxblood, never persimmon.

**The One Wine Action Rule.** Each area has one main action in the wine pill (the `festive` variant, painted the same as `primary`: Draw names, Send letter, Create group). Everything else is a cream secondary pill or a teal text action.

## Typography

**Display Font:** Barlow Condensed 700 (600 loaded), with ui-sans-serif fallback
**Body Font:** Atkinson Hyperlegible Next 400/700, with ui-sans-serif fallback
**Hand Font:** Shantell Sans 600, with Comic Sans MS / ui-rounded fallback

**Character:** A narrow, upright workshop-sign face for short titles against a typeface built for low-vision legibility, so the warmth lives in the headings and nothing the user has to read or operate is decorative. Shantell's handwriting appears only where a name is written by hand.

### Hierarchy
- **Display** (700, `clamp(3.5rem, 8vw, 5.5rem)`, line-height 0.92, balanced): the home headline "Secret Santa starts here." Below 640px `clamp(2.75rem, 13vw, 3.5rem)`, line-height 0.95.
- **Lede** (400, 18px, 20px from 640px, teal): the one-sentence pitch under the home headline.
- **Headline** (700, `clamp(2.25rem, 5vw, 3.25rem)` up to `clamp(2.5rem, 6vw, 4.5rem)` for room titles, line-height 0.95): section and room titles, postal banner headings, status-page headings (`clamp(2.25rem, 7vw, 3rem)`).
- **Title** (700, 1.6–1.9rem, line-height 1.25): card headers, oxblood on cream.
- **Body** (400, 16–18px, line-height 1.5, `text-wrap: pretty`): all prose, inside panels capped near 40–65ch.
- **Label** (700, 15px): field labels, nav links, button text (buttons 14/16/18px by size).
- **Hand** (600, ~18px+): the invitation's group name, the revealed recipient name in the envelope, the giver's alias in the mailroom, the join welcome.

### Named Rules
**The Hand Is For Names Rule.** Shantell Sans sets a person's or group's name on paper and nothing else: never a heading, button or paragraph.

**The Short Sign Rule.** Barlow Condensed sets short titles and signage only. Body copy, labels, fields and buttons are Atkinson.

## Layout

Mobile first, checked at 375, 768, 1024 and 1440 px. Gutters are 16px on phones and 32px from 640px up. Page widths: forms 36rem, app screens 48rem, organizer dashboard and chrome 72rem. Panels pad 20px, 28px from 640px. Fields stack label, hint, control and error with 6px gaps; forms cap at 560px.

Rooms compose in one of three ways:
- **Postal banner.** A cream heading with supplied artwork and a teal bottom border.
- **Participant home.** A list of labeled destinations works at all viewport sizes.

Depth is lamplight on paper: a hybrid of tonal grounds (oxblood outside, parchment under cream panels) and a small set of warm shadows that read as paper thickness on wood. Every shadow is a short zero-blur tonal ledge directly below (no sideways offset, never black) plus a soft, diffuse walnut or ink shadow.

### Shadow Vocabulary
- **Paper** (`box-shadow: 0 3px 0 #d6c4a5, 0 10px 22px -14px rgb(96 55 30 / 0.45)`): every resting reading panel, card, slip and the village paper.
- **Lifted** (`box-shadow: 0 4px 0 #d6c4a5, 0 22px 40px -18px rgb(48 28 34 / 0.55)`): the single panel on a status page and dialogs.
- **Wine button** (`box-shadow: 0 2px 0 var(--color-oxblood-deep), 0 8px 16px -10px rgb(48 28 34 / 0.6)`): primary and festive buttons; flattens to none when pressed.
- **Cream button** (`box-shadow: 0 2px 0 #d9c49b, 0 10px 20px -12px rgb(0 0 0 / 0.6)`): the light button on oxblood.

### Named Rules
**The Paper On Wood Rule.** Panels are opaque cream with a paper-line border and the Paper shadow. Never glass, blur or translucent panels over art; text never sits directly on a painting without the oxblood scrim.

## Shapes

Soft but crafted. Buttons, badges and stepper tokens are full pills. Reading panels and cards round gently (`panel`, 0.5rem); slips, fields and signs a little less (`slip`, 0.375rem); selectable tiles, checkbox rows and mail cubbies a little more (`tile`, 0.75rem). Dialogs are bottom sheets on phones and centred panels from 640px, rounded `sheet` (1.25rem). Paper objects (invitation, door panel) keep near-square corners (2–4px) because they are cut sheets and boards. The invitation is tilted −1° and carries a thin cherry/buttercream/teal airmail stripe along its top edge. Lucide icons only, at 1.1em inside buttons, always beside a text label.

## Components

### Buttons
Tactile pills that press flat.
- **Shape:** full pill; heights 44px (sm), 48px (md, default), 56px (lg); padding 16/24/32px.
- **Primary / Festive:** oxblood fill, buttercream bold label, Wine button shadow. Festive is the same paint, used for the one main action of an area.
- **Light:** buttercream on oxblood or teal: Start a group in the home draw panel, the draw result link on teal.
- **Secondary:** cream-50 fill, 2px paper-line border, teal label; hover turns the border teal.
- **Ghost:** teal underlined text (2px decoration, 4px offset), min-height 44px, for secondary actions.
- **Danger:** cream with a 2px cherry outline and cherry label; always confirmed in an AlertDialog and kept apart from other actions.
- **States:** hover lifts 1px over 200ms on `--ease-workshop`; active drops back in 75ms and removes the shadow; disabled at 55% opacity; `loading` shows a spinner before the label and sets `aria-busy`.

### Chips (Badges)
- **Style:** pill, 1px border, 12px bold text, tones neutral (cream/ink), green (teal-wash/teal-deep), red (cherry-wash/cherry), gold (gold-200/ink). Text is always ≥4.5:1 on its fill.

### Cards / Containers
- **Corner Style:** 0.5rem.
- **Background:** cream-50 with a paper-line border; `plain` drops the shadow for dense lists; `felt` is a teal panel with buttercream text, at most one per screen.
- **Shadow Strategy:** Paper (see Elevation).
- **Internal Padding:** 20px, 28px from 640px.
- Cards never nest; use dividers inside.

### Inputs / Fields
- **Style:** near-white field paper, 1px line-strong border, 0.375rem radius, 12×16px padding, min-height 48px; textareas 112px+. Selects carry an inline ink chevron.
- **Focus:** border turns teal plus the global 3px teal outline at 2px offset.
- **Error / Disabled:** `aria-invalid` turns the border cherry over a cherry-wash tint, with a bold cherry message (`role="alert"`) linked by `aria-describedby`; disabled fields go cream-100 with ink-500 text.
- **CopyField:** a read-only monospace value with an inline wine Copy button. "Copied" and a teal-wash fill appear the moment the clipboard resolves; a static check confirms the copy. If the clipboard fails, the value is focused and selected with plain manual-copy instructions.

- **Checkboxes:** native inputs with `accent-teal` (approved in place of Radix Checkbox): the label is bound with `for`, so the whole label toggles; the description is linked by `aria-describedby`; keyboard focus shows the global 3px teal outline.

### Transactional Email
One shared layout (`src/server/email/templates/layout.tsx`), inline styles only and no images, so it reads the same with images off: parchment page, buttercream `#FFF0CC` paper with a paper-line border, an oxblood bar with a persimmon rule and the SantaElf wordmark in text, oxblood Barlow Condensed headings, ink `#301C22` body text, an oxblood pill button with buttercream text, a pasteable fallback link under every button, and the cherry "please don't forward" warning on emails that carry a private link. Plain-text versions are generated from the same markup. Assignment notifications never contain a name.

### Navigation
- **Site header:** teal bar, buttercream logo, "Recover link" as an underlined buttercream link with a brass underline. Skip link to `#main` on every page (oxblood with brass border when focused).
- **Participant header:** teal "Private page" bar, then a cream-100 strip of role-scoped place links: teal underlined links, the current page oxblood with a 3px brass bar underneath.
- **Footer:** teal-deep, buttercream text, Home (except on the home page) and Recover link.
- **Stepper:** numbered 32px pill tokens joined by lines; current is oxblood, done is teal with a check, to-do is cream with ink-500. On phones it reads "Step n of m: label".
- **Back:** a doorstep memory writes the scroll position into history before same-origin navigation and restores it on Back, so returning from a room lands on the same link.

### Focus
Global: 3px teal outline, 2px offset. On dark grounds (`.on-dark`, oxblood, teal) the ring turns brass. Programmatic focus targets (`tabindex="-1"` headings) show no ring.

### Dialogs
Radix Dialog for small tasks (title, description, close, focus return). Destructive confirmations use Radix AlertDialog with Title, Description, Cancel and Action; initial focus goes to Cancel, and cancelling returns focus to the opener.

### Group setup

Both **Start a group** links navigate directly to `/new`. The form and invitation are available immediately. The invitation mirrors the group name as it is typed.

### Invitation and participant navigation

The setup preview mirrors the group name on a static cream card. On participant home, each exchange destination has a supplied postal illustration and a text label. Only available destinations are links.

### Paper Cutout Actions (signature)
Two replayable buttons swap supplied cutout poses on discrete beats (ready 0–180ms, action to 620ms, then settled, `step-end`): "Tie the bow" in the home hero (elf ready, pull, seated) and "Stamp the envelope" in the setup banner (stamper over the envelope, press, stamped). The visible label is HTML text under the art; an sr-only `role="status"` line is re-keyed on every play so screen readers announce replays. Reduced motion shows the settled pose at once. Neither ever creates or submits anything. On phones the setup banner keeps the stamp in an 8.5rem column beside the heading so the first form field stays in the first screen.

### Envelope

“Open my envelope” requests the participant’s assignment. The closed illustration changes to the open envelope with a letter once the server succeeds. The opened letter receives focus and can be replayed locally. Skip and reduced motion show the result immediately once available. An error returns focus to the open button.

### Mailroom

Two labeled tabs select the recipient or Santa conversation. Each thread keeps its own draft, sending state, error and confirmation. A stamped envelope appears on a successfully sent letter.

### Motion

Group creation and navigation open directly. The bow, stamp and letter are user-triggered. The wishlist pencil confirms a successful save. Each has a static reduced-motion state.

## Do's and Don'ts

### Do:
- **Do** keep every heading, link, field, status and button in HTML; paintings are `alt=""` decoration with explicit dimensions.
- **Do** give every control a 44px minimum target; buttons default to 48px.
- **Do** keep one wine action per area and make the rest cream secondary pills or teal text actions.
- **Do** confirm only after the server succeeds: the postmark, Saved, and the revealed name follow the response, never an animation callback.
- **Do** give every signature motion a skip or a static fallback, and open direct links, reloads, Back and reduced motion at the result.
- **Do** run segmented WAAPI keyframes on `linear` timing with per-keyframe easing.
- **Do** use the workshop token names (`oxblood`, `teal`, `cream-50`, `cherry`) in new markup.

### Don't:
- **Don't** ship a painting with baked-in text or controls, or a flattened concept image as the hero.
- **Don't** set brass or persimmon as text on paper.
- **Don't** use persimmon for buttons or links; it is paint.
- **Don't** set Shantell Sans on anything but a written name.
- **Don't** use translucent, blurred or glass panels over art.
- **Don't** use black or sideways hard-offset shadows; depth is a tonal ledge directly below plus a soft walnut shadow.
- **Don't** put a recipient's name in markup, labels, props or art before the authorized reveal, and never animate real name pairings.
- **Don't** let an animation create, submit or redraw anything.
- **Don't** add new values from the retired village palette (`#172d38`, `#b52f46`, `#ffd166`, `#2e7a5c`).
