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
  building-sign:
    backgroundColor: "{colors.teal}"
    textColor: "{colors.buttercream}"
    rounded: "{rounded.slip}"
    padding: "6px 12px"
---

# Design System: SantaElf

<!-- impeccable:design-map -->
Name: SantaElf
Colors: primary: oxblood #430c15; secondary: teal #145851; tertiary: persimmon #c45a39; neutral: walnut #60371e; primary: oxblood-deep #2c0810; primary: oxblood-soft #5c1a24 (+21 more in the sidecar)
Fonts: Barlow Condensed (display, headline, title); Atkinson Hyperlegible Next (body, label); Shantell Sans (hand)
Spacing: gutter-phone 16px, gutter-desktop 32px, panel 20px, panel-lg 28px, field-gap 6px, form-max 36rem, page-max 48rem, wide-max 72rem
Radius: slip 0.375rem, panel 0.5rem, tile 0.75rem, sheet 1.25rem, pill 9999px
North Star: "North Pole Post"
Rules:
- The Lamplight Rule. Brass is light, never text on paper.
- The Persimmon Is Paint Rule. Persimmon lives in the art and the home step numerals.
- The One Wine Action Rule. Each area has one main action in the wine pill (the `festive` variant, painted the same as `primary`: Draw names, Send letter, Create group).
- The Hand Is For Names Rule. Shantell Sans sets a person's or group's name on paper and nothing else: never a heading, button or paragraph.
- The Short Sign Rule. Barlow Condensed sets short titles and signage only.
- (+1 more)
Elevation:
- Paper: 0 3px 0 #d6c4a5, 0 10px 22px -14px rgb(96 55 30 / 0.45)
- Lifted: 0 4px 0 #d6c4a5, 0 22px 40px -18px rgb(48 28 34 / 0.55)
- Wine button: 0 2px 0 var(--color-oxblood-deep), 0 8px 16px -10px rgb(48 28 34 / 0.6)
- Cream button: 0 2px 0 #d9c49b, 0 10px 20px -12px rgb(0 0 0 / 0.6)
- Sign: 0 3px 0 var(--color-walnut)
- Cubby: inset 0 6px 10px rgb(0 0 0 / 0.35)
Don't:
- Don't ship a painting with baked-in text or controls, or a flattened concept image as the hero.
- Don't set brass or persimmon as text on paper.
- Don't use persimmon for buttons or links; it is paint.
- Don't set Shantell Sans on anything but a written name.
- Don't use translucent, blurred or glass panels over art.
- Don't use black or sideways hard-offset shadows; depth is a tonal ledge directly below plus a soft walnut shadow.
- Don't put a recipient's name in markup, labels, props or art before the authorized reveal, and never animate real name pairings.
- Don't let an animation create, submit or redraw anything.
- Don't add new values from the retired village palette (`#172d38`, `#b52f46`, `#ffd166`, `#2e7a5c`).
Map: src/server/email/templates/layout.tsx
Full: .impeccable/design-full.md (read a section when you need its detail)
