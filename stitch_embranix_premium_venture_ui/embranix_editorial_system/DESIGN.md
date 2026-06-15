---
name: Embranix Editorial System
colors:
  surface: '#fdf8f8'
  surface-dim: '#ddd9d8'
  surface-bright: '#fdf8f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f7f2f2'
  surface-container: '#f1edec'
  surface-container-high: '#ece7e7'
  surface-container-highest: '#e6e1e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#4c4546'
  inverse-surface: '#313030'
  inverse-on-surface: '#f4f0ef'
  outline: '#7e7576'
  outline-variant: '#cfc4c5'
  surface-tint: '#5e5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1b1b1b'
  on-primary-container: '#848484'
  inverse-primary: '#c6c6c6'
  secondary: '#755b00'
  on-secondary: '#ffffff'
  secondary-container: '#fed979'
  on-secondary-container: '#785d03'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1b1b1b'
  on-tertiary-container: '#848484'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c6'
  on-primary-fixed: '#1b1b1b'
  on-primary-fixed-variant: '#474747'
  secondary-fixed: '#ffdf90'
  secondary-fixed-dim: '#e6c366'
  on-secondary-fixed: '#241a00'
  on-secondary-fixed-variant: '#584400'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c6'
  on-tertiary-fixed: '#1b1b1b'
  on-tertiary-fixed-variant: '#474747'
  background: '#fdf8f8'
  on-background: '#1c1b1b'
  surface-variant: '#e6e1e1'
typography:
  display-lg:
    fontFamily: Bebas Neue
    fontSize: 64px
    fontWeight: '400'
    lineHeight: '1.1'
    letterSpacing: 0.02em
  display-lg-mobile:
    fontFamily: Bebas Neue
    fontSize: 40px
    fontWeight: '400'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Bebas Neue
    fontSize: 32px
    fontWeight: '400'
    lineHeight: '1.3'
    letterSpacing: 0.01em
  headline-sm:
    fontFamily: Bebas Neue
    fontSize: 24px
    fontWeight: '400'
    lineHeight: '1.4'
  body-lg:
    fontFamily: DM Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: DM Sans
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1.0'
    letterSpacing: 0.15em
  button:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.05em
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 64px
  section-gap: 120px
---

## Brand & Style

The design system is engineered for an elite student startup acquisition firm, bridging the gap between collegiate innovation and high-tier institutional investment. The brand personality is **sophisticated, authoritative, and discerning**, evoking the feeling of a prestige financial journal or a luxury boutique gallery.

The style is a fusion of **Minimalism** and **Modern Editorial**. It prioritizes extreme white space to signify clarity and premium positioning. Visual interest is generated through precise 1px "hairline" borders in gold, rhythmic typography, and abstract geometric vector motifs. This system eschews common UI tropes like heavy shadows or stock photography in favor of a clean, structured aesthetic that allows the data and the startups to remain the focus.

## Colors

The palette is anchored by a high-contrast foundation of absolute white and deep ink-black. Gold is used as a strategic "equity" marker—highlighting high-value actions, status indicators, and subtle decorative elements.

- **Primary Background (#FFFFFF):** The canvas. Used to create an expansive, breathable environment.
- **Primary Text (#000000):** High-fidelity black for headlines and critical body copy to ensure maximum legibility and authority.
- **Secondary Text (#4C4546):** A softer on-surface variant for long-form reading and supporting descriptions.
- **Gold Accent (#755B00):** Reserved for interactive highlights, borders on premium cards, and CTAs, maintaining a sophisticated metallic tone.
- **Surface (#FDF8F8):** Subtle background shifts for dashboard containers and secondary sections to provide depth without color fatigue.
- **Border (#CFC4C5):** The structural framework (outline-variant), keeping elements organized with a refined, muted presence.

## Typography

The typography system relies on a "High-Contrast Pairing" strategy. 

**Bebas Neue** provides the editorial soul of the design system. Its condensed, impactful forms should be used for all expressive headings. It brings a modern, architectural strength to the brand. Large display sizes should use slight positive tracking to enhance its commanding presence.

**DM Sans** provides the functional backbone. It was selected for its geometric clarity and modern neutrality. All labels and overlines must be set in **label-caps** with 15% tracking to create the signature "architectural" feel of the system.

## Layout & Spacing

This design system uses a **Fixed Grid** philosophy for desktop to maintain the integrity of the editorial columns. 

- **Grid:** A 12-column grid with 24px gutters.
- **Rhythm:** Spacing follows an 8px base unit. However, section-to-section transitions should use large, intentional gaps (120px+) to maintain the premium, "un-crowded" feel.
- **Margins:** Desktop margins are generous (64px) to frame the content like a page in a high-end magazine. On mobile, this scales down to 20px while maintaining the 1px vertical hairlines for structural continuity.

## Elevation & Depth

This system rejects traditional shadows. Depth is achieved through **Tonal Layers** and **Precise Outlines**.

- **Level 0 (Base):** Primary Background (#FDF8F8).
- **Level 1 (Containers):** Surface Container Low (#F7F2F2) with a 1px Border (#CFC4C5).
- **Interaction Depth:** When a user hovers over a card or interactive element, do not use a shadow. Instead, transition the border color from `#CFC4C5` to `#755B00` (Gold) or slightly shift the background color to a higher surface tier.
- **Glass Effects:** Used sparingly for sticky navigation bars—a light backdrop blur (12px) with a semi-transparent surface fill keeps the content below visible but secondary.

## Shapes

The design system utilizes **Sharp (0px)** roundedness. Every element—buttons, input fields, cards, and images—must have hard 90-degree corners. This reinforces the institutional, architectural, and serious nature of the firm. Circular shapes are permitted only for small functional icons or specific abstract geometric graphics to contrast against the rigid layout.

## Components

### Buttons
- **Primary:** Solid `#000000` background, `#FFFFFF` text. Sharp corners. On hover, the background transitions to `#755B00`.
- **Secondary/Ghost:** 1px border of `#000000`, transparent background. On hover, background fills with `#000000` and text turns white.

### Cards
- **Editorial Card:** Surface background, 1px `#CFC4C5` border. No shadow. Title in Bebas Neue. 
- **Premium Card:** Same as above but with a top-accent border in 2px `#755B00`.

### Inputs
- **Text Fields:** 1px bottom-border only (#CFC4C5). Label sits above in `label-caps`. Focus state changes bottom-border to Gold (#755B00).

### Navigation
- Top-level links in `label-caps`. Active state indicated by a 1px gold underline that spans the width of the text.

### Abstract Graphics
- Only use SVG-based geometric patterns (lines, dots, arcs). Use `#000000` and `#755B00` strokes. These should feel like "blueprints" or technical sketches rather than illustrations.